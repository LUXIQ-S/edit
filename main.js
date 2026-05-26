/* ═══════════════════════════════════════════════════════════
   LUXOR — main.js
   Animații, interacțiuni și micro-effects
   
   Secțiuni:
   1. Cursor custom
   2. Navigație la scroll
   3. Reveal la scroll (Intersection Observer)
   4. Smooth scroll pentru linkuri interne
   5. Parallax subtil pe hero
═══════════════════════════════════════════════════════════ */


/* ─────────────────────────────────────────────
   1. CURSOR CUSTOM
   Urmărește mouse-ul cu o sferă mică;
   se mărește pe hover peste elemente interactive
───────────────────────────────────────────── */
(function initCursor() {
  // Creează elementul cursor
  const cursor = document.createElement('div');
  cursor.classList.add('cursor');
  document.body.appendChild(cursor);

  let mouseX = 0, mouseY = 0;
  let cursorX = 0, cursorY = 0;

  // Actualizează poziția mouse
  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
  });

  // Animație smooth cursor (lerp)
  function animateCursor() {
    const speed = 0.18; // 0=lent, 1=instant — modifică după gust
    cursorX += (mouseX - cursorX) * speed;
    cursorY += (mouseY - cursorY) * speed;
    cursor.style.left = cursorX + 'px';
    cursor.style.top  = cursorY + 'px';
    requestAnimationFrame(animateCursor);
  }
  animateCursor();

  // Expandare la hover pe elemente interactive
  const hoverTargets = 'a, button, .service-card, .portfolio__item, .contact__btn, .nav__cta';
  document.querySelectorAll(hoverTargets).forEach(el => {
    el.addEventListener('mouseenter', () => cursor.classList.add('cursor--expanded'));
    el.addEventListener('mouseleave', () => cursor.classList.remove('cursor--expanded'));
  });

  // Ascunde cursor la ieșire din fereastră
  document.addEventListener('mouseleave', () => { cursor.style.opacity = '0'; });
  document.addEventListener('mouseenter', () => { cursor.style.opacity = '1'; });
})();


/* ─────────────────────────────────────────────
   2. NAVIGAȚIE LA SCROLL
   Adaugă clasă .nav--scrolled când utilizatorul
   scrollează mai mult de 60px
───────────────────────────────────────────── */
(function initNav() {
  const nav = document.getElementById('nav');
  if (!nav) return;

  const SCROLL_THRESHOLD = 60; // pixeli — modifică după gust

  function updateNav() {
    if (window.scrollY > SCROLL_THRESHOLD) {
      nav.classList.add('nav--scrolled');
    } else {
      nav.classList.remove('nav--scrolled');
    }
  }

  window.addEventListener('scroll', updateNav, { passive: true });
  updateNav(); // rulează și la load
})();


/* ─────────────────────────────────────────────
   3. REVEAL LA SCROLL
   Folosește IntersectionObserver pentru a adăuga
   .is-visible elementelor cu clasa .reveal
   când intră în viewport
───────────────────────────────────────────── */
(function initReveal() {
  const elements = document.querySelectorAll('.reveal');
  if (!elements.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          // Oprește observarea după ce elementul a apărut
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.12,  // 12% din element trebuie să fie vizibil — modifică după gust
      rootMargin: '0px 0px -40px 0px'
    }
  );

  elements.forEach(el => observer.observe(el));
})();


/* ─────────────────────────────────────────────
   4. SMOOTH SCROLL PENTRU LINKURI INTERNE
   Previne jump-ul instant pentru #ancore
───────────────────────────────────────────── */
(function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;

      const target = document.querySelector(targetId);
      if (!target) return;

      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });
})();


/* ─────────────────────────────────────────────
   5. PARALLAX SUBTIL PE HERO
   Blobs-urile se mișcă ușor cu mouse-ul
   pentru efect de adâncime
───────────────────────────────────────────── */
(function initParallax() {
  const blobs = document.querySelectorAll('.hero__blob');
  if (!blobs.length) return;

  // Factori de deplasare pentru fiecare blob
  const factors = [0.02, -0.015, 0.025];

  document.addEventListener('mousemove', (e) => {
    const cx = window.innerWidth  / 2;
    const cy = window.innerHeight / 2;
    const dx = e.clientX - cx;
    const dy = e.clientY - cy;

    blobs.forEach((blob, i) => {
      const f = factors[i] || 0.02;
      blob.style.transform = `translate(${dx * f}px, ${dy * f}px)`;
    });
  });
})();



