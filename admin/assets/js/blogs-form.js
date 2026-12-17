/**
 * Nirman Bangla Studio — Blog Create / Edit Shared Controller with Rich-Text Editor
 */

import { requireAdminAuth } from '/assets/js/firebase/auth-guard.js';
import { fetchDocument, createRecord, updateRecord, slugify } from '/assets/js/firebase/db.js';
import { uploadImageToCloudinary } from '/assets/js/firebase/uploader.js';
import { initAdminShell, showToast } from '/admin/assets/js/admin-shell.js';

function initRichTextToolbar(toolbarId, editorId) {
  const toolbar = document.getElementById(toolbarId);
  const editor = document.getElementById(editorId);
  if (!toolbar || !editor) return;

  toolbar.querySelectorAll('[data-cmd]').forEach(btn => {
    btn.addEventListener('click', () => {
      const cmd = btn.dataset.cmd;
      const val = btn.dataset.val || null;
      editor.focus();

      if (cmd === 'createLink') {
        const url = window.prompt('Enter link URL (https://...):');
        if (url) document.execCommand('createLink', false, url);
      } else if (cmd === 'insertImage') {
        const url = window.prompt('Enter image URL (https://...):');
        if (url) document.execCommand('insertImage', false, url);
      } else {
        document.execCommand(cmd, false, val);
      }
    });
  });
}

export async function initBlogFormPage(mode = 'create') {
  const admin = await requireAdminAuth();
  if (!admin) return;

  const params = new URLSearchParams(window.location.search);
  const blogId = params.get('id');

  initAdminShell({
    activeKey: 'blogs',
    breadcrumbs: [
      { label: 'Admin', href: '/admin/dashboard.html' },
      { label: 'Journal / Blogs', href: '/admin/blogs.html' },
      { label: mode === 'edit' ? 'Edit Article' : 'Write Article' }
    ],
    adminUser: admin
  });

  initRichTextToolbar('rte-toolbar-bn', 'contentBn');
  initRichTextToolbar('rte-toolbar-en', 'contentEn');

  const featuredImgInput = document.getElementById('featuredImageUrl');
  const featuredPreview = document.getElementById('featured-preview');

  const renderFeaturedPreview = () => {
    const url = featuredImgInput.value.trim();
    featuredPreview.innerHTML = url
      ? `<img src="${url}" alt="Featured preview" style="max-height:170px;width:100%;object-fit:cover;margin-top:0.5rem;">`
      : '';
  };

  if (mode === 'edit') {
    if (!blogId) {
      showToast('Missing article ID.', 'error');
      return;
    }
    try {
      const existing = await fetchDocument('blogs', blogId);
      if (!existing) {
        showToast('Article not found.', 'error');
        return;
      }
      document.getElementById('titleBn').value = existing.titleBn || '';
      document.getElementById('titleEn').value = existing.titleEn || '';
      document.getElementById('slug').value = existing.slug || '';
      document.getElementById('excerptBn').value = existing.excerptBn || '';
      document.getElementById('excerptEn').value = existing.excerptEn || '';
      document.getElementById('contentBn').innerHTML = existing.contentHtmlBn || '';
      document.getElementById('contentEn').innerHTML = existing.contentHtmlEn || '';
      featuredImgInput.value = existing.featuredImage || '';
      document.getElementById('category').value = existing.category || 'Architecture';
      document.getElementById('tags').value = Array.isArray(existing.tags) ? existing.tags.join(', ') : '';
      document.getElementById('author').value = existing.author || admin.displayName || 'Studio Editorial';
      document.getElementById('seoTitle').value = existing.seoTitle || '';
      document.getElementById('seoDescription').value = existing.seoDescription || '';
      document.getElementById('publishedDate').value = existing.publishedDate || '';
      document.getElementById('status').value = existing.status || 'draft';
      document.getElementById('featured').checked = Boolean(existing.featured);
      renderFeaturedPreview();
    } catch (err) {
      showToast('Error loading article: ' + err.message, 'error');
    }
  } else {
    document.getElementById('author').value = admin.displayName || 'Studio Editorial';
    document.getElementById('publishedDate').value = new Date().toISOString().split('T')[0];
  }

  document.getElementById('titleEn').addEventListener('blur', e => {
    const slugEl = document.getElementById('slug');
    if (!slugEl.value.trim() && e.target.value.trim()) {
      slugEl.value = slugify(e.target.value);
    }
  });

  featuredImgInput.addEventListener('change', renderFeaturedPreview);

  document.getElementById('featured-file-input').addEventListener('change', async e => {
    const file = e.target.files[0];
    if (!file) return;
    try {
      const res = await uploadImageToCloudinary(file);
      featuredImgInput.value = res.url;
      renderFeaturedPreview();
      showToast('Featured image uploaded.');
    } catch (err) {
      showToast(err.message, 'error');
    }
  });

  document.getElementById('blog-form').addEventListener('submit', async e => {
    e.preventDefault();
    const btn = document.getElementById('save-blog-btn');
    btn.disabled = true;
    btn.textContent = 'Saving...';

    const titleEn = document.getElementById('titleEn').value.trim();
    const titleBn = document.getElementById('titleBn').value.trim();
    const tagsRaw = document.getElementById('tags').value;

    const payload = {
      titleBn,
      titleEn,
      slug: document.getElementById('slug').value.trim() || slugify(titleEn || titleBn),
      excerptBn: document.getElementById('excerptBn').value.trim(),
      excerptEn: document.getElementById('excerptEn').value.trim(),
      contentHtmlBn: document.getElementById('contentBn').innerHTML,
      contentHtmlEn: document.getElementById('contentEn').innerHTML,
      featuredImage: featuredImgInput.value.trim(),
      category: document.getElementById('category').value,
      tags: tagsRaw.split(',').map(t => t.trim()).filter(Boolean),
      author: document.getElementById('author').value.trim(),
      seoTitle: document.getElementById('seoTitle').value.trim(),
      seoDescription: document.getElementById('seoDescription').value.trim(),
      publishedDate: document.getElementById('publishedDate').value,
      status: document.getElementById('status').value,
      featured: document.getElementById('featured').checked
    };

    try {
      const pubMsg = payload.status === 'published' ? 'Blog post saved and published live!' : 'Article saved as draft.';
      if (mode === 'edit' && blogId) {
        await updateRecord('blogs', blogId, payload, admin.uid);
        showToast(pubMsg);
      } else {
        const newId = await createRecord('blogs', payload, admin.uid);
        showToast(pubMsg);
        window.location.href = `/admin/blogs/edit.html?id=${encodeURIComponent(newId)}`;
        return;
      }
    } catch (err) {
      showToast('Save failed: ' + err.message, 'error');
    } finally {
      btn.disabled = false;
      btn.textContent = mode === 'edit' ? 'Update Article' : 'Save Article';
    }
  });
}
