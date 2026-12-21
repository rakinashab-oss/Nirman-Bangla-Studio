/**
 * Nirman Bangla Studio — Public Website Firestore CMS Integration
 * Fetches published projects, blogs, enabled services, settings, and legal pages
 * with graceful fallback to static demo data when Firebase is unconfigured or empty.
 */

import { isFirebaseConfigured } from './config.js';
import {
  fetchPublishedProjects,
  fetchPublishedBlogs,
  fetchEnabledServices,
  fetchActiveTeamMembers,
  fetchActiveInteriorProjects,
  fetchDocument
} from './db.js';
import { PROJECTS as FALLBACK_PROJECTS } from '../data/projects.js';
import { SERVICES as FALLBACK_SERVICES } from '../data/services.js';
import { ARTICLES as FALLBACK_ARTICLES } from '../data/articles.js';

function mapFirestoreProject(doc) {
  const gallery = Array.isArray(doc.gallery) && doc.gallery.length
    ? doc.gallery.map(g => ({
        src: g.url || g.src || doc.coverImage,
        caption: g.captionBn || doc.titleBn || '',
        captionEn: g.captionEn || doc.titleEn || ''
      }))
    : [{ src: doc.coverImage || 'assets/images/hero-architecture.jpg', caption: doc.titleBn || '', captionEn: doc.titleEn || '' }];

  return {
    id: doc.id,
    title: doc.titleBn || doc.titleEn || 'Untitled',
    titleEn: doc.titleEn || doc.titleBn || 'Untitled',
    englishSubtitle: doc.projectType || doc.category || '',
    category: doc.category || 'Residential Architecture',
    location: doc.location || 'Bangladesh',
    year: doc.projectDate || doc.completionYear || (doc.year && doc.year !== '—' ? doc.year : '') || '',
    area: doc.area || '—',
    isDemo: false,
    featured: Boolean(doc.featured),
    coverImage: doc.coverImage || gallery[0]?.src || 'assets/images/hero-architecture.jpg',
    shortDesc: doc.shortDescBn || doc.shortDescEn || '',
    shortDescEn: doc.shortDescEn || doc.shortDescBn || '',
    overview: doc.fullDescBn || doc.shortDescBn || '',
    overviewEn: doc.fullDescEn || doc.shortDescEn || '',
    concept: doc.fullDescBn || '',
    conceptEn: doc.fullDescEn || '',
    specs: [
      { label: 'Project Type', value: doc.projectType || doc.category || '—' },
      { label: 'Location', value: doc.location || '—' },
      { label: 'Area', value: doc.area || '—' },
      { label: 'Completion', value: doc.completionYear || '—' }
    ],
    gallery
  };
}

function mapFirestoreBlog(doc) {
  return {
    id: doc.id,
    title: doc.titleBn || doc.titleEn || 'Untitled',
    titleEn: doc.titleEn || doc.titleBn || 'Untitled',
    category: doc.category || 'Architecture',
    date: doc.publishedDate || '',
    dateEn: doc.publishedDate || '',
    readTime: 'Editorial',
    readTimeEn: 'Editorial',
    featured: Boolean(doc.featured),
    isDemo: false,
    image: doc.featuredImage || 'assets/images/hero-architecture.jpg',
    excerpt: doc.excerptBn || doc.excerptEn || '',
    excerptEn: doc.excerptEn || doc.excerptBn || '',
    contentHtmlBn: doc.contentHtmlBn || '',
    contentHtmlEn: doc.contentHtmlEn || '',
    content: [],
    contentEn: []
  };
}

const CATEGORY_BN_MAP = {
  'Pre-Design': 'প্রি-ডিজাইন',
  'Design': 'ডিজাইন',
  'Execution': 'বাস্তবায়ন',
  'Other Services': 'অন্যান্য সেবা'
};

function parseDeliverablesList(val) {
  if (Array.isArray(val)) return val.map(x => String(x || '').trim()).filter(Boolean);
  if (typeof val === 'string' && val.trim()) {
    return val
      .split(/\r?\n|,/)
      .map(x => x.trim())
      .filter(Boolean);
  }
  return [];
}

function mapFirestoreService(doc, idx) {
  const fallback = FALLBACK_SERVICES.find(s => s.id === doc.id) || {};
  const category = doc.category || fallback.category || 'Design';
  const orderNum = Number(doc.order);
  const indexStr = Number.isFinite(orderNum) && orderNum > 0
    ? String(orderNum).padStart(2, '0')
    : (doc.index || fallback.index || String(idx + 1).padStart(2, '0'));

  const docStepsBn = parseDeliverablesList(doc.stepsBn || doc.steps || doc.featuresBn || doc.features);
  const docStepsEn = parseDeliverablesList(doc.stepsEn || doc.features || doc.steps);

  return {
    id: doc.id,
    order: Number.isFinite(orderNum) && orderNum > 0 ? orderNum : (idx + 1),
    index: indexStr,
    category,
    categoryBn: doc.categoryBn || CATEGORY_BN_MAP[category] || fallback.categoryBn || '',
    icon: doc.icon || fallback.icon || 'building',
    enTitle: doc.titleEn || doc.enTitle || doc.titleBn || fallback.enTitle || '',
    bnTitle: doc.titleBn || doc.bnTitle || doc.titleEn || fallback.bnTitle || '',
    shortDesc: doc.shortDescBn || doc.shortDesc || doc.shortDescEn || fallback.shortDesc || '',
    shortDescEn: doc.shortDescEn || doc.shortDescBn || doc.shortDesc || fallback.shortDescEn || '',
    fullDesc: doc.fullDescBn || doc.fullDesc || doc.overview || doc.shortDescBn || fallback.fullDesc || '',
    fullDescEn: doc.fullDescEn || doc.fullDesc || doc.overviewEn || doc.shortDescEn || fallback.fullDescEn || '',
    overview: doc.fullDescBn || doc.overview || fallback.overview || doc.shortDescBn || '',
    overviewEn: doc.fullDescEn || doc.overviewEn || fallback.overviewEn || doc.shortDescEn || '',
    steps: docStepsBn.length ? docStepsBn : (fallback.steps || []),
    stepsEn: docStepsEn.length ? docStepsEn : (fallback.stepsEn || [])
  };
}

