/**
 * Nirman Bangla Studio — Page Controllers & Interactive Features
 * Connected to Cloud Firestore CMS via public-cms.js with graceful demo fallback.
 */

import { initSharedLayout, initScrollReveal } from './components.js';
import { getLanguage, onLanguageChange } from './i18n.js';
import { isFirebaseConfigured } from './firebase/config.js';
import { submitPublicInquiry } from './firebase/db.js';
import {
  getPublicProjects,
  getPublicBlogs,
  getPublicServices,
  getPublicSettings,
  getPublicLegalPage,
  getPublicTeamMembers,
  getPublicInteriorProjects
} from './firebase/public-cms.js';

let cachedProjects = null;
let cachedBlogs = null;
let cachedServices = null;
let cachedSettings = null;
let cachedTeamMembers = null;
let cachedInteriorProjects = null;

document.addEventListener('DOMContentLoaded', async () => {
  const page = document.body.dataset.page || 'home';
  initSharedLayout(page);

  // Load CMS settings once (non-blocking for initial render)
  getPublicSettings().then(settings => {
    if (settings) {
      cachedSettings = settings;
      applyCmsSettings(settings, page);
    }
  });

  const renderPageDynamic = async () => {
    switch (page) {
      case 'home':
        await initHomePage();
        break;
      case 'about':
        await initAboutPage();
        break;
      case 'projects':
        await initProjectsPage();
        break;
      case 'project-detail':
        await initProjectDetailPage();
        break;
      case 'services':
        await initServicesPage();
        break;
      case 'journal':
        await initJournalPage();
        break;
      case 'article':
        await initArticlePage();
        break;
      case 'legal':
        await initLegalCmsPage();
        break;
      default:
        break;
    }
    initScrollReveal();
  };

  await renderPageDynamic();
  if (page === 'consultation') {
    initConsultationPage();
  }

  onLanguageChange(() => {
    renderPageDynamic();
    if (cachedSettings) applyCmsSettings(cachedSettings, page);
  });
});

function applyCmsSettings(settings, page) {
  const lang = getLanguage();
  if (settings.siteImages) {
    const imgs = settings.siteImages;
    if (imgs.logoLight) {
      document.querySelectorAll('.brand-logo-img').forEach(el => { el.src = imgs.logoLight; });
    }
    if (imgs.logoDark) {
      document.querySelectorAll('.footer-logo-img').forEach(el => { el.src = imgs.logoDark; });
    }
    if (page === 'home' && imgs.heroBanner) {
      const heroImgEl = document.querySelector('.hero-image-frame img');
      if (heroImgEl) heroImgEl.src = imgs.heroBanner;
    }
    if ((page === 'home' || page === 'about') && imgs.aboutStudio) {
      const aboutImg = document.querySelector('.editorial-image--studio img, .editorial-split .editorial-image img');
      if (aboutImg) aboutImg.src = imgs.aboutStudio;
    }
  }
  if (page === 'home' && settings.homepage) {
    const h = settings.homepage;
    const headlineEl = document.querySelector('.hero-headline');
    const leadEl = document.querySelector('.hero-intro .body-lead');
    const heroImgEl = document.querySelector('.hero-image-frame img');
    if (headlineEl && (lang === 'en' ? h.heroHeadingEn : h.heroHeadingBn)) {
      headlineEl.innerHTML = lang === 'en' ? h.heroHeadingEn : h.heroHeadingBn;
    }
    if (leadEl && (lang === 'en' ? h.heroDescEn : h.heroDescBn)) {
      leadEl.textContent = lang === 'en' ? h.heroDescEn : h.heroDescBn;
    }
    if (heroImgEl && h.heroImage && !settings.siteImages?.heroBanner) {
      heroImgEl.src = h.heroImage;
    }
  }
}

/* ---------------- HOME PAGE ---------------- */
async function initHomePage() {
  const lang = getLanguage();
  if (!cachedProjects) cachedProjects = await getPublicProjects();
  if (!cachedServices) cachedServices = await getPublicServices();
  if (!cachedBlogs) cachedBlogs = await getPublicBlogs();

  const isInteriorProject = project =>
    String(project?.category || '').trim().toLowerCase().includes('interior');

  const featuredProjectsGrid = document.getElementById('home-featured-projects');
  if (featuredProjectsGrid) {
    const archProjects = cachedProjects.filter(p => !isInteriorProject(p));
    const featured = archProjects.filter(p => p.featured).slice(0, 6);
    const list = featured.length ? featured : archProjects.slice(0, 6);
    featuredProjectsGrid.innerHTML = list.map((project, idx) =>
      renderProjectCard(project, false, lang, idx)
    ).join('');
    bindProjectDetailToggles(featuredProjectsGrid, lang);
  }

  const interiorProjectsGrid = document.getElementById('home-interior-projects');
  if (interiorProjectsGrid) {
    if (!cachedInteriorProjects) cachedInteriorProjects = await getPublicInteriorProjects();
    const fromMain = cachedProjects.filter(isInteriorProject);
    const mergedMap = new Map();
    [...cachedInteriorProjects, ...fromMain].forEach(p => {
      if (p && p.id && !mergedMap.has(p.id)) mergedMap.set(p.id, p);
    });
    const allInterior = Array.from(mergedMap.values());
    const featuredInt = allInterior.filter(p => p.featured).slice(0, 6);
    const intList = featuredInt.length ? featuredInt : allInterior.slice(0, 6);
    if (intList.length) {
      interiorProjectsGrid.innerHTML = intList.map((project, idx) =>
        renderProjectCard(project, false, lang, idx)
      ).join('');
      bindProjectDetailToggles(interiorProjectsGrid, lang);
    } else {
      interiorProjectsGrid.innerHTML = `
        <div class="team-state" style="grid-column:1/-1;">
          ${lang === 'en' ? 'Interior projects will be published soon.' : 'ইন্টেরিয়র প্রকল্পসমূহ শীঘ্রই প্রকাশ করা হবে।'}
        </div>
      `;
    }
  }

  const servicesList = document.getElementById('home-services-list');
  if (servicesList) {
    servicesList.innerHTML = cachedServices.map(s => `
      <div class="service-row reveal">
        <div class="service-head-inline">
          <span class="service-index">${s.index}</span>
          <span class="service-row-icon" aria-hidden="true">${getServiceLineIcon(s.icon)}</span>
          <div class="service-titles">
            <h3 class="heading-md">${lang === 'en' ? s.enTitle : s.bnTitle}</h3>
            <span class="service-en-title">${s.category ? `${s.category} · ` : ''}${s.enTitle}</span>
          </div>
        </div>
        <p class="body-text">${lang === 'en' ? s.shortDescEn : s.shortDesc}</p>
        <div class="service-row-actions">
          <button type="button" class="service-row-more-btn" data-service-more="${s.id}">
            ${lang === 'en' ? 'See More →' : 'বিস্তারিত →'}
          </button>
          <a href="consultation.html?service=${encodeURIComponent(s.enTitle)}" class="editorial-link">
            ${lang === 'en' ? 'Consult Now →' : 'পরামর্শ নিন →'}
          </a>
        </div>
      </div>
    `).join('');

    servicesList.querySelectorAll('[data-service-more]').forEach(btn => {
      btn.addEventListener('click', () => {
        const srv = cachedServices.find(item => item.id === btn.dataset.serviceMore);
        if (srv) openServiceDetailModal(srv, lang);
      });
    });
  }

  const journalGrid = document.getElementById('home-journal-grid');
  if (journalGrid) {
    const topArticles = cachedBlogs.slice(0, 3);
    journalGrid.innerHTML = topArticles.map(a => renderArticleCard(a, lang)).join('');
  }
}

