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
    <a href="${item.href}" class="nav-link ${item.key === 'contact' ? 'nav-link--contact' : ''} ${item.key === activePage ? 'is-active' : ''}">
      ${item.en}
    </a>
  `).join('');

  const mobileLinks = NAV_ITEMS.map(item => `
    <a href="${item.href}" class="mobile-dropdown-link ${item.key === activePage ? 'is-active' : ''}">
      ${item.en}
    </a>
  `).join('');

  headerMount.innerHTML = `
    <a href="#main-content" class="skip-link">Skip to content</a>
    <header class="site-header" id="site-header">
      <div class="container nav-inner">
        <a href="index.html" class="brand-lockup" aria-label="Nirman Bangla Studio Home">
          <img src="assets/images/header-mark.png" alt="Nirman Bangla Studio Mark" class="brand-mark-img" width="44" height="48">
          <span class="brand-wordmark-wrap">
            <span class="brand-wordmark-title">NIRMAN BANGLA STUDIO</span>
            <span class="brand-wordmark-sub">ARCHITECTURE &amp; ENGINEERING</span>
          </span>
        </a>

        <nav class="nav-desktop" aria-label="Primary Navigation">
          <div class="nav-links">
            ${desktopLinks}
          </div>
          <div class="nav-desktop-lang">
            ${renderLangSwitcherHtml()}
          </div>
        </nav>

        <button
          type="button"
          class="nav-dots-btn"
          id="nav-toggle"
          aria-expanded="false"
          aria-controls="mobile-dropdown"
          aria-label="Open navigation menu"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true">
            <line x1="4" y1="7" x2="20" y2="7"/>
            <line x1="4" y1="12" x2="20" y2="12"/>
            <line x1="4" y1="17" x2="20" y2="17"/>
          </svg>
        </button>
      </div>

      <div class="mobile-dropdown" id="mobile-dropdown" aria-hidden="true">
        <nav class="mobile-dropdown-nav" aria-label="Mobile Navigation">
          ${mobileLinks}
          <div class="mobile-dropdown-lang">
            <span class="mobile-lang-label">Language</span>
            ${renderLangSwitcherHtml()}
          </div>
        </nav>
      </div>
    </header>
  `;

  bindLangSwitcherEvents();
  updateSwitcherButtons();

  const header = document.getElementById('site-header');
  const toggleBtn = document.getElementById('nav-toggle');
  const dropdown = document.getElementById('mobile-dropdown');

  const closeMenu = () => {
    if (!toggleBtn || !dropdown) return;
    toggleBtn.setAttribute('aria-expanded', 'false');
    dropdown.classList.remove('is-open');
    dropdown.setAttribute('aria-hidden', 'true');
  };

  const onScroll = () => {
    const currentY = Math.max(0, window.scrollY || 0);
    header.classList.toggle('is-scrolled', currentY > 12);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  toggleBtn?.addEventListener('click', e => {
    e.stopPropagation();
    const isOpen = toggleBtn.getAttribute('aria-expanded') === 'true';
    toggleBtn.setAttribute('aria-expanded', String(!isOpen));
    dropdown.classList.toggle('is-open', !isOpen);
    dropdown.setAttribute('aria-hidden', String(isOpen));
  });

  dropdown?.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', closeMenu);
  });

  document.addEventListener('click', e => {
    if (dropdown?.classList.contains('is-open') && !header.contains(e.target)) {
      closeMenu();
    }
  });

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && dropdown?.classList.contains('is-open')) {
      closeMenu();
    }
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
        <img src="assets/images/footer-skyline.jpg" alt="" class="footer-skyline-img" loading="lazy" width="2000" height="636">
      </div>

      <div class="footer-body">
        <div class="container">
          <!-- Mobile-only compact header (Logo + Studio Name + 3 Social Icons) -->
          <div class="footer-mobile-brand-bar">
            <div class="footer-mobile-brand-left">
              <a href="index.html" class="footer-brand-badge" aria-label="Nirman Bangla Studio">
                <img src="assets/images/footer-logo.png" alt="Nirman Bangla Studio Logo" class="footer-logo-img" width="120" height="78">
              </a>
              <div class="footer-mobile-brand-text">
                <p class="footer-wordmark">Nirman Bangla Studio</p>
                <p class="footer-tagline">LET'S CREATE SPACES THAT INSPIRE.</p>
              </div>
            </div>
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
            </div>
          </div>

          <!-- Mobile-only compact 2-column Services + Office & Contact -->
          <div class="footer-mobile-2col">
            <div class="footer-col">
              <h3 class="footer-col-title">${lang === 'en' ? 'Services' : 'সেবাসমূহ'}</h3>
              <ul class="footer-mobile-bullet-list">
                <li><a href="services.html#building-design">Building &amp; Landscape Design</a></li>
                <li><a href="services.html#digital-survey">Digital Survey &amp; Supervision</a></li>
                <li><a href="services.html#estimating-and-costing">Estimating &amp; Costing</a></li>
                <li><a href="services.html#project-management">Project Management</a></li>
              </ul>
            </div>
            <div class="footer-col">
              <h3 class="footer-col-title">${lang === 'en' ? 'Office & Contact' : 'অফিস ও যোগাযোগ'}</h3>
              <ul class="footer-mobile-bullet-list footer-mobile-contact-list">
                <li><strong>Jashore:</strong> 690, Balia Vakutia, Jashore-7400.</li>
                <li><strong>Dhaka:</strong> Ground Floor, House: 48, Road: 1, Block: D, Aftabnagar, Rampura, Dhaka.</li>
                <li><strong>Call:</strong> <a href="tel:+8801310512471">01310512471</a></li>
                <li class="footer-mobile-email"><strong>Email:</strong> <a href="mailto:contact@nirmanbanglastudio.com">contact@nirmanbanglastudio.com</a></li>
              </ul>
            </div>
          </div>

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
                <li><a href="refund.html">${lang === 'en' ? 'Refund & Cancellation Policy' : 'রিফান্ড নীতি'}</a></li>
              </ul>
            </div>

            <!-- Col 4: Connect (3 icons only: Facebook, Instagram, YouTube) -->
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
                  <a href="tel:+8801310512471">01310512471</a> •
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
            <a href="index.html" class="footer-brand-badge footer-bottom-logo" aria-label="Nirman Bangla Studio">
              <img src="assets/images/footer-logo.png" alt="Nirman Bangla Studio Logo" class="footer-logo-img" width="132" height="86">
            </a>

            <div class="footer-legal-links">
              <a href="terms.html">${lang === 'en' ? 'Terms' : 'শর্তাবলী'}</a>
              <span class="footer-legal-sep" aria-hidden="true">|</span>
              <a href="refund.html">${lang === 'en' ? 'Refund Policy' : 'রিফান্ড নীতি'}</a>
              <span class="footer-legal-sep" aria-hidden="true">|</span>
              <a href="privacy.html">${lang === 'en' ? 'Privacy Policy' : 'গোপনীয়তা নীতি'}</a>
            </div>

            <p class="footer-copyright">
              © ${year} Nirman Bangla Studio ·
              <span class="en-text">Designed by <a href="https://www.rakin.online" target="_blank" rel="noopener noreferrer" class="footer-credit-link">Rakin Ashab</a></span>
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
