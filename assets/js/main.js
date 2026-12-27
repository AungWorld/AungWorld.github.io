/* AungWorld · Portfolio — small, dependency-free interactions */
(() => {
  'use strict';

  const doc = document;
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ----------------------------------------------------------------------
     Footer year
     ---------------------------------------------------------------------- */
  const yearEl = doc.getElementById('year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  /* ----------------------------------------------------------------------
     Header state on scroll
     ---------------------------------------------------------------------- */
  const header = doc.getElementById('site-header');
  const onScroll = () => {
    if (header) header.classList.toggle('scrolled', window.scrollY > 10);
  };
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  /* ----------------------------------------------------------------------
     Mobile navigation
     ---------------------------------------------------------------------- */
  const navToggle = doc.querySelector('.nav-toggle');
  const nav = doc.getElementById('site-nav');

  const setMenu = (open) => {
    if (!navToggle || !nav) return;
    navToggle.setAttribute('aria-expanded', String(open));
    navToggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    nav.classList.toggle('open', open);
  };

  if (navToggle && nav) {
    navToggle.addEventListener('click', () => {
      setMenu(navToggle.getAttribute('aria-expanded') !== 'true');
    });
    nav.addEventListener('click', (event) => {
      if (event.target.closest('a')) setMenu(false);
    });
    doc.addEventListener('click', (event) => {
      if (!nav.classList.contains('open')) return;
      if (nav.contains(event.target) || navToggle.contains(event.target)) return;
      setMenu(false);
    });
    doc.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && nav.classList.contains('open')) {
        setMenu(false);
        navToggle.focus();
      }
    });
    window.addEventListener('resize', () => {
      if (window.innerWidth > 900) setMenu(false);
    });
  }

  /* ----------------------------------------------------------------------
     Reveal on scroll
     ---------------------------------------------------------------------- */
  const revealItems = Array.from(doc.querySelectorAll('.reveal'));
  if (!('IntersectionObserver' in window) || reduceMotion) {
    revealItems.forEach((el) => el.classList.add('in'));
  } else {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('in');
        observer.unobserve(entry.target);
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    revealItems.forEach((el) => revealObserver.observe(el));
  }

  /* ----------------------------------------------------------------------
     Active nav link
     ---------------------------------------------------------------------- */
  const navLinks = Array.from(doc.querySelectorAll('.site-nav > a[href^="#"]'));
  const sections = navLinks
    .map((link) => doc.querySelector(link.getAttribute('href')))
    .filter(Boolean);

  if ('IntersectionObserver' in window && sections.length) {
    const setActive = (id) => {
      navLinks.forEach((link) => {
        const active = link.getAttribute('href') === '#' + id;
        link.classList.toggle('active', active);
        if (active) link.setAttribute('aria-current', 'true');
        else link.removeAttribute('aria-current');
      });
    };
    const sectionObserver = new IntersectionObserver((entries) => {
      const visible = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
      if (visible.length) setActive(visible[0].target.id);
      else if (window.scrollY < 220) setActive('');
    }, { rootMargin: '-38% 0px -52% 0px', threshold: [0, 0.15, 0.4] });
    sections.forEach((section) => sectionObserver.observe(section));
  }

  /* ----------------------------------------------------------------------
     Pointer spotlight on feature cards
     ---------------------------------------------------------------------- */
  if (window.matchMedia('(hover: hover) and (pointer: fine)').matches && !reduceMotion) {
    doc.querySelectorAll('.spot').forEach((card) => {
      card.addEventListener('pointermove', (event) => {
        const rect = card.getBoundingClientRect();
        card.style.setProperty('--mx', `${(event.clientX - rect.left).toFixed(1)}px`);
        card.style.setProperty('--my', `${(event.clientY - rect.top).toFixed(1)}px`);
      });
    });
  }

  /* ----------------------------------------------------------------------
     Screenshot lightbox
     ---------------------------------------------------------------------- */
  const shots = Array.from(doc.querySelectorAll('.shot'));
  const lightbox = doc.getElementById('lightbox');

  if (shots.length && lightbox) {
    const lbImg = doc.getElementById('lightbox-img');
    const lbTag = doc.getElementById('lightbox-tag');
    const lbTitle = doc.getElementById('lightbox-title');
    const lbCaption = doc.getElementById('lightbox-caption');
    const btnClose = lightbox.querySelector('[data-lightbox-close].lightbox-close');
    const btnPrev = lightbox.querySelector('[data-lightbox-prev]');
    const btnNext = lightbox.querySelector('[data-lightbox-next]');
    const dialog = lightbox.querySelector('.lightbox-dialog');
    let current = 0;
    let lastFocus = null;

    const render = (index) => {
      current = (index + shots.length) % shots.length;
      const shot = shots[current];
      const img = shot.querySelector('img');
      const full = shot.dataset.full || img?.getAttribute('src') || '';
      const title = shot.dataset.title || '';
      lbImg.src = full;
      lbImg.alt = title ? `${title} — EvenVolume screenshot` : 'EvenVolume screenshot';
      lbTag.className = 'tag ' + (shot.dataset.tag || 'tag-blue');
      lbTag.textContent = shot.dataset.tagLabel || '';
      lbTitle.textContent = title;
      lbCaption.textContent = shot.dataset.caption || '';
    };

    const openLightbox = (index) => {
      lastFocus = doc.activeElement;
      render(index);
      lightbox.hidden = false;
      doc.body.style.overflow = 'hidden';
      btnClose.focus({ preventScroll: true });
    };

    const closeLightbox = () => {
      lightbox.hidden = true;
      doc.body.style.overflow = '';
      lbImg.removeAttribute('src');
      if (lastFocus && typeof lastFocus.focus === 'function') {
        lastFocus.focus({ preventScroll: true });
      }
    };

    shots.forEach((shot, index) => {
      shot.addEventListener('click', () => openLightbox(index));
    });

    lightbox.querySelectorAll('[data-lightbox-close]').forEach((el) => {
      el.addEventListener('click', closeLightbox);
    });
    btnPrev.addEventListener('click', () => render(current - 1));
    btnNext.addEventListener('click', () => render(current + 1));

    doc.addEventListener('keydown', (event) => {
      if (lightbox.hidden) return;
      if (event.key === 'Escape') {
        event.preventDefault();
        closeLightbox();
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault();
        render(current - 1);
      } else if (event.key === 'ArrowRight') {
        event.preventDefault();
        render(current + 1);
      } else if (event.key === 'Tab') {
        // Keep focus inside the dialog while it is open.
        const focusables = Array.from(
          dialog.querySelectorAll('button, [href], [tabindex]:not([tabindex="-1"])')
        ).filter((el) => !el.disabled && el.offsetParent !== null);
        if (!focusables.length) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (event.shiftKey && doc.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && doc.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    });

    // Basic swipe support on touch screens.
    let touchStartX = null;
    dialog.addEventListener('touchstart', (event) => {
      touchStartX = event.changedTouches[0].clientX;
    }, { passive: true });
    dialog.addEventListener('touchend', (event) => {
      if (touchStartX === null) return;
      const dx = event.changedTouches[0].clientX - touchStartX;
      touchStartX = null;
      if (Math.abs(dx) < 48) return;
      render(dx < 0 ? current + 1 : current - 1);
    }, { passive: true });
  }
})();
