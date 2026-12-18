/**
 * Nirman Bangla Studio — Shared Layout Components
 * Renders consistent Header (with BN/EN switcher), Mobile Drawer, Footer, and Back-to-Top
 */

import { getLanguage, setLanguage, onLanguageChange, applyStaticTranslations } from './i18n.js';

// Enable progressive enhancement reveal only when JS is active
document.documentElement.classList.add('js-ready');

const NAV_ITEMS = [
  { href: 'index.html', en: 'Home', bn: 'হোম', key: 'home' },
  { href: 'about.html', en: 'About', bn: 'আমাদের সম্পর্কে', key: 'about' },
  { href: 'services.html', en: 'Services', bn: 'সেবাসমূহ', key: 'services' },
  { href: 'projects.html', en: 'Projects', bn: 'প্রকল্পসমূহ', key: 'projects' },
  { href: 'journal.html', en: 'Journal', bn: 'জার্নাল', key: 'journal' },
  { href: 'contact.html', en: 'Contact', bn: 'যোগাযোগ', key: 'contact' }
];

export function initSharedLayout(activePage = 'home') {
  renderHeader(activePage);
  renderFooter();
  initBackToTop();
  initScrollReveal();
  initPageTransitions();
  applyStaticTranslations(getLanguage());

  onLanguageChange(() => {
    updateSwitcherButtons();
    renderFooter();
  });
}

function renderLangSwitcherHtml() {
  const lang = getLanguage();
  return `
    <div class="lang-switcher" role="group" aria-label="Language selection">
      <button type="button" class="lang-btn ${lang === 'bn' ? 'is-active' : ''}" data-lang-choice="bn">বাংলা</button>
      <button type="button" class="lang-btn ${lang === 'en' ? 'is-active' : ''}" data-lang-choice="en">EN</button>
    </div>
  `;
}

function updateSwitcherButtons() {
  const lang = getLanguage();
  document.querySelectorAll('[data-lang-choice]').forEach(btn => {
    btn.classList.toggle('is-active', btn.dataset.langChoice === lang);
  });
}

function bindLangSwitcherEvents() {
  document.querySelectorAll('[data-lang-choice]').forEach(btn => {
    btn.addEventListener('click', () => {
      setLanguage(btn.dataset.langChoice);
    });
  });
}

