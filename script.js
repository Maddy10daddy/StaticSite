/* ============================================================
   InterviewHire — Script
   GSAP + ScrollTrigger, Custom Cursor, Counters, Form
   ============================================================ */

gsap.registerPlugin(ScrollTrigger);

/* ----------------------------------------------------------
   Custom Cursor (desktop only)
   ---------------------------------------------------------- */
(function initCursor() {
  if (window.matchMedia('(pointer: coarse)').matches) return;

  const cursor = document.querySelector('.custom-cursor');
  if (!cursor) return;

  let mouseX = 0, mouseY = 0;
  let cursorX = 0, cursorY = 0;
  const lerp = 0.08;

  document.addEventListener('mousemove', e => {
    mouseX = e.clientX;
    mouseY = e.clientY;
  });

  function update() {
    cursorX += (mouseX - cursorX) * lerp;
    cursorY += (mouseY - cursorY) * lerp;
    cursor.style.transform = `translate(${cursorX - 5}px, ${cursorY - 5}px)`;
    requestAnimationFrame(update);
  }
  update();

  /* Hover expand on interactive elements */
  const hoverables = document.querySelectorAll('a, button, input, textarea, [data-hover]');
  hoverables.forEach(el => {
    el.addEventListener('mouseenter', () => cursor.classList.add('hover'));
    el.addEventListener('mouseleave', () => cursor.classList.remove('hover'));
  });
})();

/* ----------------------------------------------------------
   SECTION 1 — Hero entrance
   ---------------------------------------------------------- */
(function heroAnim() {
  const tl = gsap.timeline({ defaults: { ease: 'cubic-bezier(0.16, 1, 0.3, 1)' } });

  tl.to('.hero-headline .line', {
    y: 0,
    opacity: 1,
    duration: 0.7,
    stagger: 0.06,
    ease: 'power3.out'
  })
  .to('.hero-sub', { y: 0, opacity: 1, duration: 0.6, ease: 'power3.out' }, '-=0.3')
  .to('.cta-pill', { y: 0, opacity: 1, duration: 0.6, ease: 'power3.out' }, '-=0.3');
})();

/* ----------------------------------------------------------
   SECTION 2 — Problem (Sticky with swapping statements)
   ---------------------------------------------------------- */
(function problemAnim() {
  const isMobile = window.innerWidth < 768;
  if (isMobile) return; /* mobile shows all statements normally */

  const section = document.querySelector('.problem-section');
  const statements = document.querySelectorAll('.problem-statement');
  const divider = document.querySelector('.problem-divider');

  /* Make first statement active on load */
  if (statements[0]) statements[0].classList.add('active');

  const segmentSize = 1 / 3;

  ScrollTrigger.create({
    trigger: section,
    start: 'top top',
    end: 'bottom bottom',
    scrub: true,
    onUpdate: self => {
      const p = self.progress;
      const idx = Math.min(Math.floor(p / segmentSize), 2);

      statements.forEach((s, i) => {
        if (i === idx) {
          gsap.to(s, { opacity: 1, y: 0, duration: 0.4, ease: 'power2.out', overwrite: true });
          s.classList.add('active');
        } else {
          gsap.to(s, { opacity: 0, y: i < idx ? 20 : -20, duration: 0.4, ease: 'power2.out', overwrite: true });
          s.classList.remove('active');
        }
      });

      /* Divider draws after last statement */
      if (p > 0.85) {
        gsap.to(divider, { scaleX: 1, duration: 1.2, ease: 'power2.out' });
      }
    }
  });
})();

/* ----------------------------------------------------------
   SECTION 3 — Product reveal
   ---------------------------------------------------------- */
(function productAnim() {
  const img = document.querySelector('.product-image img');
  const text = document.querySelector('.product-text');

  if (img) {
    gsap.to(img, {
      scrollTrigger: {
        trigger: '.product-section',
        start: 'top 75%',
        toggleActions: 'play none none none'
      },
      scale: 1,
      opacity: 1,
      duration: 0.8,
      ease: 'power2.out'
    });
  }

  if (text) {
    gsap.from(text.children, {
      scrollTrigger: {
        trigger: '.product-section',
        start: 'top 70%',
        toggleActions: 'play none none none'
      },
      x: -60,
      opacity: 0,
      duration: 0.6,
      stagger: 0.1,
      delay: 0.1,
      ease: 'power3.out'
    });
  }
})();