/* ---------------- PROJECTS PORTFOLIO PAGE ---------------- */
async function initProjectsPage() {
  const filterBar = document.getElementById('project-filter-bar');
  const grid = document.getElementById('projects-portfolio-grid');
  if (!filterBar || !grid) return;

  if (!cachedProjects) cachedProjects = await getPublicProjects();
  if (!cachedInteriorProjects) cachedInteriorProjects = await getPublicInteriorProjects();

  const mergedMap = new Map();
  [...cachedProjects, ...cachedInteriorProjects].forEach(p => {
    if (p && p.id && !mergedMap.has(p.id)) mergedMap.set(p.id, p);
  });
  const allProjects = Array.from(mergedMap.values());

  const uniqueCats = ['All', ...new Set(allProjects.map(p => String(p.category || '').trim()).filter(Boolean))];
  const urlCat = String(new URLSearchParams(window.location.search).get('category') || '').trim().toLowerCase();
  let activeCategory = 'All';
  if (urlCat) {
    const matched = uniqueCats.find(c => {
      const lc = c.toLowerCase();
      return lc === urlCat || (urlCat.includes('interior') && lc.includes('interior'));
    });
    if (matched) activeCategory = matched;
  }

  const renderFilters = () => {
    filterBar.innerHTML = uniqueCats.map(cat => `
      <button
        type="button"
        class="filter-btn ${cat === activeCategory ? 'is-active' : ''}"
        data-category="${cat}"
      >
        ${cat}
      </button>
    `).join('');

    filterBar.querySelectorAll('.filter-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        activeCategory = btn.dataset.category;
        renderFilters();
        renderGrid();
      });
    });
  };

  const renderGrid = () => {
    const lang = getLanguage();
    const filtered = activeCategory === 'All'
      ? allProjects
      : allProjects.filter(p => String(p.category || '').trim().toLowerCase() === activeCategory.toLowerCase());

    if (!filtered.length) {
      grid.innerHTML = `<p class="body-text">${lang === 'en' ? 'No projects found in this category.' : 'এই বিভাগে কোনো প্রকল্প পাওয়া যায়নি।'}</p>`;
      return;
    }

    grid.innerHTML = filtered.map((project, idx) =>
      renderProjectCard(project, false, lang, idx)
    ).join('');
    bindProjectDetailToggles(grid, lang);
    initScrollReveal();
  };

  renderFilters();
  renderGrid();
}

function getCategoryIcon(category = '') {
  const cat = category.toLowerCase();
  if (cat.includes('residential')) {
    return '<svg class="project-card-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" aria-hidden="true"><path d="M3 10.5L12 3l9 7.5"/><path d="M5 9.5V21h14V9.5"/><path d="M10 21v-6h4v6"/></svg>';
  }
  if (cat.includes('commercial')) {
    return '<svg class="project-card-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" aria-hidden="true"><rect x="4" y="3" width="16" height="18"/><path d="M9 7h2M13 7h2M9 11h2M13 11h2M9 15h2M13 15h2"/></svg>';
  }
  if (cat.includes('interior')) {
    return '<svg class="project-card-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" aria-hidden="true"><path d="M4 13h16v5H4z"/><path d="M6 13V7h12v6"/><path d="M6 18v3M18 18v3"/></svg>';
  }
  if (cat.includes('structural') || cat.includes('civil')) {
    return '<svg class="project-card-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" aria-hidden="true"><path d="M3 20h18M5 20V8l7-4 7 4v12"/><path d="M5 13h14M12 4v16"/></svg>';
  }
  if (cat.includes('3d')) {
    return '<svg class="project-card-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" aria-hidden="true"><path d="M12 2l8 4.5v11L12 22l-8-4.5v-11L12 2z"/><path d="M12 22V11.5M20 6.5l-8 5-8-5"/></svg>';
  }
  return '<svg class="project-card-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" aria-hidden="true"><rect x="3" y="3" width="18" height="18"/><path d="M3 9h18M9 21V9"/></svg>';
}

