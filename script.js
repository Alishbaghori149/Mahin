/* ===================================================
   Maheen Shaikh Portfolio — script.js
   Handles: theme, nav, typing, scroll reveal,
            skill filters, project filters, form, back-to-top
   =================================================== */

// ─── THEME TOGGLE ───────────────────────────────────
(function initTheme() {
  const root = document.documentElement;
  const btn  = document.getElementById('themeToggle');
  const icon = btn?.querySelector('.theme-icon');

  // Respect system preference on first visit
  const stored = localStorage.getItem('portfolio-theme');
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  const active = stored || (prefersDark ? 'dark' : 'light');
  root.setAttribute('data-theme', active);
  if (icon) icon.textContent = active === 'dark' ? '☽' : '☀';

  btn?.addEventListener('click', () => {
    const current = root.getAttribute('data-theme');
    const next = current === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', next);
    localStorage.setItem('portfolio-theme', next);
    if (icon) icon.textContent = next === 'dark' ? '☽' : '☀';
  });
})();


// ─── STICKY NAV ─────────────────────────────────────
(function initNav() {
  const nav = document.getElementById('navbar');
  const threshold = 20;

  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > threshold);
  }, { passive: true });
})();


// ─── HAMBURGER / MOBILE MENU ─────────────────────────
(function initMobileMenu() {
  const ham  = document.getElementById('hamburger');
  const menu = document.getElementById('mobileMenu');

  if (!ham || !menu) return;

  ham.addEventListener('click', () => {
    const open = !menu.classList.contains('open');
    menu.classList.toggle('open', open);
    ham.classList.toggle('open', open);
    ham.setAttribute('aria-expanded', String(open));
    menu.setAttribute('aria-hidden', String(!open));
  });

  // Close on link click
  menu.querySelectorAll('.mobile-link').forEach(link => {
    link.addEventListener('click', () => {
      menu.classList.remove('open');
      ham.classList.remove('open');
      ham.setAttribute('aria-expanded', 'false');
      menu.setAttribute('aria-hidden', 'true');
    });
  });
})();


// ─── TYPING ANIMATION ───────────────────────────────
(function initTyping() {
  const el = document.getElementById('typingText');
  if (!el) return;

  const phrases = [
    'Web Developer',
    'Cybersecurity Enthusiast',
    'Creative Designer',
    'CS Student',
    'Problem Solver',
  ];

  let phraseIdx = 0;
  let charIdx   = 0;
  let deleting  = false;
  let paused    = false;

  function tick() {
    if (paused) return;
    const phrase = phrases[phraseIdx];

    if (!deleting) {
      el.textContent = phrase.slice(0, ++charIdx);
      if (charIdx === phrase.length) {
        deleting = true;
        paused = true;
        setTimeout(() => { paused = false; tick(); }, 1800);
        return;
      }
      setTimeout(tick, 80);
    } else {
      el.textContent = phrase.slice(0, --charIdx);
      if (charIdx === 0) {
        deleting = false;
        phraseIdx = (phraseIdx + 1) % phrases.length;
      }
      setTimeout(tick, deleting ? 40 : 120);
    }
  }

  tick();
})();


// ─── SCROLL REVEAL ──────────────────────────────────
(function initScrollReveal() {
  const items = document.querySelectorAll('.reveal');
  if (!items.length) return;

  const observer = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
  );

  items.forEach(item => observer.observe(item));
})();


// ─── SKILL FILTERING ────────────────────────────────
(function initSkillFilter() {
  const btns  = document.querySelectorAll('[data-filter]');
  const cards = document.querySelectorAll('.skill-card');
  if (!btns.length) return;

  btns.forEach(btn => {
    btn.addEventListener('click', () => {
      btns.forEach(b => { b.classList.remove('active'); b.setAttribute('aria-selected', 'false'); });
      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');

      const filter = btn.dataset.filter;
      cards.forEach(card => {
        const show = filter === 'all' || card.dataset.category === filter;
        card.classList.toggle('hidden', !show);
      });
    });
  });
})();


// ─── PROJECT FILTERING ───────────────────────────────
(function initProjectFilter() {
  const btns  = document.querySelectorAll('[data-pfilter]');
  const cards = document.querySelectorAll('.project-card');
  if (!btns.length) return;

  btns.forEach(btn => {
    btn.addEventListener('click', () => {
      btns.forEach(b => { b.classList.remove('active'); b.setAttribute('aria-selected', 'false'); });
      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');

      const filter = btn.dataset.pfilter;
      cards.forEach(card => {
        const show = filter === 'all' || card.dataset.ptag === filter;
        card.classList.toggle('hidden', !show);
        // Re-trigger reveal if it was hidden
        if (show && !card.classList.contains('is-visible')) {
          card.classList.add('is-visible');
        }
      });
    });
  });
})();


// ─── CONTACT FORM ────────────────────────────────────
(function initContactForm() {
  const form    = document.getElementById('contactForm');
  const submitBtn = document.getElementById('submitBtn');
  const success = document.getElementById('formSuccess');
  if (!form) return;

  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    const name    = form.name.value.trim();
    const email   = form.email.value.trim();
    const message = form.message.value.trim();

    if (!name || !email || !message) {
      alert('Please fill in all required fields.');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      alert('Please enter a valid email address.');
      return;
    }

    // Simulate send (replace with actual API / EmailJS / Formspree)
    submitBtn.classList.add('loading');
    submitBtn.disabled = true;

    await new Promise(r => setTimeout(r, 1500));

    submitBtn.classList.remove('loading');
    submitBtn.disabled = false;
    success.removeAttribute('hidden');
    form.reset();

    setTimeout(() => success.setAttribute('hidden', ''), 5000);
  });
})();


// ─── BACK TO TOP ─────────────────────────────────────
(function initBackToTop() {
  const btn = document.getElementById('backToTop');
  if (!btn) return;

  window.addEventListener('scroll', () => {
    btn.classList.toggle('visible', window.scrollY > 500);
  }, { passive: true });

  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
})();


// ─── ACTIVE NAV LINK HIGHLIGHTING ────────────────────
(function initActiveNav() {
  const sections = document.querySelectorAll('section[id]');
  const links    = document.querySelectorAll('.nav__links a');

  if (!sections.length || !links.length) return;

  const observer = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const id = entry.target.id;
          links.forEach(link => {
            link.style.color = link.getAttribute('href') === `#${id}`
              ? 'var(--text-primary)'
              : '';
          });
        }
      });
    },
    { threshold: 0.5 }
  );

  sections.forEach(s => observer.observe(s));
})();
