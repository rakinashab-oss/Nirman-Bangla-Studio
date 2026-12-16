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
          <span>Jashore, Khulna, Bangladesh, 7400</span>
          <a href="tel:+8801310512471">Phone: 01310-512471</a>
          <a href="mailto:nirmanbanglastudio@gmail.com">nirmanbanglastudio@gmail.com</a>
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
    ? 'An architecture and engineering studio based in Jashore, Bangladesh, committed to creating aesthetic, structurally sound, and sustainable spaces.'
    : 'আধুনিক স্থাপত্য নকশা, স্ট্রাকচারাল ইঞ্জিনিয়ারিং এবং সুপরিকল্পিত নির্মাণের সমন্বয়ে যশোর ও সারা বাংলাদেশে নান্দনিক ও টেকসই স্থান নির্মাণে প্রতিশ্রুতিবদ্ধ একটি স্থাপত্য ও প্রকৌশল স্টুডিও।';

  footerMount.innerHTML = `
    <footer class="site-footer">
      <div class="container">
        <div class="footer-top-grid">
          <div>
            <a href="index.html" class="footer-brand-badge" aria-label="Nirman Bangla Studio">
              <img src="assets/images/logo.png" alt="Nirman Bangla Studio Logo" class="footer-logo-img" width="198" height="66">
            </a>
            <p class="footer-tagline">Let's Create Spaces That Inspire.</p>
            <p class="footer-desc">${desc}</p>
          </div>

          <div>
            <h3 class="footer-col-title">Navigation</h3>
            <ul class="footer-nav">
              <li><a href="index.html" class="footer-link">${lang === 'en' ? 'Home' : 'Home — হোম'}</a></li>
              <li><a href="about.html" class="footer-link">${lang === 'en' ? 'About Us' : 'About — আমাদের সম্পর্কে'}</a></li>
              <li><a href="services.html" class="footer-link">${lang === 'en' ? 'Services' : 'Services — সেবাসমূহ'}</a></li>
              <li><a href="projects.html" class="footer-link">${lang === 'en' ? 'Projects' : 'Projects — প্রকল্পসমূহ'}</a></li>
              <li><a href="journal.html" class="footer-link">${lang === 'en' ? 'Journal' : 'Journal — জার্নাল'}</a></li>
              <li><a href="consultation.html" class="footer-link">${lang === 'en' ? 'Book Consultation' : 'Consultation — পরামর্শ বুকিং'}</a></li>
              <li><a href="contact.html" class="footer-link">${lang === 'en' ? 'Contact' : 'Contact — যোগাযোগ'}</a></li>
            </ul>
          </div>

          <div>
            <h3 class="footer-col-title">Core Services</h3>
            <ul class="footer-nav">
              <li><a href="services.html" class="footer-link">Architectural Design</a></li>
              <li><a href="services.html" class="footer-link">Structural Design</a></li>
              <li><a href="services.html" class="footer-link">Civil Engineering Consultancy</a></li>
              <li><a href="services.html" class="footer-link">Interior Design</a></li>
              <li><a href="services.html" class="footer-link">3D Visualization</a></li>
              <li><a href="services.html" class="footer-link">Building Planning</a></li>
            </ul>
          </div>

          <div>
            <h3 class="footer-col-title">Studio &amp; Contact</h3>
            <div class="footer-contact-list">
              <div class="footer-contact-item">
                <strong>Location</strong>
                <span>Jashore, Khulna, Bangladesh, 7400</span>
              </div>
              <div class="footer-contact-item">
                <strong>Phone &amp; WhatsApp</strong>
                <a href="tel:+8801310512471">01310-512471</a> ·
                <a href="https://wa.me/8801310512471" target="_blank" rel="noopener noreferrer">WhatsApp</a><br>
                <a href="tel:+8801844871303">+8801844871303</a>
              </div>
              <div class="footer-contact-item">
                <strong>Email</strong>
                <a href="mailto:nirmanbanglastudio@gmail.com">nirmanbanglastudio@gmail.com</a>
              </div>
              <div class="footer-contact-item">
                <strong>Social</strong>
                <a href="https://www.facebook.com/search/top?q=Nirman%20Bangla%20Studio" target="_blank" rel="noopener noreferrer">Facebook</a> ·
                <a href="https://www.youtube.com/@nirmanbanglastudio" target="_blank" rel="noopener noreferrer">YouTube</a>
              </div>
            </div>
          </div>
        </div>

        <div class="footer-bottom">
          <div>
            <p>© ${year} Nirman Bangla Studio. All rights reserved. | Jashore, Bangladesh</p>
            <p class="en-text" style="margin-top:0.3rem;font-size:0.78rem;letter-spacing:0.06em;">
              Designed by <span style="color:var(--brand-yellow);font-weight:600;">Rakin Ashab</span>.
            </p>
          </div>
          <div class="footer-legal-links">
            <a href="privacy.html">${lang === 'en' ? 'Privacy Policy' : 'গোপনীয়তা নীতি (Privacy)'}</a>
            <a href="terms.html">${lang === 'en' ? 'Terms & Conditions' : 'শর্তাবলী (Terms)'}</a>
            <a href="disclaimer.html">${lang === 'en' ? 'Disclaimer' : 'দায়মুক্তি (Disclaimer)'}</a>
            <a href="cookies.html">${lang === 'en' ? 'Cookie Policy' : 'কুকি নীতি (Cookies)'}</a>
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

  const toggleVisibility = () => {
    if (window.scrollY > 450) {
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