function renderProjectCard(project, isFeaturedSpan = false, lang = getLanguage(), idx = 0) {
  const title = lang === 'en' ? project.titleEn : project.title;
  const desc = lang === 'en' ? project.shortDescEn : project.shortDesc;
  const overview = lang === 'en' ? project.overviewEn : project.overview;
  const shapeClass = `project-card--shape-${idx % 6}`;
  const detailUrl = `project-detail.html?id=${encodeURIComponent(project.id)}`;
  const detailsId = `proj-details-${project.id}-${idx}`;
  const viewLabel = lang === 'en' ? 'View About Project →' : 'প্রকল্প সম্পর্কে দেখুন →';
  const fullPageLabel = lang === 'en' ? 'Full Project Page ↗' : 'সম্পূর্ণ পেজ দেখুন ↗';

  return `
    <article class="project-card ${shapeClass} ${isFeaturedSpan ? 'portfolio-card--featured' : ''} reveal">
      <a href="${detailUrl}" class="project-card-media-link" aria-label="${title}">
        <div class="project-card-media">
          <img src="${project.coverImage}" alt="${title}" loading="lazy" decoding="async">
        </div>
      </a>
      <div class="project-card-body">
        <div class="project-card-meta">
          <span class="project-card-badge">
            ${getCategoryIcon(project.category)}
            <span>${project.category}</span>
          </span>
          <span class="project-card-loc">${project.location}</span>
        </div>
        <a href="${detailUrl}" class="project-card-title-link">
          <h3 class="project-card-title">${title}</h3>
        </a>

        <div class="project-card-actions">
          <button
            type="button"
            class="project-details-toggle"
            aria-expanded="false"
            aria-controls="${detailsId}"
          >
            ${viewLabel}
          </button>
        </div>

        <div class="project-card-details" id="${detailsId}" aria-hidden="true">
          <div class="project-card-details-inner">
            <div class="project-card-details-box">
              <p class="project-card-desc">${overview || desc}</p>
              <div class="project-card-specs-mini">
                ${project.area ? `<span>Area: ${project.area}</span>` : ''}
                ${project.floors ? `<span>Levels: ${project.floors}</span>` : ''}
                ${project.year ? `<span>Year: ${project.year}</span>` : ''}
              </div>
              <a href="${detailUrl}" class="editorial-link">${fullPageLabel}</a>
            </div>
          </div>
        </div>
      </div>
    </article>
  `;
}

function bindProjectDetailToggles(container, lang = getLanguage()) {
  if (!container) return;
  const viewLabel = lang === 'en' ? 'View About Project →' : 'প্রকল্প সম্পর্কে দেখুন →';
  const hideLabel = lang === 'en' ? 'Hide Details ×' : 'বিস্তারিত বন্ধ করুন ×';

  container.querySelectorAll('.project-details-toggle').forEach(btn => {
    btn.addEventListener('click', () => {
      const targetId = btn.getAttribute('aria-controls');
      const panel = document.getElementById(targetId);
      if (!panel) return;
      const isOpen = btn.getAttribute('aria-expanded') === 'true';
      btn.setAttribute('aria-expanded', String(!isOpen));
      btn.textContent = !isOpen ? hideLabel : viewLabel;
      panel.classList.toggle('is-open', !isOpen);
      panel.setAttribute('aria-hidden', String(isOpen));
    });
  });
}

/* ---------------- PROJECT DETAIL PAGE ---------------- */
async function initProjectDetailPage() {
  const mount = document.getElementById('project-detail-mount');
  if (!mount) return;

  if (!cachedProjects) cachedProjects = await getPublicProjects();

  const lang = getLanguage();
  const params = new URLSearchParams(window.location.search);
  const id = params.get('id');
  const project = cachedProjects.find(p => p.id === id) || cachedProjects[0];

  const title = lang === 'en' ? project.titleEn : project.title;
  const shortDesc = lang === 'en' ? project.shortDescEn : project.shortDesc;
  const overview = lang === 'en' ? project.overviewEn : project.overview;
  const concept = lang === 'en' ? project.conceptEn : project.concept;

  document.title = `${title} | Nirman Bangla Studio`;

  const related = cachedProjects.filter(p => p.id !== project.id).slice(0, 2);

  mount.innerHTML = `
    <section class="page-hero">
      <div class="container">
        <div class="breadcrumb">
          <a href="index.html">Home</a>
          <span>/</span>
          <a href="projects.html">Projects</a>
          <span>/</span>
          <span>${project.category}</span>
        </div>

        <div class="page-hero-grid">
          <div>
            ${project.isDemo ? '<span class="demo-badge" style="margin-bottom: 1rem;">Illustrative Demo Project</span>' : ''}
            <h1 class="heading-xl">${title}</h1>
            <p class="en-text text-muted" style="margin-top: 0.5rem;">${project.englishSubtitle}</p>
          </div>
          <div>
            <p class="body-lead">${shortDesc}</p>
          </div>
        </div>
      </div>
    </section>

    <section class="section section--surface" style="padding-top: 2.5rem;">
      <div class="container">
        <div class="hero-image-frame" style="margin-bottom: 2.5rem;">
          <img src="${project.coverImage}" alt="${title}">
        </div>

        <div class="project-specs-grid" style="margin-bottom: 4rem;">
          ${project.specs.map(spec => `
            <div class="spec-cell">
              <div class="spec-label">${spec.label}</div>
              <div class="spec-value">${spec.value}</div>
            </div>
          `).join('')}
        </div>

        <div class="editorial-split" style="margin-bottom: 4.5rem;">
          <div>
            <h2 class="heading-lg" style="margin-bottom: 1rem;">
              ${lang === 'en' ? 'Project Overview' : 'প্রকল্পের সারসংক্ষেপ'}
            </h2>
            <p class="body-text">${overview}</p>
          </div>
          <div>
            <h2 class="heading-lg" style="margin-bottom: 1rem;">
              ${lang === 'en' ? 'Architectural Concept & Materiality' : 'স্থাপত্যিক ভাবনা ও উপাদান'}
            </h2>
            <p class="body-text">${concept}</p>
          </div>
        </div>

        <div style="margin-bottom: 4.5rem;">
          <div class="section-header">
            <div>
              <h2 class="heading-lg">
                ${lang === 'en' ? 'Project Gallery (Click to View Full Size)' : 'প্রকল্পের গ্যালারি (পূর্ণ আকারে দেখতে ক্লিক করুন)'}
              </h2>
            </div>
          </div>

          <div class="project-gallery-grid">
            ${project.gallery.map((item, idx) => `
              <button type="button" class="gallery-thumb" data-gallery-idx="${idx}" aria-label="View full size image ${idx + 1}">
                <img src="${item.src}" alt="${lang === 'en' ? item.captionEn : item.caption}" loading="lazy">
                <span class="gallery-zoom-hint">View Full Size ↗</span>
              </button>
            `).join('')}
          </div>
        </div>

        <div>
          <div class="section-header section-header--split">
            <div>
              <h2 class="heading-lg">
                ${lang === 'en' ? 'Related Projects' : 'অন্যান্য প্রকল্পসমূহ'}
              </h2>
            </div>
            <div>
              <a href="projects.html" class="editorial-link">
                ${lang === 'en' ? 'View All Projects →' : 'সকল প্রকল্প দেখুন →'}
              </a>
            </div>
          </div>
          <div class="portfolio-grid" id="related-projects-grid">
            ${related.map((p, idx) => renderProjectCard(p, false, lang, idx)).join('')}
          </div>
        </div>
      </div>
    </section>
  `;

  initLightbox(project.gallery, lang);
  bindProjectDetailToggles(document.getElementById('related-projects-grid'), lang);
}

