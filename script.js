/* ============================================================
   IRON PULSE — Fitness Studio
   script.js
   ============================================================ */

'use strict';

/* ── Header scroll effect ────────────────────────────────────── */
(function initHeaderScroll() {
  const header = document.getElementById('header');
  if (!header) return;

  const onScroll = () => {
    if (window.scrollY > 20) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll(); // run once on load
})();


/* ── Mobile navigation toggle ───────────────────────────────── */
(function initMobileNav() {
  const toggle = document.getElementById('navToggle');
  const menu   = document.getElementById('navMenu');
  if (!toggle || !menu) return;

  toggle.addEventListener('click', () => {
    const isOpen = menu.classList.toggle('open');
    toggle.classList.toggle('active', isOpen);
    toggle.setAttribute('aria-expanded', String(isOpen));
    document.body.style.overflow = isOpen ? 'hidden' : '';
  });

  // Close menu when a link is clicked
  menu.querySelectorAll('.nav__link').forEach(link => {
    link.addEventListener('click', () => {
      menu.classList.remove('open');
      toggle.classList.remove('active');
      toggle.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    });
  });

  // Close on outside click
  document.addEventListener('click', (e) => {
    if (!header.contains(e.target) && menu.classList.contains('open')) {
      menu.classList.remove('open');
      toggle.classList.remove('active');
      toggle.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    }
  });
})();


/* ── Scroll reveal animation ────────────────────────────────── */
(function initScrollReveal() {
  // Elements to animate
  const selectors = [
    '.section__header',
    '.class-card',
    '.pricing-card',
    '.contact__info',
    '.contact__form',
    '.hero__badge',
    '.hero__title',
    '.hero__subtitle',
    '.hero__actions',
    '.hero__stats',
  ];

  const elements = document.querySelectorAll(selectors.join(','));

  elements.forEach((el, i) => {
    el.classList.add('reveal');

    // Add staggered delay for grid children
    if (el.classList.contains('class-card') || el.classList.contains('pricing-card')) {
      const index = parseInt(el.dataset.index, 10) || 0;
      if (index > 0 && index < 4) {
        el.classList.add(`reveal-delay-${index}`);
      }
    }
  });

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
  );

  elements.forEach(el => observer.observe(el));
})();


/* ── Smooth scroll for anchor links ─────────────────────────── */
(function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;

      const target = document.querySelector(targetId);
      if (!target) return;

      e.preventDefault();

      const headerHeight = parseInt(
        getComputedStyle(document.documentElement).getPropertyValue('--header-height'),
        10
      ) || 72;

      const top = target.getBoundingClientRect().top + window.scrollY - headerHeight;

      window.scrollTo({ top, behavior: 'smooth' });
    });
  });
})();


/* ── Active nav link highlighting ───────────────────────────── */
(function initActiveNavLink() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav__link:not(.nav__link--cta)');
  if (!sections.length || !navLinks.length) return;

  const onScroll = () => {
    const scrollPos = window.scrollY + 100;

    sections.forEach(section => {
      const top    = section.offsetTop;
      const bottom = top + section.offsetHeight;
      const id     = section.getAttribute('id');

      if (scrollPos >= top && scrollPos < bottom) {
        navLinks.forEach(link => {
          link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
        });
      }
    });
  };

  window.addEventListener('scroll', onScroll, { passive: true });
})();


/* ── Contact form validation & submission ───────────────────── */
(function initContactForm() {
  const form       = document.getElementById('contactForm');
  const submitBtn  = document.getElementById('submitBtn');
  const successMsg = document.getElementById('formSuccess');
  if (!form) return;

  const fields = {
    firstName: { el: document.getElementById('firstName'), errEl: document.getElementById('firstNameError'), validate: v => v.trim().length >= 2 ? '' : 'Please enter your first name.' },
    lastName:  { el: document.getElementById('lastName'),  errEl: document.getElementById('lastNameError'),  validate: v => v.trim().length >= 2 ? '' : 'Please enter your last name.' },
    email:     { el: document.getElementById('email'),     errEl: document.getElementById('emailError'),     validate: v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()) ? '' : 'Please enter a valid email address.' },
    classType: { el: document.getElementById('classType'), errEl: document.getElementById('classTypeError'), validate: v => v ? '' : 'Please select a class type.' },
  };

  // Live validation on blur
  Object.values(fields).forEach(({ el, errEl, validate }) => {
    if (!el) return;
    el.addEventListener('blur', () => {
      const msg = validate(el.value);
      errEl.textContent = msg;
      el.classList.toggle('error', !!msg);
    });
    el.addEventListener('input', () => {
      if (el.classList.contains('error')) {
        const msg = validate(el.value);
        errEl.textContent = msg;
        el.classList.toggle('error', !!msg);
      }
    });
  });

  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    // Validate all fields
    let valid = true;
    Object.values(fields).forEach(({ el, errEl, validate }) => {
      if (!el) return;
      const msg = validate(el.value);
      errEl.textContent = msg;
      el.classList.toggle('error', !!msg);
      if (msg) valid = false;
    });

    if (!valid) {
      // Focus first error
      const firstError = form.querySelector('.form__input.error');
      if (firstError) firstError.focus();
      return;
    }

    // Show loading state
    const btnText   = submitBtn.querySelector('.btn__text');
    const btnLoader = submitBtn.querySelector('.btn__loader');
    submitBtn.disabled = true;
    btnText.hidden   = true;
    btnLoader.hidden  = false;

    // Simulate async submission (replace with real API call if needed)
    await new Promise(resolve => setTimeout(resolve, 1200));

    // Show success
    form.style.display = 'none';
    successMsg.hidden  = false;

    // Reset state
    submitBtn.disabled = false;
    btnText.hidden     = false;
    btnLoader.hidden   = true;
  });
})();


/* ── Pricing card hover glow ────────────────────────────────── */
(function initPricingGlow() {
  const cards = document.querySelectorAll('.pricing-card');
  cards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width  * 100).toFixed(1);
      const y = ((e.clientY - rect.top)  / rect.height * 100).toFixed(1);
      card.style.setProperty('--mouse-x', `${x}%`);
      card.style.setProperty('--mouse-y', `${y}%`);
    });
  });
})();


/* ── Current year in footer (if present) ───────────────────── */
(function setCurrentYear() {
  const yearEls = document.querySelectorAll('.js-year');
  const year = new Date().getFullYear();
  yearEls.forEach(el => { el.textContent = year; });
})();
