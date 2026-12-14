/**
 * Nirman Bangla Studio — Admin Shared Shell (Sidebar, Topbar, Toasts, Confirm Dialogs)
 */

import { isFirebaseConfigured } from '../../assets/js/firebase/config.js';
import { logoutAdmin } from '../../assets/js/firebase/auth-guard.js';

const ADMIN_NAV = [
  { group: 'Overview', items: [
    { href: '/admin/dashboard.html', key: 'dashboard', label: 'Dashboard', icon: '◫' }
  ]},
  { group: 'Content CMS', items: [
    { href: '/admin/projects.html', key: 'projects', label: 'Projects', icon: '◩' },
    { href: '/admin/blogs.html', key: 'blogs', label: 'Journal / Blogs', icon: '▤' },
    { href: '/admin/services.html', key: 'services', label: 'Services', icon: '◈' }
  ]},
  { group: 'Client Relations', items: [
    { href: '/admin/inquiries.html', key: 'inquiries', label: 'Inquiries', icon: '✉', badgeId: 'nav-inquiry-badge' }
  ]},
  { group: 'Configuration', items: [
    { href: '/admin/settings.html', key: 'settings', label: 'Settings Overview', icon: '⚙' },
    { href: '/admin/settings/website.html', key: 'settings-website', label: 'Website & Home', icon: '⌂' },
    { href: '/admin/settings/contact.html', key: 'settings-contact', label: 'Contact Info', icon: '☎' },
    { href: '/admin/settings/social.html', key: 'settings-social', label: 'Social Links', icon: '↗' },
    { href: '/admin/settings/legal.html', key: 'settings-legal', label: 'Legal Pages', icon: '§' },
    { href: '/admin/profile.html', key: 'profile', label: 'Admin Profile', icon: '◉' }
  ]}
];