function initLightbox(galleryItems, lang = getLanguage()) {
  if (!galleryItems || !galleryItems.length) return;

  document.querySelectorAll('.lightbox').forEach(el => el.remove());

  const lightbox = document.createElement('div');
  lightbox.className = 'lightbox';
  lightbox.setAttribute('role', 'dialog');
  lightbox.setAttribute('aria-modal', 'true');
  lightbox.innerHTML = `
    <div class="lightbox-header">
      <span class="lightbox-counter" id="lb-counter">01 / 01</span>
      <button type="button" class="lightbox-close" id="lb-close" aria-label="Close gallery">×</button>
    </div>
    <div class="lightbox-stage">
      <button type="button" class="lightbox-nav lightbox-nav--prev" id="lb-prev" aria-label="Previous image">←</button>
      <img src="" alt="" class="lightbox-img" id="lb-img">
      <button type="button" class="lightbox-nav lightbox-nav--next" id="lb-next" aria-label="Next image">→</button>
    </div>
    <p class="lightbox-caption" id="lb-caption"></p>
  `;
  document.body.appendChild(lightbox);

  let current = 0;
  const imgEl = document.getElementById('lb-img');
  const capEl = document.getElementById('lb-caption');
  const cntEl = document.getElementById('lb-counter');

  const updateView = () => {
    const item = galleryItems[current];
    const caption = lang === 'en' ? item.captionEn : item.caption;
    imgEl.classList.remove('is-loaded');
    imgEl.src = item.src;
    imgEl.alt = caption;
    capEl.textContent = caption;
    cntEl.textContent = `${String(current + 1).padStart(2, '0')} / ${String(galleryItems.length).padStart(2, '0')}`;
    requestAnimationFrame(() => imgEl.classList.add('is-loaded'));
  };

  const openAt = idx => {
    current = idx;
    lightbox.classList.add('is-open');
    document.body.style.overflow = 'hidden';
    updateView();
  };

  const close = () => {
    lightbox.classList.remove('is-open');
    document.body.style.overflow = '';
  };

  document.querySelectorAll('[data-gallery-idx]').forEach(btn => {
    btn.addEventListener('click', () => openAt(Number(btn.dataset.galleryIdx)));
  });

  document.getElementById('lb-close').addEventListener('click', close);
  document.getElementById('lb-prev').addEventListener('click', () => {
    current = (current - 1 + galleryItems.length) % galleryItems.length;
    updateView();
  });
  document.getElementById('lb-next').addEventListener('click', () => {
    current = (current + 1) % galleryItems.length;
    updateView();
  });

  let touchStartX = 0;
  lightbox.addEventListener('touchstart', e => {
    touchStartX = e.changedTouches[0]?.clientX || 0;
  }, { passive: true });
  lightbox.addEventListener('touchend', e => {
    const diffX = (e.changedTouches[0]?.clientX || 0) - touchStartX;
    if (Math.abs(diffX) > 45) {
      if (diffX < 0) document.getElementById('lb-next').click();
      else document.getElementById('lb-prev').click();
    }
  }, { passive: true });

  document.addEventListener('keydown', e => {
    if (!lightbox.classList.contains('is-open')) return;
    if (e.key === 'Escape') close();
    if (e.key === 'ArrowLeft') document.getElementById('lb-prev').click();
    if (e.key === 'ArrowRight') document.getElementById('lb-next').click();
  });
}

/* ---------------- SERVICES PAGE & DETAIL MODAL ---------------- */
function openServiceDetailModal(service, lang = getLanguage()) {
  let modal = document.getElementById('service-detail-modal');
  if (!modal) {
    modal = document.createElement('div');
    modal.id = 'service-detail-modal';
    modal.className = 'service-modal-backdrop';
    modal.setAttribute('role', 'dialog');
    modal.setAttribute('aria-modal', 'true');
    modal.innerHTML = `
      <div class="service-modal-card">
        <button type="button" class="service-modal-close" aria-label="Close service details">×</button>
        <div id="service-modal-body"></div>
      </div>
    `;
    document.body.appendChild(modal);

    const close = () => {
      modal.classList.remove('is-open');
      document.body.style.overflow = '';
    };
    modal.querySelector('.service-modal-close').addEventListener('click', close);
    modal.addEventListener('click', e => {
      if (e.target === modal) close();
    });
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape' && modal.classList.contains('is-open')) close();
    });
  }

  const title = lang === 'en' ? service.enTitle : service.bnTitle;
  const fullDesc = lang === 'en'
    ? (service.fullDescEn || service.overviewEn || service.shortDescEn)
    : (service.fullDesc || service.overview || service.shortDesc);
  const steps = lang === 'en'
    ? (Array.isArray(service.stepsEn) && service.stepsEn.length ? service.stepsEn : service.steps || [])
    : (Array.isArray(service.steps) && service.steps.length ? service.steps : service.stepsEn || []);
  const catTag = `${service.category ? `${service.category} · ` : ''}${service.enTitle}`;

  const body = modal.querySelector('#service-modal-body');
  body.innerHTML = `
    <div class="service-modal-head">
      <span class="service-index">${service.index || '01'}</span>
      <span class="service-row-icon" aria-hidden="true">${getServiceLineIcon(service.icon)}</span>
      <div>
        <span class="service-en-title">${catTag}</span>
        <h3 class="heading-lg" style="margin-top:0.2rem;">${title}</h3>
      </div>
    </div>
    ${service.image ? `<div class="service-modal-media"><img src="${service.image}" alt="${title}"></div>` : ''}
    ${fullDesc ? `<p class="body-text service-modal-desc">${fullDesc}</p>` : ''}
    ${steps.length ? `
      <div class="service-modal-steps-box">
        <h4 class="service-panel-label">${lang === 'en' ? "Key Deliverables & What's Included" : 'কাজের ধাপ ও অন্তর্ভুক্ত বিষয়সমূহ'}</h4>
        <ol class="service-panel-steps">
          ${steps.map(item => `<li>${item}</li>`).join('')}
        </ol>
      </div>
    ` : ''}
    <div class="service-modal-footer">
      <a href="consultation.html?service=${encodeURIComponent(service.enTitle)}" class="btn btn--brand-yellow">
        ${lang === 'en' ? 'Consult Now' : 'পরামর্শ নিন'} <span class="btn-arrow">→</span>
      </a>
      <a href="services.html#${service.id}" class="editorial-link">
        ${lang === 'en' ? 'View on Services Page →' : 'সব সেবা দেখুন →'}
      </a>
    </div>
  `;

  modal.classList.add('is-open');
  document.body.style.overflow = 'hidden';
}

