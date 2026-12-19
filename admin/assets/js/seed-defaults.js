/**
 * Nirman Bangla Studio — Initial Content Seeder
 * Imports the existing static website projects, articles, and services into Firestore
 * so administrators can edit, reorder, or replace them from the Admin CMS.
 */

import { doc, setDoc, serverTimestamp } from 'https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js';
import { getFirebaseServices } from '/assets/js/firebase/config.js';
import { fetchCollection } from '/assets/js/firebase/db.js';
import { PROJECTS } from '/assets/js/data/projects.js';
import { ARTICLES } from '/assets/js/data/articles.js';
import { SERVICES } from '/assets/js/data/services.js';

function normalizeAssetPath(src) {
  if (!src || typeof src !== 'string') return '';
  if (src.startsWith('http://') || src.startsWith('https://') || src.startsWith('data:') || src.startsWith('/')) {
    return src;
  }
  return '/' + src.replace(/^\.\//, '');
}

async function writeSeedDoc(db, colName, docId, payload) {
  const ref = doc(db, colName, docId);
  try {
    await setDoc(ref, payload);
  } catch (err) {
    throw new Error(`[${colName}/${docId}] ${err.message}`);
  }
}

export async function seedInitialContent(adminUid, { onlyIfEmpty = true } = {}) {
  const { db, configured } = getFirebaseServices();
  if (!configured) throw new Error('Firebase is not configured.');

  const [projCheck, blogCheck, servCheck] = await Promise.all([
    fetchCollection('projects', { pageSize: 1 }),
    fetchCollection('blogs', { pageSize: 1 }),
    fetchCollection('services', { pageSize: 1 })
  ]);

  let projectsAdded = 0;
  let blogsAdded = 0;
  let servicesAdded = 0;

  if (!onlyIfEmpty || projCheck.items.length === 0) {
    for (const p of PROJECTS) {
      const gallery = Array.isArray(p.gallery)
        ? p.gallery.map(g => ({
            src: normalizeAssetPath(g.src),
            caption: g.caption || '',
            captionEn: g.captionEn || ''
          }))
        : [];

      const payload = {
        titleBn: p.title || p.titleEn || 'Untitled Project',
        titleEn: p.titleEn || p.title || 'Untitled Project',
        slug: p.id,
        englishSubtitle: p.englishSubtitle || '',
        category: p.category || 'Building Design',
        location: p.location || 'Jashore, Bangladesh',
        year: p.year || '2026',
        completionYear: p.year || '2026',
        projectStatus: 'Completed',
        area: p.area || '',
        floors: p.floors || '',
        featured: Boolean(p.featured),
        status: 'published',
        coverImage: normalizeAssetPath(p.coverImage),
        shortDesc: p.shortDesc || '',
        shortDescBn: p.shortDesc || '',
        shortDescEn: p.shortDescEn || '',
        overview: p.overview || '',
        overviewBn: p.overview || '',
        overviewEn: p.overviewEn || '',
        fullDescBn: p.overview || '',
        fullDescEn: p.overviewEn || '',
        concept: p.concept || '',
        conceptBn: p.concept || '',
        conceptEn: p.conceptEn || '',
        specs: Array.isArray(p.specs) ? p.specs : [],
        gallery,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
        ...(adminUid ? { createdBy: adminUid, updatedBy: adminUid } : {})
      };

      await writeSeedDoc(db, 'projects', p.id, payload);
      projectsAdded++;
    }
  }

  if (!onlyIfEmpty || blogCheck.items.length === 0) {
    for (const a of ARTICLES) {
      const contentArrBn = Array.isArray(a.content) ? a.content : [];
      const contentArrEn = Array.isArray(a.contentEn) ? a.contentEn : [];
      const contentHtmlBn = contentArrBn.map(par => `<p>${par}</p>`).join('');
      const contentHtmlEn = contentArrEn.map(par => `<p>${par}</p>`).join('');
      const img = normalizeAssetPath(a.image);

      const payload = {
        titleBn: a.title || a.titleEn || 'Untitled Article',
        titleEn: a.titleEn || a.title || 'Untitled Article',
        slug: a.id,
        englishLabel: a.englishLabel || '',
        category: a.category || 'Architecture',
        author: 'Nirman Bangla Studio',
        date: a.date || '',
        dateEn: a.dateEn || '',
        readTime: a.readTime || '',
        readTimeEn: a.readTimeEn || '',
        featured: Boolean(a.featured),
        status: 'published',
        image: img,
        coverImage: img,
        featuredImage: img,
        excerpt: a.excerpt || '',
        excerptBn: a.excerpt || '',
        excerptEn: a.excerptEn || '',
        content: contentArrBn,
        contentEn: contentArrEn,
        contentHtmlBn,
        contentHtmlEn,
        quote: a.quote || '',
        quoteEn: a.quoteEn || '',
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
        ...(adminUid ? { createdBy: adminUid, updatedBy: adminUid } : {})
      };

      await writeSeedDoc(db, 'blogs', a.id, payload);
      blogsAdded++;
    }
  }

  if (!onlyIfEmpty || servCheck.items.length === 0) {
    for (let i = 0; i < SERVICES.length; i++) {
      const s = SERVICES[i];
      const payload = {
        enabled: true,
        order: i + 1,
        index: s.index || String(i + 1).padStart(2, '0'),
        category: s.category || 'Design',
        categoryBn: s.categoryBn || '',
        enTitle: s.enTitle || '',
        bnTitle: s.bnTitle || '',
        titleEn: s.enTitle || '',
        titleBn: s.bnTitle || '',
        icon: s.icon || 'building',
        shortDesc: s.shortDesc || '',
        shortDescBn: s.shortDesc || '',
        shortDescEn: s.shortDescEn || '',
        fullDesc: s.overview || s.fullDesc || '',
        fullDescBn: s.overview || s.fullDesc || '',
        fullDescEn: s.overviewEn || s.fullDescEn || '',
        steps: Array.isArray(s.steps) ? s.steps : [],
        stepsEn: Array.isArray(s.stepsEn) ? s.stepsEn : [],
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
        ...(adminUid ? { createdBy: adminUid, updatedBy: adminUid } : {})
      };

      await writeSeedDoc(db, 'services', s.id, payload);
      servicesAdded++;
    }
  }

  return { projectsAdded, blogsAdded, servicesAdded };
}
