/**
 * ============================================================
 * SIDDHANATH PROPERTIES — main.js
 * Navbar · Mobile menu · Scroll reveal · FAQ · FAB · Form
 * ============================================================
 */

'use strict';

/* ── Helpers ─────────────────────────────────────────────── */
const $ = (sel, ctx = document) => ctx.querySelector(sel);
const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ── Footer year ────────────────────────────────────────── */
const yearEl = $('#footer-year');
if (yearEl) yearEl.textContent = new Date().getFullYear();

/* ============================================================
   NAVBAR — scroll state + hide/show on scroll direction
   ============================================================ */
const navbar   = $('#navbar');
const hamburger = $('#hamburger');
const mobileMenu = $('#mobile-menu');

let lastScrollY = 0;
let ticking = false;

function updateNavbar() {
  const y = window.scrollY;
  const scrolled = y > 60;
  const goingDown = y > lastScrollY;

  navbar.classList.toggle('scrolled', scrolled);
  // Hide on scroll down (only after 200px), show on scroll up
  navbar.classList.toggle('hidden', goingDown && y > 200);

  lastScrollY = y;
  ticking = false;
}

window.addEventListener('scroll', () => {
  if (!ticking) {
    requestAnimationFrame(updateNavbar);
    ticking = true;
  }
}, { passive: true });

// Initial state
updateNavbar();

/* ============================================================
   MOBILE MENU — open / close
   ============================================================ */
let menuOpen = false;

function openMenu() {
  menuOpen = true;
  mobileMenu.classList.add('open');
  hamburger.setAttribute('aria-expanded', 'true');
  hamburger.setAttribute('aria-label', 'Close menu');
  document.body.style.overflow = 'hidden';
  // Focus first link
  const firstLink = $('.mobile-menu__link', mobileMenu);
  if (firstLink) firstLink.focus();
}

function closeMenu() {
  menuOpen = false;
  mobileMenu.classList.remove('open');
  hamburger.setAttribute('aria-expanded', 'false');
  hamburger.setAttribute('aria-label', 'Open menu');
  document.body.style.overflow = '';
  hamburger.focus();
}

if (hamburger) {
  hamburger.addEventListener('click', () => {
    menuOpen ? closeMenu() : openMenu();
  });
}

// Close on link click
$$('.mobile-menu__link').forEach(link => {
  link.addEventListener('click', () => {
    closeMenu();
  });
});

// Close on Escape
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && menuOpen) closeMenu();
});

// Trap focus in mobile menu
mobileMenu && mobileMenu.addEventListener('keydown', e => {
  if (!menuOpen) return;
  const focusable = $$('a, button', mobileMenu).filter(el => !el.disabled);
  const first = focusable[0];
  const last  = focusable[focusable.length - 1];
  if (e.key === 'Tab') {
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault(); last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault(); first.focus();
    }
  }
});

/* ============================================================
   ACTIVE NAV LINK — highlight based on current section
   ============================================================ */
const sections = $$('section[id], div[id]').filter(s => {
  return ['home','projects','about','services','contact'].includes(s.id);
});

const navLinks = $$('.navbar__link');

const sectionObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navLinks.forEach(link => {
        const target = link.getAttribute('href')?.replace('#', '');
        link.classList.toggle('active', target === entry.target.id);
      });
    }
  });
}, { rootMargin: '-40% 0px -55% 0px' });

sections.forEach(s => sectionObserver.observe(s));

/* ============================================================
   SCROLL REVEAL — IntersectionObserver, triggered once
   ============================================================ */
if (!prefersReducedMotion) {
  const reveals = $$('.reveal');
  const revealObserver = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        obs.unobserve(entry.target);
      }
    });
  }, { rootMargin: '0px 0px -64px 0px', threshold: 0.08 });

  reveals.forEach(el => revealObserver.observe(el));
} else {
  $$('.reveal').forEach(el => el.classList.add('visible'));
}

/* ============================================================
   FLOATING WHATSAPP BUTTON — fade in after scroll
   ============================================================ */
const fabWa = $('#fab-whatsapp');

if (fabWa) {
  const fabObserver = new IntersectionObserver(entries => {
    // Show FAB when hero is no longer visible
    fabWa.classList.toggle('visible', !entries[0].isIntersecting);
  }, { threshold: 0.1 });

  const heroSec = $('#home');
  if (heroSec) fabObserver.observe(heroSec);
}

/* ============================================================
   FAQ ACCORDION
   ============================================================ */
$$('.faq-item').forEach(item => {
  const trigger = $('.faq-item__trigger', item);
  const body    = $('.faq-item__body', item);

  if (!trigger || !body) return;

  trigger.addEventListener('click', () => {
    const isOpen = item.hasAttribute('open');

    // Close all others
    $$('.faq-item[open]').forEach(other => {
      if (other !== item) {
        other.removeAttribute('open');
        const otherTrigger = $('.faq-item__trigger', other);
        if (otherTrigger) otherTrigger.setAttribute('aria-expanded', 'false');
      }
    });

    if (isOpen) {
      item.removeAttribute('open');
      trigger.setAttribute('aria-expanded', 'false');
    } else {
      item.setAttribute('open', '');
      trigger.setAttribute('aria-expanded', 'true');
    }
  });
});

/* ============================================================
   CONTACT FORM — build WhatsApp message and open
   ============================================================ */
const contactForm = $('#contact-form');

if (contactForm) {
  contactForm.addEventListener('submit', e => {
    e.preventDefault();

    const name     = $('#f-name').value.trim();
    const phone    = $('#f-phone').value.trim();
    const interest = $('#f-interest').value;
    const message  = $('#f-message').value.trim();

    // Simple validation
    if (!name) { $('#f-name').focus(); return; }
    if (!phone) { $('#f-phone').focus(); return; }

    const interestLabel = {
      'next-project':   'Upcoming Project',
      'bond-writing':   'Bond Writing / Documents',
      'land-advisory':  'Land Advisory',
      'other':          'Other',
    }[interest] || 'General Enquiry';

    let text = `Hello, I would like to enquire about Siddhanath Properties.\n\nName: ${name}\nPhone: ${phone}\nInterest: ${interestLabel}`;
    if (message) text += `\nMessage: ${message}`;

    const waNumber = '919921029149';
    const waUrl = `https://wa.me/${waNumber}?text=${encodeURIComponent(text)}`;

    window.open(waUrl, '_blank', 'noopener,noreferrer');
  });
}

/* ============================================================
   SMOOTH SCROLL — anchor links with navbar offset
   ============================================================ */
$$('a[href^="#"]').forEach(link => {
  link.addEventListener('click', e => {
    const target = $(link.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    const navH = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--nav-h')) || 76;
    const top = target.getBoundingClientRect().top + window.scrollY - navH - 8;
    window.scrollTo({ top, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
  });
});