function getServiceLineIcon(iconKey = '') {
  switch (iconKey) {
    case 'survey':
      // Topographic contour / GPS survey crosshair
      return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="7"/><circle cx="12" cy="12" r="2.5"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3"/></svg>';
    case 'landscape':
      // Courtyard tree / botanical garden plan
      return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 20h18"/><path d="M12 20v-7"/><path d="M12 13c-3.5 0-6-2.4-6-5.5C6 4.7 8.7 2.5 12 2.5s6 2.2 6 5c0 3.1-2.5 5.5-6 5.5z"/><path d="M12 9.5l2.5-2M12 11l-2.2-1.8"/></svg>';
    case 'building':
      // Architectural multi-story facade line icon
      return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 21h18"/><rect x="5" y="4" width="9" height="17"/><path d="M14 9h5v12"/><path d="M8 8h3M8 12h3M16.5 13h.5M16.5 16h.5M8.5 21v-4h2v4"/></svg>';
    case 'interior':
      // Sofa & lighting room-layout icon
      return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v3M9.5 6h5"/><path d="M4 13a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v4H4v-4z"/><path d="M6 11V8.5A1.5 1.5 0 0 1 7.5 7h9A1.5 1.5 0 0 1 18 8.5V11"/><path d="M6 17v3M18 17v3"/></svg>';
    case 'costing':
      // Calculator / cost-sheet & ruler icon
      return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="3" width="16" height="18" rx="1"/><path d="M8 7h8M8 11h2M12 11h4M8 15h2M12 15h4M8 18h2M12 18h4"/></svg>';
    case 'inspection':
      // Inspection checkmark blueprint icon
      return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 11l2.5 2.5L17 8"/><path d="M19 12v7a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h9"/></svg>';
    case 'management':
      // Gantt / timeline milestone clipboard icon
      return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="4" width="16" height="16" rx="1"/><path d="M8 9h5M10 13h6M8 17h4"/></svg>';
    case 'water':
      // Water droplet with filtration layers icon
      return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3s5.5 6.2 5.5 10.2a5.5 5.5 0 1 1-11 0C6.5 9.2 12 3 12 3z"/><path d="M7.5 14.5h9M8.8 17.2h6.4"/></svg>';
    case 'solar':
      // Sun + solar panel grid icon
      return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="7" r="3"/><path d="M12 2v1M12 11v1M7 7H6M18 7h-1M8.5 3.5l.7.7M15.5 3.5l-.7.7"/><path d="M5 14h14l2 7H3l2-7z"/><path d="M9.5 14l-1 7M14.5 14l1 7M4.2 17.5h15.6"/></svg>';
    default:
      return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18"/><path d="M3 9h18M9 21V9"/></svg>';
  }
}

