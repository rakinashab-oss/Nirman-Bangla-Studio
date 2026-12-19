/**
 * Nirman Bangla Studio — Language Switcher & i18n Engine
 * Default: 'bn' (Bangla-first), Optional: 'en' (Full English)
 */

const STORAGE_KEY = 'nbs_lang';
const listeners = new Set();

export function getLanguage() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved === 'en' ? 'en' : 'bn';
  } catch {
    return 'bn';
  }
}

export function setLanguage(lang) {
  const normalized = lang === 'en' ? 'en' : 'bn';
  try {
    localStorage.setItem(STORAGE_KEY, normalized);
  } catch {
    // Ignore storage errors in restricted environments
  }
  document.documentElement.lang = normalized;
  applyStaticTranslations(normalized);
  listeners.forEach(cb => cb(normalized));
}

export function onLanguageChange(cb) {
  listeners.add(cb);
  return () => listeners.delete(cb);
}

export function applyStaticTranslations(lang = getLanguage()) {
  document.documentElement.lang = lang;

  document.querySelectorAll('[data-i18n]').forEach(el => {
    if (el.dataset.bnHtml === undefined) {
      el.dataset.bnHtml = el.innerHTML;
    }
    const key = el.dataset.i18n;
    if (lang === 'en' && EN_TRANSLATIONS[key] !== undefined) {
      el.innerHTML = EN_TRANSLATIONS[key];
    } else {
      el.innerHTML = el.dataset.bnHtml;
    }
  });

  document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
    if (el.dataset.bnPlaceholder === undefined) {
      el.dataset.bnPlaceholder = el.getAttribute('placeholder') || '';
    }
    const key = el.dataset.i18nPlaceholder;
    if (lang === 'en' && EN_PLACEHOLDERS[key] !== undefined) {
      el.setAttribute('placeholder', EN_PLACEHOLDERS[key]);
    } else {
      el.setAttribute('placeholder', el.dataset.bnPlaceholder);
    }
  });
}

export const EN_PLACEHOLDERS = {
  'form.name.ph': 'e.g., Tanvir Ahmed',
  'form.location.ph': 'e.g., Jashore / Dhaka',
  'form.landSize.ph': 'e.g., 5 Katha / 2,400 Sq. Ft.',
  'form.desc.ph': 'Share your land area, number of storeys, and any specific requirements...'
};