function renderHeader(activePage) {
  const headerMount = document.getElementById('site-header-mount');
  if (!headerMount) return;

  const desktopLinks = NAV_ITEMS.map(item => `
    <a href="${item.href}" class="nav-link ${item.key === activePage ? 'is-active' : ''}">
      ${item.en}
    </a>
  `).join('');

  const mobileLinks = NAV_ITEMS.map(item => `
    <a href="${item.href}" class="mobile-nav-link ${item.key === activePage ? 'is-active' : ''}">
      <span>${item.en}</span>
      <span class="mobile-nav-bn">${item.bn}</span>
    </a>
  `).join('');

  const mobileQuickLinks = NAV_ITEMS.map(item => `
    <a href="${item.href}" class="mobile-quick-link ${item.key === activePage ? 'is-active' : ''}">
      ${item.en}
    </a>
  `).join('');

  headerMount.innerHTML = `
    <a href="#main-content" class="skip-link">Skip to content</a>
    <header class="site-header" id="site-header">
      <div class="container nav-inner">
        <a href="index.html" class="brand-lockup" aria-label="Nirman Bangla Studio Home">
          <img src="assets/images/logo.png" alt="Nirman Bangla Studio Official Logo" class="brand-logo-img" width="210" height="70">
        </a>

        <nav class="nav-desktop" aria-label="Primary Utility">
          ${renderLangSwitcherHtml()}
          <a href="consultation.html" class="btn btn--primary btn--sm nav-cta-desktop">
            Book Consultation
          </a>
        </nav>

        <div class="mobile-header-actions">
          ${renderLangSwitcherHtml()}
          <button
            type="button"
            class="nav-toggle"
            id="nav-toggle"
            aria-expanded="false"
            aria-controls="mobile-drawer"
            aria-label="Toggle navigation menu"
          >
            <span class="nav-toggle-line"></span>
            <span class="nav-toggle-line"></span>
          </button>
        </div>
      </div>

      <nav class="mobile-quick-nav" aria-label="Mobile Quick Navigation">
        ${mobileQuickLinks}
      </nav>
    </header>

    <div class="mobile-drawer" id="mobile-drawer" aria-hidden="true">
      <nav aria-label="Mobile Navigation">
        <div class="mobile-nav-list">
          ${mobileLinks}
        </div>
      </nav>

      <div class="mobile-drawer-footer">
        <div class="mobile-lang-row">
          <span class="mobile-lang-label">Language</span>
          ${renderLangSwitcherHtml()}
        </div>
        <a href="consultation.html" class="btn btn--primary" style="width: 100%;">
          Book a Consultation <span class="btn-arrow">→</span>
        </a>
        <div class="mobile-contact-meta">
          <span><strong>Jashore Office:</strong> 690, Balia Vakutia, Jashore-7400.</span>
          <span><strong>Dhaka Office:</strong> Ground Floor, House: 48, Road: 1, Block: D, Aftabnagar, Rampura, Dhaka.</span>
          <a href="tel:+8801310512471">Phone / WhatsApp: 01310512471</a>
          <a href="mailto:contact@nirmanbanglastudio.com">contact@nirmanbanglastudio.com</a>
        </div>
      </div>
    </div>
  `;

  bindLangSwitcherEvents();

  const header = document.getElementById('site-header');
  const toggleBtn = document.getElementById('nav-toggle');
  const drawer = document.getElementById('mobile-drawer');

  let lastScrollY = Math.max(0, window.scrollY || 0);

  const onScroll = () => {
    const currentY = Math.max(0, window.scrollY || 0);
    const headerHeight = header.offsetHeight || 112;
    const drawerOpen = drawer?.classList.contains('is-open');

    if (currentY > 24) {
      header.classList.add('is-scrolled');
    } else {
      header.classList.remove('is-scrolled');
    }

    if (currentY <= 10 || drawerOpen) {
      header.classList.remove('is-hidden');
    } else if (currentY > headerHeight && currentY > lastScrollY + 4) {
      header.classList.add('is-hidden');
    } else if (currentY < lastScrollY - 4) {
      header.classList.remove('is-hidden');
    }

    lastScrollY = currentY;
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  toggleBtn?.addEventListener('click', () => {
    const isOpen = toggleBtn.getAttribute('aria-expanded') === 'true';
    toggleBtn.setAttribute('aria-expanded', String(!isOpen));
    drawer.classList.toggle('is-open', !isOpen);
    drawer.setAttribute('aria-hidden', String(isOpen));
    document.body.style.overflow = !isOpen ? 'hidden' : '';
  });

  drawer?.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      toggleBtn.setAttribute('aria-expanded', 'false');
      drawer.classList.remove('is-open');
      drawer.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
    });
  });
}