export function initAdminShell({ activeKey, breadcrumbs = [], adminUser = null }) {
  const sidebarMount = document.getElementById('admin-sidebar-mount');
  const topbarMount = document.getElementById('admin-topbar-mount');

  if (sidebarMount) {
    const navHtml = ADMIN_NAV.map(section => `
      <div class="sidebar-section-title">${section.group}</div>
      ${section.items.map(item => `
        <a href="${item.href}" class="sidebar-link ${item.key === activeKey ? 'is-active' : ''}">
          <span class="sidebar-icon">${item.icon}</span>
          <span class="sidebar-label">${item.label}</span>
          ${item.badgeId ? `<span class="sidebar-badge" id="${item.badgeId}" style="display:none;">0</span>` : ''}
        </a>
      `).join('')}
    `).join('');

    sidebarMount.innerHTML = `
      <div class="sidebar-backdrop" id="sidebar-backdrop"></div>
      <aside class="admin-sidebar" id="admin-sidebar">
        <div>
          <div class="sidebar-header">
            <a href="/admin/dashboard.html" class="sidebar-brand">
              <div class="sidebar-logo-box">
                <img src="/assets/images/logo.png" alt="Nirman Bangla Studio">
              </div>
              <span class="sidebar-brand-text">Studio CMS</span>
            </a>
          </div>
          <nav class="sidebar-nav" aria-label="Admin Navigation">
            ${navHtml}
          </nav>
        </div>
        <div class="sidebar-footer">
          <a href="/index.html" target="_blank" rel="noopener noreferrer" class="sidebar-link">
            <span class="sidebar-icon">↗</span>
            <span class="sidebar-label">View Public Site</span>
          </a>
          <button type="button" class="sidebar-link" id="sidebar-logout-btn" style="width:100%;background:none;text-align:left;cursor:pointer;">
            <span class="sidebar-icon">⎋</span>
            <span class="sidebar-label">Logout</span>
          </button>
        </div>
      </aside>
    `;
  }

  if (topbarMount) {
    const crumbsHtml = breadcrumbs.map((c, idx) => {
      const sep = idx < breadcrumbs.length - 1 ? '<span>/</span>' : '';
      return c.href ? `<a href="${c.href}">${c.label}</a>${sep}` : `<span>${c.label}</span>${sep}`;
    }).join('');

    const userLabel = adminUser?.displayName || adminUser?.email || 'Administrator';

    topbarMount.innerHTML = `
      <header class="admin-topbar">
        <div class="topbar-left">
          <button type="button" class="topbar-toggle" id="sidebar-toggle-btn" aria-label="Toggle sidebar">☰</button>
          <nav class="admin-breadcrumb" aria-label="Breadcrumb">${crumbsHtml}</nav>
        </div>
        <div class="topbar-right">
          <a href="/admin/profile.html" class="topbar-user-pill">
            <span>${userLabel}</span>
          </a>
          <button type="button" class="btn btn--outline btn--sm" id="topbar-logout-btn">Logout</button>
        </div>
      </header>
    `;
  }

  // Config warning banner if Firebase credentials are not yet inserted
  const contentEl = document.querySelector('.admin-content');
  if (contentEl && !isFirebaseConfigured()) {
    const banner = document.createElement('div');
    banner.className = 'config-banner';
    banner.innerHTML = `
      <div>
        <strong>Firebase Not Configured:</strong> Paste your Firebase Web App config into
        <code>assets/js/firebase/config.js</code> to connect Authentication &amp; Cloud Firestore.
      </div>
      <a href="/SETUP_FIREBASE_CLOUDINARY.md" target="_blank" class="btn btn--outline btn--sm">Setup Guide</a>
    `;
    contentEl.prepend(banner);
  }

  // Sidebar collapse (desktop) & drawer (mobile)
  const sidebar = document.getElementById('admin-sidebar');
  const backdrop = document.getElementById('sidebar-backdrop');
  const toggleBtn = document.getElementById('sidebar-toggle-btn');

  toggleBtn?.addEventListener('click', () => {
    if (window.innerWidth <= 960) {
      sidebar?.classList.toggle('is-mobile-open');
      backdrop?.classList.toggle('is-open');
    } else {
      sidebar?.classList.toggle('is-collapsed');
    }
  });

  backdrop?.addEventListener('click', () => {
    sidebar?.classList.remove('is-mobile-open');
    backdrop?.classList.remove('is-open');
  });

  // Logout handlers
  [document.getElementById('sidebar-logout-btn'), document.getElementById('topbar-logout-btn')].forEach(btn => {
    btn?.addEventListener('click', async () => {
      await logoutAdmin();
      window.location.href = '/admin/login.html';
    });
  });

  ensureToastContainer();
}

function ensureToastContainer() {
  if (!document.getElementById('toast-container')) {
    const el = document.createElement('div');
    el.id = 'toast-container';
    el.className = 'toast-container';
    document.body.appendChild(el);
  }
}

export function showToast(message, type = 'success') {
  ensureToastContainer();
  const container = document.getElementById('toast-container');
  const toast = document.createElement('div');
  toast.className = `toast ${type === 'error' ? 'toast--error' : ''}`;
  toast.textContent = message;
  container.appendChild(toast);
  setTimeout(() => toast.remove(), 3800);
}

export function confirmDialog(title, message) {
  return new Promise(resolve => {
    const backdrop = document.createElement('div');
    backdrop.className = 'modal-backdrop is-open';
    backdrop.innerHTML = `
      <div class="modal-card" role="dialog" aria-modal="true">
        <h3 style="margin:0 0 0.5rem;font-size:1.15rem;">${title}</h3>
        <p style="margin:0 0 1.25rem;color:var(--text-secondary);">${message}</p>
        <div style="display:flex;justify-content:flex-end;gap:0.65rem;">
          <button type="button" class="btn btn--outline btn--sm" data-confirm="false">Cancel</button>
          <button type="button" class="btn btn--danger btn--sm" data-confirm="true">Confirm</button>
        </div>
      </div>
    `;
    document.body.appendChild(backdrop);

    backdrop.querySelectorAll('[data-confirm]').forEach(btn => {
      btn.addEventListener('click', () => {
        const res = btn.dataset.confirm === 'true';
        backdrop.remove();
        resolve(res);
      });
    });
  });
}