export async function getPublicProjects() {
  if (!isFirebaseConfigured()) return FALLBACK_PROJECTS;
  try {
    const res = await fetchPublishedProjects();
    return res.items.length ? res.items.map(mapFirestoreProject) : FALLBACK_PROJECTS;
  } catch (err) {
    console.warn('Firestore projects fallback:', err.message);
    return FALLBACK_PROJECTS;
  }
}

export async function getPublicBlogs() {
  if (!isFirebaseConfigured()) return FALLBACK_ARTICLES;
  try {
    const res = await fetchPublishedBlogs();
    return res.items.length ? res.items.map(mapFirestoreBlog) : FALLBACK_ARTICLES;
  } catch (err) {
    console.warn('Firestore blogs fallback:', err.message);
    return FALLBACK_ARTICLES;
  }
}

export async function getPublicServices() {
  if (!isFirebaseConfigured()) return FALLBACK_SERVICES;
  try {
    const res = await fetchEnabledServices();
    return res.items.length ? res.items.map(mapFirestoreService) : FALLBACK_SERVICES;
  } catch (err) {
    console.warn('Firestore services fallback:', err.message);
    return FALLBACK_SERVICES;
  }
}

export async function getPublicSettings() {
  if (!isFirebaseConfigured()) return null;
  try {
    const [general, homepage, contact, social, footer, siteImages] = await Promise.all([
      fetchDocument('websiteSettings', 'general'),
      fetchDocument('websiteSettings', 'homepage'),
      fetchDocument('websiteSettings', 'contact'),
      fetchDocument('websiteSettings', 'social'),
      fetchDocument('websiteSettings', 'footer'),
      fetchDocument('websiteSettings', 'siteImages')
    ]);
    return { general, homepage, contact, social, footer, siteImages };
  } catch (err) {
    console.warn('Firestore settings fallback:', err.message);
    return null;
  }
}

export async function getPublicLegalPage(pageId) {
  if (!isFirebaseConfigured()) return null;
  try {
    return await fetchDocument('legalPages', pageId);
  } catch {
    return null;
  }
}

export async function getPublicTeamMembers() {
  if (!isFirebaseConfigured()) return [];
  try {
    const res = await fetchActiveTeamMembers();
    return res.items || [];
  } catch (err) {
    console.warn('Firestore teamMembers fallback:', err.message);
    return [];
  }
}

export async function getPublicInteriorProjects() {
  if (!isFirebaseConfigured()) return [];
  try {
    const res = await fetchActiveInteriorProjects();
    return (res.items || []).map(doc => {
      const cover = doc.coverImage || 'assets/images/hero-architecture.jpg';
      const gallery = Array.isArray(doc.gallery) && doc.gallery.length
        ? doc.gallery.map(g => ({
            src: typeof g === 'string' ? g : (g.url || g.src || cover),
            caption: g.captionBn || doc.title || '',
            captionEn: g.captionEn || doc.titleEn || doc.title || ''
          }))
        : [{ src: cover, caption: doc.title || '', captionEn: doc.titleEn || doc.title || '' }];

      return {
        id: doc.id,
        title: doc.title || doc.titleEn || 'Interior Project',
        titleEn: doc.titleEn || doc.title || 'Interior Project',
        englishSubtitle: doc.category || 'Interior Design',
        category: doc.category || 'Interior Design',
        location: doc.location || 'Bangladesh',
        year: doc.projectDate || doc.completionYear || (doc.year && doc.year !== '—' ? doc.year : '') || '',
        area: doc.area || '—',
        isDemo: false,
        featured: Boolean(doc.featured),
        coverImage: cover,
        shortDesc: doc.shortDesc || '',
        shortDescEn: doc.shortDescEn || doc.shortDesc || '',
        overview: doc.shortDesc || '',
        overviewEn: doc.shortDescEn || doc.shortDesc || '',
        concept: doc.shortDesc || '',
        conceptEn: doc.shortDescEn || doc.shortDesc || '',
        specs: [
          { label: 'Style / Category', value: doc.category || 'Interior Design' },
          { label: 'Location', value: doc.location || '—' }
        ],
        gallery
      };
    });
  } catch (err) {
    console.warn('Firestore interiorProjects fallback:', err.message);
    return [];
  }
}
