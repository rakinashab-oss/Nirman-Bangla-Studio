/**
 * Nirman Bangla Studio — Project Create / Edit Shared Controller
 */

import { requireAdminAuth } from '/assets/js/firebase/auth-guard.js';
import { fetchDocument, createRecord, updateRecord, slugify } from '/assets/js/firebase/db.js';
import { uploadImageToCloudinary } from '/assets/js/firebase/uploader.js';
import { initAdminShell, showToast } from '/admin/assets/js/admin-shell.js';

export async function initProjectFormPage(mode = 'create') {
  const admin = await requireAdminAuth();
  if (!admin) return;

  const params = new URLSearchParams(window.location.search);
  const projectId = params.get('id');

  initAdminShell({
    activeKey: 'projects',
    breadcrumbs: [
      { label: 'Admin', href: '/admin/dashboard.html' },
      { label: 'Projects', href: '/admin/projects.html' },
      { label: mode === 'edit' ? 'Edit Project' : 'Create Project' }
    ],
    adminUser: admin
  });

  let coverImage = '';
  let galleryImages = []; // Array of { url, captionBn, captionEn }

  const coverPreviewEl = document.getElementById('cover-preview');
  const coverUrlInput = document.getElementById('coverImageUrl');
  const galleryMount = document.getElementById('gallery-preview-grid');
  const uploadProgressEl = document.getElementById('upload-progress-text');

  const renderCover = () => {
    coverUrlInput.value = coverImage;
    coverPreviewEl.innerHTML = coverImage
      ? `<img src="${coverImage}" alt="Cover preview" style="max-height:180px;width:100%;object-fit:cover;margin-top:0.5rem;">`
      : '<p style="font-size:0.8rem;color:var(--text-muted);margin-top:0.5rem;">No cover image selected yet.</p>';
  };

  const renderGallery = () => {
    if (!galleryImages.length) {
      galleryMount.innerHTML = '<p style="font-size:0.82rem;color:var(--text-muted);">No gallery images added yet.</p>';
      return;
    }
    galleryMount.innerHTML = galleryImages.map((img, idx) => `
      <div class="gallery-preview-item">
        <img src="${img.url}" alt="Gallery ${idx + 1}">
        <div class="gallery-item-actions">
          <button type="button" class="btn btn--outline btn--sm" data-set-cover="${idx}">Set Cover</button>
          <button type="button" class="btn btn--outline btn--sm" data-move-left="${idx}" ${idx === 0 ? 'disabled' : ''}>←</button>
          <button type="button" class="btn btn--outline btn--sm" data-move-right="${idx}" ${idx === galleryImages.length - 1 ? 'disabled' : ''}>→</button>
          <button type="button" class="btn btn--danger btn--sm" data-remove="${idx}">×</button>
        </div>
      </div>
    `).join('');

    galleryMount.querySelectorAll('[data-set-cover]').forEach(btn => {
      btn.addEventListener('click', () => {
        coverImage = galleryImages[Number(btn.dataset.setCover)].url;
        renderCover();
        showToast('Cover image updated.');
      });
    });
    galleryMount.querySelectorAll('[data-move-left]').forEach(btn => {
      btn.addEventListener('click', () => {
        const i = Number(btn.dataset.moveLeft);
        [galleryImages[i - 1], galleryImages[i]] = [galleryImages[i], galleryImages[i - 1]];
        renderGallery();
      });
    });
    galleryMount.querySelectorAll('[data-move-right]').forEach(btn => {
      btn.addEventListener('click', () => {
        const i = Number(btn.dataset.moveRight);
        [galleryImages[i], galleryImages[i + 1]] = [galleryImages[i + 1], galleryImages[i]];
        renderGallery();
      });
    });
    galleryMount.querySelectorAll('[data-remove]').forEach(btn => {
      btn.addEventListener('click', () => {
        galleryImages.splice(Number(btn.dataset.remove), 1);
        renderGallery();
      });
    });
  };

  // Load existing data in edit mode
  if (mode === 'edit') {
    if (!projectId) {
      showToast('Missing project ID.', 'error');
      return;
    }
    try {
      const existing = await fetchDocument('projects', projectId);
      if (!existing) {
        showToast('Project not found.', 'error');
        return;
      }
      document.getElementById('titleBn').value = existing.titleBn || '';
      document.getElementById('titleEn').value = existing.titleEn || '';
      document.getElementById('slug').value = existing.slug || '';
      document.getElementById('shortDescBn').value = existing.shortDescBn || '';
      document.getElementById('shortDescEn').value = existing.shortDescEn || '';
      document.getElementById('fullDescBn').value = existing.fullDescBn || '';
      document.getElementById('fullDescEn').value = existing.fullDescEn || '';
      document.getElementById('category').value = existing.category || 'Building Design';
      document.getElementById('location').value = existing.location || '';
      document.getElementById('projectType').value = existing.projectType || '';
      document.getElementById('completionYear').value = existing.completionYear || '';
      if (document.getElementById('projectStatus')) {
        document.getElementById('projectStatus').value = existing.projectStatus || 'Completed';
      }
      document.getElementById('area').value = existing.area || '';
      document.getElementById('clientName').value = existing.clientName || '';
      document.getElementById('featured').checked = Boolean(existing.featured);
      document.getElementById('status').value = existing.status || 'draft';

      coverImage = existing.coverImage || '';
      galleryImages = Array.isArray(existing.gallery) ? existing.gallery : [];
    } catch (err) {
      showToast('Error loading project: ' + err.message, 'error');
    }
  }

  renderCover();
  renderGallery();

  // Auto-slug from English title
  document.getElementById('titleEn').addEventListener('blur', e => {
    const slugEl = document.getElementById('slug');
    if (!slugEl.value.trim() && e.target.value.trim()) {
      slugEl.value = slugify(e.target.value);
    }
  });

  // Cover manual URL input
  coverUrlInput.addEventListener('change', e => {
    coverImage = e.target.value.trim();
    renderCover();
  });

  const handleCoverFile = async file => {
    if (!file) return;
    try {
      uploadProgressEl.innerHTML = '<span class="spinner-inline"></span> Compressing &amp; uploading cover...';
      const res = await uploadImageToCloudinary(file, pct => {
        uploadProgressEl.innerHTML = `<span class="spinner-inline"></span> Uploading cover: ${pct}%`;
      });
      coverImage = res.url;
      renderCover();
      uploadProgressEl.textContent = 'Cover image ready.';
      showToast('Cover image uploaded.');
    } catch (err) {
      uploadProgressEl.textContent = '';
      showToast(err.message, 'error');
    }
  };

  const handleGalleryFiles = async files => {
    if (!files.length) return;
    for (let i = 0; i < files.length; i++) {
      try {
        uploadProgressEl.innerHTML = `<span class="spinner-inline"></span> Uploading gallery ${i + 1}/${files.length}...`;
        const res = await uploadImageToCloudinary(files[i]);
        galleryImages.push({ url: res.url, captionBn: '', captionEn: '' });
        renderGallery();
      } catch (err) {
        showToast(err.message, 'error');
      }
    }
    uploadProgressEl.textContent = 'Gallery images ready.';
    showToast('Gallery images uploaded.');
  };

  document.getElementById('cover-file-input').addEventListener('change', e => handleCoverFile(e.target.files[0]));
  document.getElementById('gallery-files-input').addEventListener('change', e => handleGalleryFiles(Array.from(e.target.files || [])));

  const coverZone = document.getElementById('cover-dropzone');
  coverZone?.addEventListener('dragover', e => { e.preventDefault(); coverZone.classList.add('is-dragover'); });
  coverZone?.addEventListener('dragleave', () => coverZone.classList.remove('is-dragover'));
  coverZone?.addEventListener('drop', e => {
    e.preventDefault();
    coverZone.classList.remove('is-dragover');
    handleCoverFile(e.dataTransfer?.files?.[0]);
  });

  const galleryZone = document.getElementById('gallery-dropzone');
  galleryZone?.addEventListener('dragover', e => { e.preventDefault(); galleryZone.classList.add('is-dragover'); });
  galleryZone?.addEventListener('dragleave', () => galleryZone.classList.remove('is-dragover'));
  galleryZone?.addEventListener('drop', e => {
    e.preventDefault();
    galleryZone.classList.remove('is-dragover');
    handleGalleryFiles(Array.from(e.dataTransfer?.files || []));
  });

  // Add gallery URL manually
  document.getElementById('add-gallery-url-btn').addEventListener('click', () => {
    const input = document.getElementById('manual-gallery-url');
    const url = input.value.trim();
    if (!url) return;
    galleryImages.push({ url, captionBn: '', captionEn: '' });
    input.value = '';
    renderGallery();
  });

  // Form submit
  document.getElementById('project-form').addEventListener('submit', async e => {
    e.preventDefault();
    const saveBtn = document.getElementById('save-project-btn');
    saveBtn.disabled = true;
    saveBtn.textContent = 'Saving...';

    const titleEn = document.getElementById('titleEn').value.trim();
    const titleBn = document.getElementById('titleBn').value.trim();
    const payload = {
      titleBn,
      titleEn,
      slug: document.getElementById('slug').value.trim() || slugify(titleEn || titleBn),
      shortDescBn: document.getElementById('shortDescBn').value.trim(),
      shortDescEn: document.getElementById('shortDescEn').value.trim(),
      fullDescBn: document.getElementById('fullDescBn').value.trim(),
      fullDescEn: document.getElementById('fullDescEn').value.trim(),
      category: document.getElementById('category').value,
      location: document.getElementById('location').value.trim(),
      projectType: document.getElementById('projectType').value.trim(),
      completionYear: document.getElementById('completionYear').value.trim(),
      projectStatus: document.getElementById('projectStatus')?.value || 'Completed',
      area: document.getElementById('area').value.trim(),
      clientName: document.getElementById('clientName').value.trim(),
      coverImage: coverImage || galleryImages[0]?.url || '',
      gallery: galleryImages,
      featured: document.getElementById('featured').checked,
      status: document.getElementById('status').value
    };

    try {
      const pubMsg = payload.status === 'published' ? 'Project saved and published live!' : 'Project saved as draft.';
      if (mode === 'edit' && projectId) {
        await updateRecord('projects', projectId, payload, admin.uid);
        showToast(pubMsg);
      } else {
        const newId = await createRecord('projects', payload, admin.uid);
        showToast(pubMsg);
        window.location.href = `/admin/projects/edit.html?id=${encodeURIComponent(newId)}`;
        return;
      }
    } catch (err) {
      showToast('Save failed: ' + err.message, 'error');
    } finally {
      saveBtn.disabled = false;
      saveBtn.textContent = mode === 'edit' ? 'Update Project' : 'Save Project';
    }
  });
}