async function initServicesPage() {
  const tabsMount = document.getElementById('services-filter-tabs');
  const grid = document.getElementById('services-full-grid');
  if (!grid) return;

  if (!cachedServices) cachedServices = await getPublicServices();
  const lang = getLanguage();

  const categories = ['Pre-Design', 'Design', 'Execution', 'Other Services'];
  const tabList = ['All', ...categories];
  let activeTab = 'All';

  const renderTabs = () => {
    if (!tabsMount) return;
    tabsMount.innerHTML = tabList.map(cat => `
      <button type="button" class="services-tab-btn ${cat === activeTab ? 'is-active' : ''}" data-srv-tab="${cat}">
        ${cat}
      </button>
    `).join('');

    tabsMount.querySelectorAll('[data-srv-tab]').forEach(btn => {
      btn.addEventListener('click', () => {
        activeTab = btn.dataset.srvTab;
        renderTabs();
        renderGrid();
      });
    });
  };

  const renderGrid = () => {
    const visibleCats = activeTab === 'All' ? categories : [activeTab];
    grid.classList.toggle('services-dark-grid--single', visibleCats.length === 1);

    grid.innerHTML = visibleCats.map((cat, cIdx) => {
      const items = cachedServices.filter(s => (s.category || 'Design') === cat);
      if (!items.length) return '';
      const catNum = String(categories.indexOf(cat) + 1).padStart(2, '0');
      const catLabel = lang === 'en' ? cat : (items[0]?.categoryBn ? `${cat} — ${items[0].categoryBn}` : cat);

      return `
        <section class="service-cat-card reveal" aria-label="${cat}">
          <div class="service-cat-head">
            <span class="service-cat-num">${catNum}</span>
            <h2 class="service-cat-title">${catLabel}</h2>
          </div>
          <div class="service-items-stack">
            ${items.map(s => {
              const titleText = lang === 'en' ? s.enTitle : s.bnTitle;
              const shortText = lang === 'en' ? s.shortDescEn : s.shortDesc;
              const overviewText = lang === 'en' ? (s.overviewEn || s.fullDescEn || shortText) : (s.overview || s.fullDesc || shortText);
              const stepsList = lang === 'en'
                ? (Array.isArray(s.stepsEn) && s.stepsEn.length ? s.stepsEn : s.steps || [])
                : (Array.isArray(s.steps) && s.steps.length ? s.steps : s.stepsEn || []);
              const panelId = `service-panel-${s.id}`;
              const seeDetailsLabel = lang === 'en' ? 'See Details' : 'বিস্তারিত দেখুন';
              const hideDetailsLabel = lang === 'en' ? 'Hide Details' : 'সংক্ষেপ করুন';

              return `
                <article class="service-item-row" id="${s.id}">
                  <div class="service-item-head">
                    <div class="service-item-icon">${getServiceLineIcon(s.icon)}</div>
                    <div class="service-item-summary">
                      <h3 class="service-item-title">${titleText}</h3>
                      <p class="service-item-desc">${shortText}</p>
                    </div>
                    <div class="service-item-actions">
                      <button
                        type="button"
                        class="service-details-toggle"
                        aria-expanded="false"
                        aria-controls="${panelId}"
                        data-label-open="${hideDetailsLabel}"
                        data-label-closed="${seeDetailsLabel}"
                      >
                        <span class="service-toggle-text">${seeDetailsLabel}</span>
                        <svg class="service-toggle-chevron" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true">
                          <path d="M4 6l4 4 4-4"/>
                        </svg>
                      </button>
                      <a href="consultation.html?service=${encodeURIComponent(s.enTitle)}" class="service-item-cta">
                        ${lang === 'en' ? 'Consult Now' : 'পরামর্শ নিন'} →
                      </a>
                    </div>
                  </div>

                  <div class="service-item-panel" id="${panelId}" role="region" aria-hidden="true">
                    <div class="service-item-panel-inner">
                      <p class="service-panel-overview">${overviewText}</p>
                      ${stepsList.length ? `
                        <div class="service-panel-steps-wrap">
                          <h4 class="service-panel-label">${lang === 'en' ? 'Scope & Key Deliverables' : 'কাজের ধাপ ও অন্তর্ভুক্ত বিষয়সমূহ'}</h4>
                          <ol class="service-panel-steps ${stepsList.length >= 7 ? 'service-panel-steps--cols' : ''}">
                            ${stepsList.map(step => `<li>${step}</li>`).join('')}
                          </ol>
                        </div>
                      ` : ''}
                      <div class="service-panel-footer">
                        <span class="service-panel-note">${lang === 'en' ? 'Final deliverables are tailored to project scope & site requirements.' : 'চূড়ান্ত ড্রয়িং ও ডেলিভারেবলস প্রকল্পের ধরন ও প্রয়োজন অনুযায়ী নির্ধারিত হয়।'}</span>
                        <a href="consultation.html?service=${encodeURIComponent(s.enTitle)}" class="service-panel-link">
                          ${lang === 'en' ? 'Consult on this service' : 'এই সেবা সম্পর্কে পরামর্শ নিন'} →
                        </a>
                      </div>
                    </div>
                  </div>
                </article>
              `;
            }).join('')}
          </div>
        </section>
      `;
    }).join('');

    grid.querySelectorAll('.service-details-toggle').forEach(btn => {
      btn.addEventListener('click', () => {
        const card = btn.closest('.service-item-row');
        const panel = document.getElementById(btn.getAttribute('aria-controls'));
        if (!card || !panel) return;
        const isOpen = btn.getAttribute('aria-expanded') === 'true';
        const nextOpen = !isOpen;
        btn.setAttribute('aria-expanded', String(nextOpen));
        panel.setAttribute('aria-hidden', String(!nextOpen));
        card.classList.toggle('is-expanded', nextOpen);
        const textSpan = btn.querySelector('.service-toggle-text');
        if (textSpan) {
          textSpan.textContent = nextOpen ? btn.dataset.labelOpen : btn.dataset.labelClosed;
        }
      });
    });

    initScrollReveal();
  };

  renderTabs();
  renderGrid();
}

/* ---------------- ABOUT PAGE: MEET OUR TEAM ---------------- */
function getTeamSocialSvg(platform) {
  switch (platform) {
    case 'facebook':
      return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>';
    case 'twitter':
      return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 4l16 16M20 4L4 20"/></svg>';
    case 'instagram':
      return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="0.75" fill="currentColor"/></svg>';
    case 'linkedin':
      return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg>';
    default:
      return '';
  }
}

function renderTeamMemberCard(member) {
  const name = member.name || 'Team Member';
  const role = member.role || '';
  const bio = member.bio || '';
  const initials = name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map(w => w[0].toUpperCase())
    .join('');

  const avatarHtml = member.image
    ? `<img src="${member.image}" alt="${name}" class="team-avatar" loading="lazy">`
    : `<span class="team-avatar-fallback" aria-hidden="true">${initials || 'NB'}</span>`;

  const socialPlatforms = [
    { key: 'facebook', label: 'Facebook', url: member.facebook },
    { key: 'twitter', label: 'X / Twitter', url: member.twitter },
    { key: 'instagram', label: 'Instagram', url: member.instagram },
    { key: 'linkedin', label: 'LinkedIn', url: member.linkedin }
  ].filter(item => typeof item.url === 'string' && item.url.trim().length > 0);

  const socialsHtml = socialPlatforms.length
    ? `<div class="team-socials" aria-label="${name} social links">
        ${socialPlatforms.map(s => `
          <a href="${s.url.trim()}" target="_blank" rel="noopener noreferrer" class="team-social-link" aria-label="${s.label}" title="${s.label}">
            ${getTeamSocialSvg(s.key)}
          </a>
        `).join('')}
      </div>`
    : '';

  return `
    <article class="team-card reveal">
      <div class="team-avatar-wrap">${avatarHtml}</div>
      <h3 class="team-name">${name}</h3>
      ${role ? `<p class="team-role">${role}</p>` : ''}
      ${bio ? `<p class="team-bio">${bio}</p>` : ''}
      ${socialsHtml}
    </article>
  `;
}

async function initAboutPage() {
  const mount = document.getElementById('meet-our-team-mount');
  if (!mount) return;
  const lang = getLanguage();

  try {
    if (!cachedTeamMembers) {
      cachedTeamMembers = await getPublicTeamMembers();
    }
    if (!cachedTeamMembers.length) {
      mount.innerHTML = `<div class="team-state">${lang === 'en' ? 'Team member profiles will be published soon.' : 'টিম সদস্যদের তথ্য শীঘ্রই প্রকাশ করা হবে।'}</div>`;
      return;
    }

    const rows = [];
    for (let i = 0; i < cachedTeamMembers.length; i += 3) {
      rows.push(cachedTeamMembers.slice(i, i + 3));
    }

    mount.innerHTML = rows
      .map((row, idx) => `
        <div class="team-grid">
          ${row.map(renderTeamMemberCard).join('')}
        </div>
        ${idx < rows.length - 1 ? '<div class="team-row-divider" aria-hidden="true"></div>' : ''}
      `)
      .join('');

    initScrollReveal();
  } catch (err) {
    console.error('Failed to load team members:', err);
    mount.innerHTML = `<div class="team-state">${lang === 'en' ? 'Unable to load team members right now.' : 'এই মুহূর্তে টিম তথ্য লোড করা যাচ্ছে না।'}</div>`;
  }
}