function renderFooter() {
  const footerMount = document.getElementById('site-footer-mount');
  if (!footerMount) return;

  const lang = getLanguage();
  const year = new Date().getFullYear();

  const desc = lang === 'en'
    ? 'An architecture & engineering studio in Jashore crafting aesthetic, structurally sound, and sustainable spaces.'
    : 'যশোর ও বাংলাদেশে নান্দনিক, নিরাপদ ও টেকসই স্থাপত্য ও প্রকৌশল নকশায় প্রতিশ্রুতিবদ্ধ একটি স্টুডিও।';

  footerMount.innerHTML = `
    <footer class="site-footer" id="site-footer">
      <div class="footer-silhouette" aria-hidden="true">
        <svg viewBox="0 0 1440 120" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
          <!-- Subtle drafting grid lines -->
          <g stroke="rgba(223,166,60,0.14)" stroke-width="0.75">
            <line x1="0" y1="92" x2="1440" y2="92"/>
            <line x1="240" y1="18" x2="240" y2="120" stroke-dasharray="3 4"/>
            <line x1="720" y1="10" x2="720" y2="120" stroke-dasharray="3 4"/>
            <line x1="1180" y1="20" x2="1180" y2="120" stroke-dasharray="3 4"/>
          </g>
          <!-- Back layer: distant skyline & structural truss span -->
          <path d="M0,120 L0,88 L55,88 L55,66 L105,66 L105,84 L165,84 L165,52 L225,52 L225,78 L280,78 L280,62 L335,62 L335,90 L420,90 L420,44 L485,44 L485,82 L560,82 L560,58 L625,58 L625,86 L730,86 L730,36 L795,36 L795,74 L865,74 L865,54 L930,54 L930,88 L1015,88 L1015,42 L1085,42 L1085,78 L1155,78 L1155,58 L1225,58 L1225,84 L1310,84 L1310,64 L1375,64 L1375,88 L1440,88 L1440,120 Z" fill="#2B2722"/>
          <!-- Middle layer: commercial towers, cantilevered volumes, crane & bridge cables -->
          <g stroke="rgba(168,155,137,0.32)" stroke-width="1" fill="none">
            <!-- Tower crane silhouette -->
            <line x1="452" y1="44" x2="452" y2="16"/>
            <line x1="412" y1="21" x2="525" y2="21"/>
            <line x1="452" y1="16" x2="412" y2="21"/>
            <line x1="452" y1="16" x2="515" y2="21"/>
            <line x1="508" y1="21" x2="508" y2="46"/>
            <!-- Suspension / steel truss cables -->
            <path d="M840,94 L905,34 L970,94"/>
            <line x1="905" y1="34" x2="862" y2="88"/>
            <line x1="905" y1="34" x2="948" y2="88"/>
          </g>
          <path d="M0,120 L0,96 L38,96 L38,76 L92,76 L92,94 L142,94 L142,68 L198,68 L198,92 L265,92 L265,72 L322,72 L322,98 L392,98 L392,58 L468,58 L468,90 L538,90 L538,68 L602,68 L602,94 L688,94 L688,48 L762,48 L762,86 L830,86 L830,70 L895,70 L895,96 L980,96 L980,54 L1054,54 L1054,88 L1132,88 L1132,68 L1200,68 L1200,92 L1278,92 L1278,74 L1346,74 L1346,96 L1440,96 L1440,120 Z" fill="#23201C"/>
          <!-- Foreground layer: crisp architectural blocks blending into #1c1a17 base -->
          <path d="M0,120 L0,104 L76,104 L76,88 L128,88 L128,104 L218,104 L218,82 L292,82 L292,106 L364,106 L364,90 L432,90 L432,105 L514,105 L514,84 L584,84 L584,106 L662,106 L662,74 L736,74 L736,104 L810,104 L810,88 L876,88 L876,106 L958,106 L958,80 L1032,80 L1032,104 L1110,104 L1110,86 L1182,86 L1182,105 L1258,105 L1258,90 L1328,90 L1328,105 L1440,105 L1440,120 Z" fill="#1c1a17"/>
        </svg>
      </div>

      <div class="footer-body">
        <div class="container">
          <div class="footer-5col-grid">
            <!-- Col 1: Navigation -->
            <div class="footer-col">
              <h3 class="footer-col-title">${lang === 'en' ? 'Navigation' : 'নেভিগেশন'}</h3>
              <ul class="footer-link-list">
                <li><a href="index.html">${lang === 'en' ? 'Home' : 'হোম'}</a></li>
                <li><a href="about.html">${lang === 'en' ? 'About' : 'আমাদের সম্পর্কে'}</a></li>
                <li><a href="projects.html">${lang === 'en' ? 'Projects' : 'প্রকল্পসমূহ'}</a></li>
                <li><a href="journal.html">${lang === 'en' ? 'Blog' : 'ব্লগ'}</a></li>
                <li><a href="contact.html">${lang === 'en' ? 'Contact' : 'যোগাযোগ'}</a></li>
              </ul>
            </div>

            <!-- Col 2: Core Services -->
            <div class="footer-col">
              <h3 class="footer-col-title">${lang === 'en' ? 'Core Services' : 'মূল সেবাসমূহ'}</h3>
              <ul class="footer-link-list">
                <li><a href="services.html#digital-survey">Digital Survey</a></li>
                <li><a href="services.html#landscape-design">Landscape Design</a></li>
                <li><a href="services.html#building-design">Building Design</a></li>
                <li><a href="services.html#interior-design">Interior Design</a></li>
              </ul>
            </div>

            <!-- Col 3: Execution & Legal -->
            <div class="footer-col footer-col--span2-mobile">
              <h3 class="footer-col-title">${lang === 'en' ? 'Execution & Legal' : 'বাস্তবায়ন ও নীতিমালা'}</h3>
              <ul class="footer-link-list">
                <li><a href="services.html#estimating-and-costing">Estimating &amp; Costing</a></li>
                <li><a href="services.html#quality-inspection-supervision">Quality Inspection &amp; Site Supervision</a></li>
                <li><a href="services.html#project-management">Project Management</a></li>
                <li><a href="services.html#water-treatment-filtering">Water Treatment &amp; Filtering</a></li>
                <li><a href="terms.html">${lang === 'en' ? 'Terms & Conditions' : 'শর্তাবলী'}</a></li>
                <li><a href="refund.html">${lang === 'en' ? 'Refund & Cancellation Policy' : 'রিফান্ড নীতি'}</a></li>
                <li><a href="privacy.html">${lang === 'en' ? 'Privacy Policy' : 'গোপনীয়তা নীতি'}</a></li>
              </ul>
            </div>

            <!-- Col 4: Social Buttons -->
            <div class="footer-col footer-col--social">
              <h3 class="footer-col-title">${lang === 'en' ? 'Connect' : 'সোশ্যাল'}</h3>
              <div class="footer-social-circles" aria-label="Social Media">
                <a href="https://www.facebook.com/share/1Av9JSDris/?mibextid=wwXIfr" target="_blank" rel="noopener noreferrer" class="footer-social-circle" aria-label="Facebook" title="Facebook">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
                </a>
                <a href="https://www.instagram.com/nirmanbanglastudio?hvrq=cnJoeXdtdGRsOXdy&utm_source=qr" target="_blank" rel="noopener noreferrer" class="footer-social-circle" aria-label="Instagram" title="Instagram">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="0.75" fill="currentColor"/></svg>
                </a>
                <a href="https://youtube.com/@nirmanbanglastudio?si=2wO5w1QlRgVd5qNz" target="_blank" rel="noopener noreferrer" class="footer-social-circle" aria-label="YouTube" title="YouTube">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2.5" y="5" width="19" height="14" rx="4"/><polygon points="10 9 16 12 10 15 10 9" fill="currentColor" stroke="none"/></svg>
                </a>
                <a href="https://wa.me/8801310512471" target="_blank" rel="noopener noreferrer" class="footer-social-circle" aria-label="WhatsApp" title="WhatsApp">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 11.5a8.5 8.5 0 0 1-12.5 7.5L3 20.5l1.5-5.2A8.5 8.5 0 1 1 21 11.5z"/><path d="M9.5 9.2c.2-.5.5-.5.8-.5h.6c.2 0 .4.1.5.4l.7 1.6c.1.2 0 .5-.1.6l-.5.6c.6 1 1.4 1.8 2.4 2.3l.6-.5c.2-.2.4-.2.6-.1l1.6.7c.3.1.4.3.4.5v.6c0 .3 0 .6-.5.8-.6.3-1.8.4-3.4-.3-1.6-.7-3.4-2.4-4.1-4-.7-1.6-.5-2.8-.2-3.4z"/></svg>
                </a>
              </div>
            </div>

            <!-- Col 5: Contact & Offices -->
            <div class="footer-col footer-col--contact">
              <p class="footer-wordmark">Nirman Bangla Studio</p>
              <p class="footer-tagline">LET'S CREATE SPACES THAT INSPIRE.</p>
              <div class="footer-contact-details">
                <p><strong>Jashore Office:</strong> 690, Balia Vakutia, Jashore-7400.</p>
                <p><strong>Dhaka Office:</strong> Ground Floor, House: 48, Road: 1, Block: D, Aftabnagar, Rampura, Dhaka.</p>
                <p>
                  <strong>Phone / WhatsApp:</strong>
                  <a href="tel:+8801310512471">01310512471</a> ·
                  <a href="https://wa.me/8801310512471" target="_blank" rel="noopener noreferrer">WhatsApp</a>
                </p>
                <p>
                  <strong>Email:</strong>
                  <a href="mailto:contact@nirmanbanglastudio.com">contact@nirmanbanglastudio.com</a>
                </p>
              </div>
            </div>
          </div>

          <div class="footer-bottom">
            <a href="index.html" class="footer-brand-badge" aria-label="Nirman Bangla Studio">
              <img src="assets/images/logo.png" alt="Nirman Bangla Studio Logo" class="footer-logo-img" width="132" height="44">
            </a>

            <div class="footer-legal-links">
              <a href="terms.html">${lang === 'en' ? 'Terms & Conditions' : 'শর্তাবলী'}</a>
              <a href="refund.html">${lang === 'en' ? 'Refund & Cancellation Policy' : 'রিফান্ড নীতি'}</a>
              <a href="privacy.html">${lang === 'en' ? 'Privacy Policy' : 'গোপনীয়তা নীতি'}</a>
            </div>

            <p class="footer-copyright">
              © ${year} Nirman Bangla Studio. All rights reserved. ·
              <span class="en-text">Designed by <a href="https://www.rakin.online" target="_blank" rel="noopener noreferrer" class="footer-credit-link">Rakin Ashab</a>.</span>
            </p>
          </div>
        </div>
      </div>
    </footer>
  `;
}