/* ----------------------------------------------------------
   SECTION 4 — How it Works cards
   ---------------------------------------------------------- */
(function howAnim() {
  gsap.to('.how-card', {
    scrollTrigger: {
      trigger: '.how-section',
      start: 'top 75%',
      toggleActions: 'play none none none'
    },
    y: 0,
    opacity: 1,
    duration: 0.7,
    stagger: 0.12,
    ease: 'power3.out'
  });
})();

/* ----------------------------------------------------------
   SECTION 5 — Numbers (count up)
   ---------------------------------------------------------- */
(function numbersAnim() {
  const topLine = document.querySelector('.numbers-section .gradient-line-top');

  /* Top gradient line */
  if (topLine) {
    gsap.to(topLine, {
      scrollTrigger: {
        trigger: '.numbers-section',
        start: 'top 85%',
        toggleActions: 'play none none none'
      },
      scaleX: 1,
      duration: 1.2,
      ease: 'power2.out'
    });
  }

  /* Stat items fade in */
  gsap.to('.stat-item', {
    scrollTrigger: {
      trigger: '.numbers-section',
      start: 'top 70%',
      toggleActions: 'play none none none'
    },
    y: 0,
    opacity: 1,
    duration: 0.6,
    stagger: 0.15,
    ease: 'power3.out',
    onComplete: startCounters
  });

  let counted = false;
  function startCounters() {
    if (counted) return;
    counted = true;

    /* Counter 1: 12,400+ */
    animateCounter('stat-1', 0, 12400, 1800, v => v.toLocaleString() + '+');
    /* Counter 2: 94% */
    animateCounter('stat-2', 0, 94, 1800, v => v + '%');
    /* Counter 3: "Zero" — just fade in with delay */
    const zeroEl = document.getElementById('stat-3');
    if (zeroEl) {
      gsap.fromTo(zeroEl, { opacity: 0 }, { opacity: 1, duration: 0.8, delay: 0.4, ease: 'power2.out' });
    }
  }

  function animateCounter(id, start, end, duration, format) {
    const el = document.getElementById(id);
    if (!el) return;
    const obj = { val: start };
    gsap.to(obj, {
      val: end,
      duration: duration / 1000,
      ease: 'power2.out',
      onUpdate: () => {
        el.textContent = format(Math.round(obj.val));
      }
    });
  }
})();

/* ----------------------------------------------------------
   SECTION 6 — Philosophy (word-by-word reveal)
   ---------------------------------------------------------- */
(function philosophyAnim() {
  const words = document.querySelectorAll('.philosophy-quote .word');
  const attr = document.querySelector('.philosophy-attribution');

  if (words.length) {
    gsap.to(words, {
      scrollTrigger: {
        trigger: '.philosophy-section',
        start: 'top 65%',
        toggleActions: 'play none none none'
      },
      y: 0,
      opacity: 1,
      duration: 0.5,
      stagger: 0.03,
      ease: 'power3.out'
    });
  }

  if (attr) {
    gsap.to(attr, {
      scrollTrigger: {
        trigger: '.philosophy-section',
        start: 'top 55%',
        toggleActions: 'play none none none'
      },
      y: 0,
      opacity: 1,
      duration: 0.6,
      delay: 0.6,
      ease: 'power3.out'
    });
  }
})();

/* ----------------------------------------------------------
   SECTION 7 — Contact Form interactions
   ---------------------------------------------------------- */
(function contactForm() {
  const form = document.getElementById('contact-form');
  const btn = document.querySelector('.submit-btn');
  if (!form || !btn) return;

  form.addEventListener('submit', e => {
    e.preventDefault();
    btn.classList.add('sending');
    btn.querySelector('.btn-loader').textContent = 'Sending...';

    /* Simulate send */
    setTimeout(() => {
      btn.classList.remove('sending');
      btn.classList.add('done');
      btn.querySelector('.btn-text').textContent = '';
      btn.querySelector('.btn-loader').textContent = 'Done ✓';
      btn.querySelector('.btn-loader').style.opacity = 1;
    }, 1800);
  });

  /* Fade in contact section */
  gsap.from('.contact-grid > *', {
    scrollTrigger: {
      trigger: '.contact-section',
      start: 'top 75%',
      toggleActions: 'play none none none'
    },
    y: 40,
    opacity: 0,
    duration: 0.7,
    stagger: 0.15,
    ease: 'power3.out'
  });
})();