/* ---------------- JOURNAL PAGE ---------------- */
async function initJournalPage() {
  const featuredMount = document.getElementById('journal-featured-mount');
  const gridMount = document.getElementById('journal-grid-mount');
  if (!featuredMount || !gridMount) return;

  if (!cachedBlogs) cachedBlogs = await getPublicBlogs();
  const lang = getLanguage();
  const featured = cachedBlogs.find(a => a.featured) || cachedBlogs[0];
  const rest = cachedBlogs.filter(a => a.id !== featured.id);

  const fTitle = lang === 'en' ? featured.titleEn : featured.title;
  const fDate = lang === 'en' ? featured.dateEn : featured.date;
  const fRead = lang === 'en' ? featured.readTimeEn : featured.readTime;
  const fExcerpt = lang === 'en' ? featured.excerptEn : featured.excerpt;

  featuredMount.innerHTML = `
    <article class="journal-featured reveal">
      <a href="article.html?id=${encodeURIComponent(featured.id)}" class="editorial-image" style="aspect-ratio: 16 / 10;">
        <img src="${featured.image}" alt="${fTitle}">
      </a>
      <div>
        ${featured.isDemo ? '<span class="demo-badge" style="margin-bottom: 0.9rem;">Sample Editorial Content</span>' : ''}
        <div class="article-meta" style="margin-bottom: 0.75rem;">
          <span class="article-cat">${featured.category}</span>
          <span>•</span>
          <span>${fDate}</span>
          <span>•</span>
          <span>${fRead}</span>
        </div>
        <h2 class="heading-lg" style="margin-bottom: 0.9rem;">
          <a href="article.html?id=${encodeURIComponent(featured.id)}">${fTitle}</a>
        </h2>
        <p class="body-text" style="margin-bottom: 1.5rem;">${fExcerpt}</p>
        <a href="article.html?id=${encodeURIComponent(featured.id)}" class="editorial-link">
          ${lang === 'en' ? 'Read Full Article →' : 'সম্পূর্ণ নিবন্ধ পড়ুন →'}
        </a>
      </div>
    </article>
  `;

  gridMount.innerHTML = rest.map(a => renderArticleCard(a, lang)).join('');
}

function renderArticleCard(article, lang = getLanguage()) {
  const title = lang === 'en' ? article.titleEn : article.title;
  const date = lang === 'en' ? article.dateEn : article.date;
  const excerpt = lang === 'en' ? article.excerptEn : article.excerpt;

  return `
    <article class="article-card reveal">
      <a href="article.html?id=${encodeURIComponent(article.id)}" class="article-card-media">
        <img src="${article.image}" alt="${title}" loading="lazy" decoding="async">
      </a>
      <div class="article-meta">
        <span class="article-cat">${article.category}</span>
        <span>•</span>
        <span>${date}</span>
      </div>
      <h3 class="heading-md">
        <a href="article.html?id=${encodeURIComponent(article.id)}">${title}</a>
      </h3>
      <p class="body-text">${excerpt}</p>
      <a href="article.html?id=${encodeURIComponent(article.id)}" class="editorial-link" style="align-self: flex-start;">
        ${lang === 'en' ? 'Read →' : 'পড়ুন →'}
      </a>
    </article>
  `;
}

/* ---------------- ARTICLE READING PAGE ---------------- */
async function initArticlePage() {
  const mount = document.getElementById('article-detail-mount');
  if (!mount) return;

  if (!cachedBlogs) cachedBlogs = await getPublicBlogs();
  const lang = getLanguage();
  const params = new URLSearchParams(window.location.search);
  const id = params.get('id');
  const article = cachedBlogs.find(a => a.id === id) || cachedBlogs[0];
  const others = cachedBlogs.filter(a => a.id !== article.id).slice(0, 3);

  const title = lang === 'en' ? article.titleEn : article.title;
  const date = lang === 'en' ? article.dateEn : article.date;
  const readTime = lang === 'en' ? article.readTimeEn : article.readTime;
  const excerpt = lang === 'en' ? article.excerptEn : article.excerpt;
  const htmlBody = lang === 'en' ? article.contentHtmlEn : article.contentHtmlBn;
  const paragraphs = lang === 'en' ? article.contentEn : article.content;
  const quote = lang === 'en' ? article.quoteEn : article.quote;

  document.title = `${title} | Nirman Bangla Studio`;

  mount.innerHTML = `
    <section class="page-hero">
      <div class="container container--narrow">
        <div class="breadcrumb">
          <a href="index.html">Home</a>
          <span>/</span>
          <a href="journal.html">Journal</a>
          <span>/</span>
          <span>${article.category}</span>
        </div>
        ${article.isDemo ? '<span class="demo-badge" style="margin-bottom: 1rem;">Demonstration Article</span>' : ''}
        <div class="article-meta" style="margin-bottom: 1rem;">
          <span class="article-cat">${article.category}</span>
          <span>•</span>
          <span>${date}</span>
          <span>•</span>
          <span>${readTime}</span>
        </div>
        <h1 class="heading-xl">${title}</h1>
      </div>
    </section>

    <section class="section section--surface" style="padding-top: 2.5rem;">
      <div class="container container--narrow">
        <div class="hero-image-frame" style="margin-bottom: 2.5rem;">
          <img src="${article.image}" alt="${title}">
        </div>

        <div class="article-prose">
          <p class="body-lead" style="color: var(--text-primary); font-weight: 500; margin-bottom: 1.75rem;">
            ${excerpt}
          </p>
          ${htmlBody ? htmlBody : paragraphs.map(para => `<p>${para}</p>`).join('')}
          ${quote ? `<blockquote>“${quote}”</blockquote>` : ''}
        </div>

        <div style="margin-top: 3.5rem; padding-top: 2rem; border-top: 1px solid var(--border-hairline); display: flex; justify-content: space-between; flex-wrap: wrap; gap: 1rem;">
          <a href="journal.html" class="editorial-link">
            ${lang === 'en' ? '← Back to Journal' : '← জার্নালে ফিরে যান'}
          </a>
          <a href="consultation.html" class="btn btn--primary btn--sm">
            ${lang === 'en' ? 'Book a Consultation' : 'প্রকল্প নিয়ে পরামর্শ করুন'}
          </a>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="section-header">
          <div>
            <h2 class="heading-lg">
              ${lang === 'en' ? 'More Articles' : 'আরও পড়ুন'}
            </h2>
          </div>
        </div>
        <div class="journal-grid">
          ${others.map(a => renderArticleCard(a, lang)).join('')}
        </div>
      </div>
    </section>
  `;
}