function initBackToTop() {
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'back-to-top';
  btn.setAttribute('aria-label', 'Back to top');
  btn.innerHTML = '↑';
  document.body.appendChild(btn);

  let footerVisible = false;
  const footerEl = document.getElementById('site-footer');
  if (footerEl && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
      footerVisible = entries.some(e => e.isIntersecting);
      toggleVisibility();
    }, { threshold: 0.05 });
    observer.observe(footerEl);
  }

  const toggleVisibility = () => {
    if (window.scrollY > 450 && !footerVisible) {
      btn.classList.add('is-visible');
    } else {
      btn.classList.remove('is-visible');
    }
  };

  window.addEventListener('scroll', toggleVisibility, { passive: true });
  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

export function initScrollReveal() {
  const targets = document.querySelectorAll('.reveal:not(.is-visible)');
  if (!targets.length) return;

  // Assign subtle stagger indices to sibling cards inside grids/lists
  const staggerContainers = '.portfolio-grid, .services-grid, .process-grid, .journal-grid, .services-editorial-list, .contact-cards-grid';
  document.querySelectorAll(staggerContainers).forEach(container => {
    const children = container.querySelectorAll('.reveal');
    children.forEach((child, idx) => {
      child.style.setProperty('--stagger', String(idx));
    });
  });

  const prefersReduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  if (prefersReduced || !('IntersectionObserver' in window)) {
    targets.forEach(el => el.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.06, rootMargin: '0px 0px -24px 0px' }
  );

  targets.forEach(el => observer.observe(el));
}

function initPageTransitions() {
  const prefersReduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  if (prefersReduced) return;

  window.addEventListener('pageshow', () => {
    document.getElementById('main-content')?.classList.remove('is-leaving');
  });

  document.addEventListener('click', e => {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const link = e.target.closest('a');
    if (!link) return;

    const href = link.getAttribute('href');
    if (!href || href.startsWith('#') || href.startsWith('mailto:') || href.startsWith('tel:') || link.target === '_blank') return;

    const url = new URL(link.href, window.location.href);
    if (url.origin !== window.location.origin) return;
    if (url.pathname === window.location.pathname && url.search === window.location.search && url.hash) return;

    const main = document.getElementById('main-content');
    if (!main) return;

    e.preventDefault();
    main.classList.add('is-leaving');
    window.setTimeout(() => {
      window.location.href = link.href;
    }, 165);
  });
}