export const EN_TRANSLATIONS = {
  /* ---------------- HOME PAGE ---------------- */
  'home.hero.headline': 'Your Dream Architecture,<br>Crafted With Our Creativity.',
  'home.hero.lead': 'Combining contemporary architecture, thoughtful spatial planning, and engineering precision to create aesthetic and functional spaces.',
  'home.hero.cta1': 'View Our Work <span class="btn-arrow">→</span>',
  'home.hero.cta2': 'Book a Consultation',
  'home.hero.caption': 'Conceptual Architectural Visualization — Nirman Bangla Studio',

  'home.about.heading': 'Where Restrained Aesthetics Meet Engineering Precision',
  'home.about.p1': 'An architecture and engineering studio in Jashore, Bangladesh—uniting climate-responsive design, natural daylight, and safe structural engineering.',
  'home.about.link': 'Learn more about the studio →',
  'home.phil1.title': 'Climate-Responsive Architecture',
  'home.phil1.desc': 'Natural airflow and passive cooling built for local weather.',
  'home.phil2.title': 'Structural Integrity',
  'home.phil2.desc': 'Code-compliant engineering for durable, cost-efficient structures.',
  'home.phil3.title': 'Timeless Simplicity',
  'home.phil3.desc': 'Material honesty and functional clarity without excess.',

  'home.projects.heading': 'Selected Architecture &amp; Engineering Projects',
  'home.projects.desc': 'A curated presentation of our architectural and engineering design approach, materiality, and spatial planning.',
  'home.projects.link': 'View All Projects →',

  'home.interior.heading': 'Our Interior Projects',
  'home.interior.desc': 'Thoughtful, functional, and refined interior spaces crafted for residential, commercial, and office environments.',
  'home.interior.link': 'View All Interior →',

  'home.services.heading': 'Our Integrated Services',
  'home.services.desc': 'Structured solutions across Pre-Design, Design, Execution, and Project Management.',
  'home.services.link': 'Explore All Services →',

  'home.process.heading': 'Our Disciplined Working Process',
  'home.process.desc': 'Every project progresses with transparency, punctuality, and close collaboration with our clients.',
  'home.step1.title': 'Consultation &amp; Site Analysis',
  'home.step1.desc': 'Reviewing your requirements, budget, site orientation, and environmental conditions.',
  'home.step2.title': 'Concept &amp; Floor Planning',
  'home.step2.desc': 'Developing initial architectural layouts and 3D concepts that maximize spatial efficiency.',
  'home.step3.title': 'Engineering &amp; Working Drawings',
  'home.step3.desc': 'Preparing detailed structural, electrical, plumbing, and construction-ready working drawings.',
  'home.step4.title': 'Construction Consultancy',
  'home.step4.desc': 'Providing technical supervision and guidance to ensure construction matches design quality.',

  'home.journal.heading': 'Architectural Thoughts &amp; Construction Insights',
  'home.journal.desc': 'Recent editorial articles on modern building construction, interior design, and engineering.',
  'home.journal.link': 'Read All Articles →',

  'home.cta.heading': 'Ready to Discuss Your Next Project?',
  'home.cta.desc': 'Whether it is a residential home, commercial building, or interior space—reach out today for an initial consultation.',
  'home.cta.btn1': 'Book a Consultation <span class="btn-arrow">→</span>',
  'home.cta.btn2': 'Contact Us',

  /* ---------------- PROJECTS PAGE ---------------- */
  'projects.hero.title': 'Architecture &amp; Engineering Portfolio',
  'projects.hero.desc': 'A curated collection of our architectural, interior design, and structural engineering projects.',
  'projects.cta.title': 'Need a Bespoke Design Tailored to Your Land?',
  'projects.cta.desc': 'Book a consultation for customized architectural and engineering solutions based on your plot dimensions and needs.',

  /* ---------------- ABOUT PAGE ---------------- */
  'about.hero.title': 'About Nirman Bangla Studio',
  'about.hero.desc': 'Welcome to Nirman Bangla Studio, where creativity meets engineering excellence. We are a modern architectural and civil engineering design studio dedicated to transforming ideas into practical, aesthetic, and sustainable spaces.',
  'about.who.title': 'Who We Are',
  'about.who.p1': 'Nirman Bangla Studio focuses on delivering smart planning, innovative design solutions, and professional support for residential, commercial, and renovation projects across Bangladesh. From land to completion in every step, we are there with different services.',
  'about.why.title': 'Why Choose Us',
  'about.why.p1': 'Professional civil engineering background',
  'about.why.p2': 'Practical and budget-friendly solutions',
  'about.why.p3': 'Modern and realistic design approach',
  'about.why.p4': 'Client-focused communication',
  'about.why.p5': 'Commitment to quality and innovation',
  'about.closing.quote': '“At Nirman Bangla Studio, we don’t just design buildings — we help build dreams with planning, creativity, and trust.”',
  'about.vision.title': 'Our Vision',
  'about.vision.desc': 'To cultivate a contemporary architectural culture suited to Bangladesh’s climate, heritage, and lifestyle—sustainable, timeless, and economically practical.',
  'about.mission.title': 'Our Mission',
  'about.mission.desc': 'To provide every client with transparent communication, scientific engineering solutions, and precise design—creating buildings that are safe, cost-efficient, and enduringly refined.',
  'about.phil.heading': 'Our Design Philosophy &amp; Professional Approach',
  'about.phil.desc': 'Before starting any design, we carefully study the site’s character, solar path, and the client’s long-term functional needs.',
  'about.p1.title': 'Natural Light &amp; Ventilation',
  'about.p1.desc': 'Thoughtful placement of openings for cross-ventilation and daylighting to reduce artificial energy dependency.',
  'about.p2.title': 'Budget &amp; Material Awareness',
  'about.p2.desc': 'Controlling unnecessary costs by selecting locally available, durable building materials.',
  'about.p3.title': 'Engineering Precision',
  'about.p3.desc': 'Safe foundations, column-beam grids, and detailed working drawings aligned with building codes.',
  'about.p4.title': 'Client-Centered Collaboration',
  'about.p4.desc': 'Reflecting client feedback at every stage from initial concept to final construction drawings.',
  'about.cta.title': 'Architecture &amp; Engineering Under One Roof',
  'about.cta.desc': 'Contact us for integrated architectural design, structural engineering, and 3D visualization services.',
  'about.cta.btn2': 'Explore Services',

  /* ---------------- SERVICES PAGE ---------------- */
  'services.hero.title': 'Our Services',
  'services.hero.desc': 'From initial planning and architectural design to structural engineering, 3D visualization, and construction consultancy—complete solutions under one roof.',
  'services.cta.title': 'Not Sure Which Service Fits Your Project?',
  'services.cta.desc': 'Share your project type and land details with us—we will guide you toward the right technical path.',

  /* ---------------- JOURNAL PAGE ---------------- */
  'journal.hero.title': 'Architecture, Design &amp; Construction Insights',
  'journal.hero.desc': 'Editorial articles exploring contemporary architecture, climate-responsive building, structural safety, and interior design.',

  /* ---------------- CONSULTATION PAGE ---------------- */
  'consult.hero.title': 'Book a Project Consultation',
  'consult.hero.desc': 'Complete the form below to start an initial conversation about your new home, commercial building, or interior project.',
  'consult.how.title': 'How Does Our Consultation Process Work?',
  'consult.how.desc': 'Sharing your site location, building type, and preliminary requirements helps our architects and engineers prepare relevant solutions for our discussion.',
  'consult.s1.title': 'Initial Information Review',
  'consult.s1.desc': 'Reviewing project location, plot characteristics, and required scope of service.',
  'consult.s2.title': 'In-Person or Online Meeting',
  'consult.s2.desc': 'Scheduled discussion at our Jashore or Dhaka office, or via phone and WhatsApp.',
  'consult.s3.title': 'Direct Communication',
  'consult.s3.desc': 'For immediate assistance, call <a href="tel:+8801310512471" class="editorial-link">01310512471</a> or message on <a href="https://wa.me/8801310512471" target="_blank" rel="noopener noreferrer" class="editorial-link">WhatsApp</a>.',
  'consult.s4.title': 'Office Locations',

  'form.name.label': 'Full Name * <span class="form-label-en">Required</span>',
  'form.mobile.label': 'Phone Number * <span class="form-label-en">Required</span>',
  'form.email.label': 'Email Address (Optional) <span class="form-label-en">Optional</span>',
  'form.location.label': 'Project Location * <span class="form-label-en">Required</span>',
  'form.service.label': 'Select Service * <span class="form-label-en">Required</span>',
  'form.service.opt0': 'Select a service...',
  'form.landSize.label': 'Land Area / Project Size (Optional) <span class="form-label-en">Optional</span>',
  'form.desc.label': 'Project Details / Message * <span class="form-label-en">Required</span>',
  'form.submit': '<svg class="wa-icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12.03 2a9.97 9.97 0 0 0-8.44 15.27L2 22l4.86-1.56A9.97 9.97 0 1 0 12.03 2zm5.79 14.08c-.24.68-1.41 1.3-1.95 1.38-.5.08-1.13.11-1.82-.11-.42-.13-.96-.31-1.65-.61-2.9-1.25-4.79-4.17-4.94-4.37-.14-.19-1.18-1.57-1.18-2.99 0-1.42.74-2.12 1-2.41.26-.29.57-.36.76-.36h.55c.18 0 .42-.07.66.5.24.58.83 2.02.9 2.17.07.15.12.32.02.51-.1.19-.15.31-.29.48-.14.17-.3.38-.43.51-.14.14-.29.29-.12.58.17.29.74 1.22 1.59 1.98 1.09.97 2.01 1.27 2.3 1.42.29.14.46.12.63-.07.17-.19.72-.84.91-1.13.19-.29.38-.24.64-.14.26.1 1.67.79 1.95.93.29.14.48.22.55.34.07.12.07.69-.17 1.37z"/></svg><span>Book Consultation via WhatsApp</span>',
  'form.note': '* Submitting this form formats your details and redirects directly to our official WhatsApp (01310512471).',
  'form.success.title': 'Redirecting to WhatsApp to complete your consultation booking...',
  'form.success.note': 'If WhatsApp did not open automatically, click the button below to send your pre-filled consultation message.',
  'form.success.wa': 'Open WhatsApp Directly →',
  'form.success.reset': 'Fill Form Again',

  /* ---------------- CONTACT PAGE ---------------- */
  'contact.hero.title': 'Contact &amp; Studio Location',
  'contact.hero.desc': 'For new projects, design consultations, or technical inquiries, you can reach us directly through the channels below.',
  'contact.c1.title': 'Speak With Us Directly',
  'contact.c1.desc': 'Sunday to Thursday, 10:00 AM — 7:00 PM',
  'contact.c1.btn': 'Call Now (Click to Call)',
  'contact.c2.title': 'Message on WhatsApp',
  'contact.c2.desc': 'Share your plot dimensions, sketches, or initial project details directly.',
  'contact.c2.btn': 'Start WhatsApp Chat →',
  'contact.c3.title': 'Email &amp; Social Media',
  'contact.c3.desc': 'For official proposals, documents, and design correspondence.',
  'contact.c4.title': 'Studio Offices',
  'contact.map.desc': 'An interactive Google Map will be embedded here once the exact street address is finalized. Please call 01310512471 prior to visiting.',

  /* ---------------- LEGAL PAGES ---------------- */
  'legal.updated': 'Last Updated: December 2026',
  'privacy.title': 'Privacy Policy',
  'privacy.s1.h': '1. General Information',
  'privacy.s1.p': 'Nirman Bangla Studio is committed to protecting your personal privacy. Information submitted through this website is used exclusively to communicate with you and provide consultation services.',
  'privacy.s2.h': '2. Information Collection &amp; Use',
  'privacy.s2.p': 'When you contact us directly via phone, WhatsApp, or email, the name, mobile number, and project details you share are used exclusively to provide the consultation services you requested.',
  'privacy.s3.h': '3. Third-Party Sharing',
  'privacy.s3.p': 'No personal information is sold or transferred to third parties without your consent.',
  'privacy.s4.h': '4. Contact',
  'privacy.s4.p': 'For any questions regarding this Privacy Policy, please contact: contact@nirmanbanglastudio.com or 01310512471.',

  'terms.title': 'Terms &amp; Conditions',
  'terms.s1.h': '1. Use of Website',
  'terms.s1.p': 'By accessing this website, you agree to comply with these terms. All designs, written content, and presentations on this site are the intellectual property of Nirman Bangla Studio.',
  'terms.s2.h': '2. Services &amp; Agreements',
  'terms.s2.p': 'All final architectural design, structural engineering, and consultancy engagements are governed by written agreements and a defined Scope of Work.',
  'terms.s3.h': '3. Portfolio &amp; Journal Content',
  'terms.s3.p': 'Projects and articles displayed in the Portfolio and Journal sections are published to present our architectural and engineering perspective and capabilities.',

  'disclaimer.title': 'Disclaimer',
  'disclaimer.s1.h': '1. Nature of General Information',
  'disclaimer.s1.p': 'Architectural and engineering information provided on this website is for general guidance only. Actual construction and structural decisions must always be based on site inspection, soil testing, and approved engineering drawings.',
  'disclaimer.s2.h': '2. Visual Presentations',
  'disclaimer.s2.p': 'Projects and 3D visualizations displayed in the portfolio illustrate our design style and technical capabilities; every new commission is custom-designed to match the specific site conditions.',

  'cookies.title': 'Cookie Policy',
  'cookies.s1.h': '1. What Are Cookies?',
  'cookies.s1.p': 'Cookies are small text files that may be stored on your device when browsing websites.',
  'cookies.s2.h': '2. Use of Cookies on Our Website',
  'cookies.s2.p': 'Nirman Bangla Studio does not use advertising cookies. Only local browser storage is used to remember your preferred display language (Bangla or English).'
};