/* ---------------- LEGAL PAGES CMS SYNC ---------------- */
async function initLegalCmsPage() {
  const path = window.location.pathname;
  let pageId = null;
  if (path.includes('privacy')) pageId = 'privacy';
  else if (path.includes('terms')) pageId = 'terms';
  else if (path.includes('disclaimer')) pageId = 'disclaimer';
  else if (path.includes('cookies')) pageId = 'cookies';
  if (!pageId) return;

  const docData = await getPublicLegalPage(pageId);
  if (!docData) return;

  const lang = getLanguage();
  const content = lang === 'en' ? docData.contentEn : docData.contentBn;
  const container = document.querySelector('.legal-content .container');
  if (container && content) {
    container.innerHTML = `<div class="legal-section"><div class="article-prose">${content}</div></div>`;
  }
}

/* ---------------- CONSULTATION BOOKING PAGE (WhatsApp Redirect) ---------------- */
function initConsultationPage() {
  const form = document.getElementById('consultation-form');
  const successBox = document.getElementById('consultation-success');
  const resetBtn = document.getElementById('consultation-reset');
  if (!form || !successBox) return;

  const params = new URLSearchParams(window.location.search);
  const preselectedService = params.get('service');
  const serviceSelect = document.getElementById('requiredService');
  if (preselectedService && serviceSelect) {
    Array.from(serviceSelect.options).forEach(opt => {
      if (opt.value === preselectedService) opt.selected = true;
    });
  }

  form.addEventListener('submit', e => {
    e.preventDefault();
    const lang = getLanguage();
    let isValid = true;

    const requiredFields = [
      { id: 'fullName', msgBn: 'অনুগ্রহ করে আপনার পূর্ণ নাম লিখুন।', msgEn: 'Please enter your full name.' },
      { id: 'mobileNumber', msgBn: 'সঠিক মোবাইল নম্বর প্রদান করুন (যেমন: 01XXXXXXXXX)।', msgEn: 'Please provide a valid phone number (e.g., 01XXXXXXXXX).' },
      { id: 'requiredService', msgBn: 'একটি সেবা নির্বাচন করুন।', msgEn: 'Please select a service.' },
      { id: 'projectLocation', msgBn: 'প্রকল্পের অবস্থান উল্লেখ করুন।', msgEn: 'Please enter your project location.' },
      { id: 'projectDescription', msgBn: 'প্রকল্প সম্পর্কে সংক্ষিপ্ত বিবরণ লিখুন।', msgEn: 'Please provide brief project details.' }
    ];

    requiredFields.forEach(({ id, msgBn, msgEn }) => {
      const input = document.getElementById(id);
      const errEl = document.getElementById(`${id}-error`);
      if (!input) return;
      const val = input.value.trim();

      let fieldValid = val.length > 0;
      if (id === 'mobileNumber' && fieldValid) {
        fieldValid = /^(\+?88)?01[3-9]\d{8}$/.test(val.replace(/[\s-]/g, ''));
      }

      if (!fieldValid) {
        isValid = false;
        input.classList.add('is-invalid');
        if (errEl) errEl.textContent = lang === 'en' ? msgEn : msgBn;
      } else {
        input.classList.remove('is-invalid');
        if (errEl) errEl.textContent = '';
      }
    });

    if (!isValid) return;

    const fullName = document.getElementById('fullName').value.trim();
    const mobileNumber = document.getElementById('mobileNumber').value.trim();
    const email = document.getElementById('emailAddress').value.trim() || 'N/A';
    const requiredService = document.getElementById('requiredService').value;
    const projectLocation = document.getElementById('projectLocation').value.trim();
    const landSize = document.getElementById('landSize')?.value.trim() || 'N/A';
    const projectDescription = document.getElementById('projectDescription').value.trim();

    // Non-blocking Firestore log if Firebase is configured
    if (isFirebaseConfigured()) {
      submitPublicInquiry({
        fullName,
        mobileNumber,
        email: email === 'N/A' ? '' : email,
        projectLocation,
        requiredService,
        projectType: landSize === 'N/A' ? 'Consultation' : landSize,
        estimatedBudget: '',
        preferredDate: '',
        projectDescription
      }).catch(err => console.warn('Optional inquiry log skipped:', err.message));
    }

    const whatsappMessage = [
      '*New Consultation Request - Nirman Bangla Studio*',
      '---------------------------------------',
      `*Name:* ${fullName}`,
      `*Phone:* ${mobileNumber}`,
      `*Email:* ${email}`,
      `*Service Needed:* ${requiredService}`,
      `*Project Location:* ${projectLocation}`,
      `*Land/Project Size:* ${landSize}`,
      `*Details:* ${projectDescription}`
    ].join('\n');

    const whatsappUrl = `https://wa.me/8801310512471?text=${encodeURIComponent(whatsappMessage)}`;

    const fallbackLink = document.getElementById('wa-fallback-link');
    if (fallbackLink) fallbackLink.href = whatsappUrl;

    const summaryEl = document.getElementById('success-summary-text');
    if (summaryEl) {
      summaryEl.textContent = lang === 'en'
        ? `Thank you, ${fullName}. Your "${requiredService}" request has been formatted for WhatsApp.`
        : `ধন্যবাদ ${fullName}। "${requiredService}" সংক্রান্ত আপনার তথ্যগুলো WhatsApp মেসেজ হিসেবে প্রস্তুত করা হয়েছে।`;
    }

    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
    form.reset();
    form.style.display = 'none';
    successBox.classList.add('is-visible');
    successBox.scrollIntoView({ behavior: 'smooth', block: 'center' });
  });

  resetBtn?.addEventListener('click', () => {
    form.reset();
    form.style.display = 'grid';
    successBox.classList.remove('is-visible');
  });
}
