/* =====================================================================
   SILKY KINETIC BENTO MOTION & INTERACTION CONTROLLER
   100% native OS scrolling (zero Lenis / zero scroll-jacking!)
   ===================================================================== */

(() => {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  // 1. Sticky Floating Glass Navbar & GPU scaleX Scroll Progress Bar
  const navbar = document.getElementById('navbar');
  const progressBar = document.getElementById('scrollProgressBar');
  let scrollTicking = false;

  function updateScrollUI() {
    scrollTicking = false;
    const y = window.scrollY;
    navbar?.classList.toggle('scrolled', y > 24);
    if (progressBar) {
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const ratio = Math.min(1, Math.max(0, y / max));
      progressBar.style.transform = `scaleX(${ratio.toFixed(4)})`;
    }
  }
  window.addEventListener('scroll', () => {
    if (!scrollTicking) {
      scrollTicking = true;
      requestAnimationFrame(updateScrollUI);
    }
  }, { passive: true });
  updateScrollUI();

  // Active nav highlighting
  const navLinks = document.querySelectorAll('.nav-link[data-nav]');
  const navIO = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (en.isIntersecting) {
        navLinks.forEach((l) => l.classList.toggle('active', l.getAttribute('data-nav') === en.target.id));
      }
    });
  }, { threshold: 0.22, rootMargin: '-22% 0px -36% 0px' });
  ['experience', 'projects', 'systems', 'skills', 'education', 'contact'].forEach((id) => {
    const el = document.getElementById(id);
    if (el) navIO.observe(el);
  });

  // 2. Smooth In-Page Anchors (native scroll)
  document.querySelectorAll('a[href^="#"]').forEach((a) => {
    a.addEventListener('click', (e) => {
      const id = a.getAttribute('href');
      if (!id || id === '#') return;
      const target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      closeDrawer();
      const top = target.getBoundingClientRect().top + window.scrollY - 68;
      window.scrollTo({ top: Math.max(0, top), behavior: reduceMotion ? 'auto' : 'smooth' });
    });
  });

  // 3. Mobile Drawer
  const menuToggle = document.getElementById('menuToggle');
  const drawer = document.getElementById('mobileDrawer');
  function openDrawer() {
    drawer?.classList.add('is-open'); drawer?.setAttribute('aria-hidden', 'false');
    menuToggle?.classList.add('is-active'); menuToggle?.setAttribute('aria-expanded', 'true');
    document.body.classList.add('drawer-open');
  }
  function closeDrawer() {
    drawer?.classList.remove('is-open'); drawer?.setAttribute('aria-hidden', 'true');
    menuToggle?.classList.remove('is-active'); menuToggle?.setAttribute('aria-expanded', 'false');
    document.body.classList.remove('drawer-open');
  }
  menuToggle?.addEventListener('click', () => drawer?.classList.contains('is-open') ? closeDrawer() : openDrawer());
  document.getElementById('drawerClose')?.addEventListener('click', closeDrawer);
  document.getElementById('drawerBackdrop')?.addEventListener('click', closeDrawer);

  // 4. Dramatic GSAP + ScrollTrigger Motion Choreography
  if (typeof window.gsap !== 'undefined' && typeof window.ScrollTrigger !== 'undefined' && !reduceMotion) {
    gsap.registerPlugin(ScrollTrigger);

    // Hero masked headline rise
    gsap.from('.hero-title .line-inner', {
      yPercent: 115,
      duration: 0.95,
      stagger: 0.1,
      ease: 'power4.out',
      clearProps: 'transform'
    });
    gsap.from('.hero-anim', {
      y: 22,
      opacity: 0,
      duration: 0.72,
      stagger: 0.06,
      ease: 'power3.out',
      delay: 0.1,
      clearProps: 'transform,opacity'
    });
    gsap.from('.hero-metric', {
      y: 32,
      scale: 0.95,
      opacity: 0,
      duration: 0.72,
      stagger: 0.065,
      ease: 'power3.out',
      delay: 0.24,
      clearProps: 'transform,opacity'
    });

    // Animated blue section rules & masked section headings
    document.querySelectorAll('.section-rule').forEach((rule) => {
      gsap.from(rule, {
        scaleX: 0,
        duration: 0.8,
        ease: 'power3.out',
        clearProps: 'transform',
        scrollTrigger: { trigger: rule, start: 'top 90%', once: true }
      });
    });

    document.querySelectorAll('.section-title .line-inner, .contact-title .line-inner').forEach((line) => {
      gsap.from(line, {
        yPercent: 105,
        duration: 0.85,
        ease: 'power4.out',
        clearProps: 'transform',
        scrollTrigger: { trigger: line.closest('h2'), start: 'top 90%', once: true }
      });
    });

    // Bento Grid Cascades
    [
      ['.exp-bento', '.bento-tile'],
      ['.projects-bento', '.project-bento-card'],
      ['.systems-grid', '.system-card'],
      ['.skills-bento-top', '.bento-tile'],
      ['.comp-grid', '.comp-card'],
      ['.edu-grid', '.edu-card']
    ].forEach(([wrapSel, itemSel]) => {
      const wrap = document.querySelector(wrapSel);
      if (!wrap) return;
      const items = Array.from(wrap.children).filter((el) => el.matches(itemSel) || el.querySelector(itemSel));
      gsap.from(wrap.querySelectorAll(itemSel), {
        y: 44,
        scale: 0.96,
        opacity: 0,
        duration: 0.78,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: { trigger: wrap, start: 'top 86%', once: true }
      });
      void items;
    });

    // AR Showcase, Stack panel, Coursework, Contact finale reveals
    ['.ar-showcase-tile', '.stack-panel', '.coursework', '.contact-bento'].forEach((sel) => {
      const el = document.querySelector(sel);
      if (!el) return;
      gsap.from(el, {
        y: 36,
        scale: 0.97,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: { trigger: el, start: 'top 88%', once: true }
      });
    });

    // Clip-path image unveils + scrubbed desktop parallax
    document.querySelectorAll('.pb-media, .sys-media').forEach((media) => {
      gsap.fromTo(media,
        { clipPath: 'inset(10% 0% 10% 0% round 16px)' },
        {
          clipPath: 'inset(0% 0% 0% 0% round 0px)',
          duration: 0.92,
          ease: 'power3.out',
          clearProps: 'clipPath',
          scrollTrigger: { trigger: media, start: 'top 88%', once: true }
        }
      );
    });

    if (window.innerWidth >= 1024) {
      document.querySelectorAll('.project-bento-card:not(.wide-logo-card) .pb-media img').forEach((img) => {
        gsap.fromTo(img, { yPercent: -5, scale: 1.09 }, {
          yPercent: 5,
          scale: 1.09,
          ease: 'none',
          scrollTrigger: {
            trigger: img.closest('.project-bento-card'),
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.75
          }
        });
      });
    }
  }

  // 5. Desktop Interactive 3D Glass Micro-Tilt & Specular Glare Tracking
  if (isFinePointer && !reduceMotion) {
    const tiltTiles = document.querySelectorAll('.bento-tile:not(.ar-showcase-tile):not(.stack-panel):not(.contact-bento)');
    tiltTiles.forEach((tile) => {
      tile.addEventListener('pointermove', (e) => {
        const r = tile.getBoundingClientRect();
        const px = e.clientX - r.left;
        const py = e.clientY - r.top;
        tile.style.setProperty('--mx', `${px.toFixed(0)}px`);
        tile.style.setProperty('--my', `${py.toFixed(0)}px`);
        const nx = (px / r.width - 0.5) * 2;
        const ny = (py / r.height - 0.5) * 2;
        const rx = (-ny * 2.2).toFixed(2);
        const ry = (nx * 2.2).toFixed(2);
        tile.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg) translateZ(0)`;
      }, { passive: true });
      tile.addEventListener('pointerleave', () => {
        tile.style.transition = 'transform 0.45s cubic-bezier(0.22, 1, 0.36, 1), border-color 0.28s ease, box-shadow 0.28s ease';
        tile.style.transform = '';
        setTimeout(() => { tile.style.transition = ''; }, 460);
      });
    });

    // Specular glare on large panel tiles (no tilt)
    document.querySelectorAll('.ar-showcase-tile, .stack-panel, .contact-bento').forEach((tile) => {
      tile.addEventListener('pointermove', (e) => {
        const r = tile.getBoundingClientRect();
        tile.style.setProperty('--mx', `${(e.clientX - r.left).toFixed(0)}px`);
        tile.style.setProperty('--my', `${(e.clientY - r.top).toFixed(0)}px`);
      }, { passive: true });
    });

    // Magnetic Primary Buttons
    document.querySelectorAll('.magnetic').forEach((btn) => {
      btn.addEventListener('pointermove', (e) => {
        const r = btn.getBoundingClientRect();
        const dx = ((e.clientX - (r.left + r.width / 2)) / (r.width / 2)) * 6;
        const dy = ((e.clientY - (r.top + r.height / 2)) / (r.height / 2)) * 5;
        btn.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
      });
      btn.addEventListener('pointerleave', () => {
        btn.style.transform = '';
      });
    });
  }

  // 6. Animated Telemetry Counters (MagmaBoss profiler metrics)
  const counters = document.querySelectorAll('.counter-val');
  if (counters.length) {
    const cIO = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (!en.isIntersecting) return;
        const el = en.target;
        const target = parseFloat(el.getAttribute('data-target') || '0');
        const dec = parseInt(el.getAttribute('data-decimals') || '0', 10);
        if (reduceMotion) {
          el.textContent = target.toFixed(dec);
        } else {
          const start = performance.now();
          const dur = 950;
          const step = (now) => {
            const p = Math.min(1, (now - start) / dur);
            const eased = 1 - Math.pow(1 - p, 3);
            el.textContent = (target * eased).toFixed(dec);
            if (p < 1) requestAnimationFrame(step);
            else el.textContent = target.toFixed(dec);
          };
          requestAnimationFrame(step);
        }
        cIO.unobserve(el);
      });
    }, { threshold: 0.4 });
    counters.forEach((el) => cIO.observe(el));
  }

  // 7. SciLenceAR Phone 2 Dual UI Toggle & Mobile Snap Dots
  const dualFrame = document.getElementById('dualUiFrame');
  document.querySelectorAll('.mini-btn[data-ui-target]').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const showCh = btn.getAttribute('data-ui-target') === 'chapters';
      document.querySelectorAll('.mini-btn').forEach((b) => b.classList.toggle('active', b === btn));
      dualFrame?.classList.toggle('show-alt', showCh);
      dualFrame?.setAttribute('data-lightbox-src', showCh ? './images/scilencear-ui-biology.jpg' : './images/scilencear-ui-subjects.jpg');
    });
  });

  const arDeck = document.getElementById('arDeck');
  const arDots = document.querySelectorAll('#arDeckDots .dot');
  arDeck?.addEventListener('scroll', () => {
    const item = arDeck.querySelector('.ar-item');
    if (!item) return;
    const idx = Math.max(0, Math.min(arDots.length - 1, Math.round(arDeck.scrollLeft / (item.offsetWidth + 16))));
    arDots.forEach((d, i) => d.classList.toggle('active', i === idx));
  }, { passive: true });

  // 8. Day/Night Cycle 24H Scrubber
  const skySlider = document.getElementById('skySlider');
  function updateSky(hour) {
    const h = ((hour % 24) + 24) % 24;
    const hh = String(Math.floor(h)).padStart(2, '0');
    const mm = String(Math.floor((h - Math.floor(h)) * 60)).padStart(2, '0');
    const clk = document.getElementById('skyClock');
    if (clk) clk.textContent = `${hh}:${mm}`;

    const elev = Math.round(Math.sin(((h - 6) / 12) * Math.PI) * 90);
    const elevEl = document.getElementById('sunElev');
    if (elevEl) elevEl.textContent = `Elev ${elev}°`;

    const sunI = document.getElementById('sunInt');
    if (sunI) sunI.textContent = (Math.max(0, Math.sin(((h - 6) / 12) * Math.PI)) * 1.2).toFixed(2);
    const moonI = document.getElementById('moonInt');
    if (moonI) moonI.textContent = (Math.max(0, -Math.sin(((h - 6) / 12) * Math.PI)) * 0.8).toFixed(2);

    let phase = 'Night', tint = 'rgba(8, 16, 48, 0.72)', op = 0.74;
    if (h >= 5 && h < 8) { phase = 'Dawn'; tint = 'rgba(30, 64, 175, 0.36)'; op = 0.36; }
    else if (h >= 8 && h < 17) { phase = 'Midday'; tint = 'rgba(59, 130, 246, 0.06)'; op = 0.06; }
    else if (h >= 17 && h < 19.5) { phase = 'Dusk'; tint = 'rgba(29, 78, 216, 0.45)'; op = 0.46; }
    const ph = document.getElementById('skyPhase');
    if (ph) ph.textContent = phase;
    const st = document.getElementById('skyTint');
    if (st) { st.style.background = tint; st.style.opacity = String(op); }
  }
  skySlider?.addEventListener('input', (e) => updateSky(parseFloat(e.target.value)));
  updateSky(12);

  // 9. Hardware Studio Camera Angle Selector (syncs desktop & mobile bars)
  const hwBtns = document.querySelectorAll('.hw-view-btn[data-hw-view]');
  hwBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const view = btn.getAttribute('data-hw-view');
      hwBtns.forEach((b) => {
        const active = b.getAttribute('data-hw-view') === view;
        b.classList.toggle('active', active);
        b.setAttribute('aria-selected', String(active));
      });
      window.__setHardwareView?.(view);
    });
  });

  // 10. Proficiency Bars Animation + Count-Up
  const barsWrap = document.getElementById('barsWrap');
  if (barsWrap) {
    const bio = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (!en.isIntersecting) return;
        barsWrap.querySelectorAll('.bar-item').forEach((item) => {
          const pct = parseInt(item.getAttribute('data-pct') || '85', 10);
          const fill = item.querySelector('.bar-fill');
          const numEl = item.querySelector('.bar-num');
          if (fill) fill.style.width = `${pct}%`;
          if (numEl && !reduceMotion) {
            let cur = 0;
            const iv = setInterval(() => {
              cur += Math.max(1, Math.ceil(pct / 24));
              if (cur >= pct) { cur = pct; clearInterval(iv); }
              numEl.textContent = `${cur}%`;
            }, 28);
          }
        });
        bio.unobserve(barsWrap);
      });
    }, { threshold: 0.25 });
    bio.observe(barsWrap);
  }

  // 11. Tech Stack Filter with subtle fade-in
  const filterBtns = document.querySelectorAll('.filter-btn[data-filter]');
  const stackCards = document.querySelectorAll('#stackGrid .stack-card');
  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const f = btn.getAttribute('data-filter');
      filterBtns.forEach((b) => b.classList.toggle('active', b === btn));
      const shown = [];
      stackCards.forEach((c) => {
        const match = f === 'all' || c.getAttribute('data-category') === f;
        c.classList.toggle('is-hidden', !match);
        if (match) shown.push(c);
      });
      if (typeof window.gsap !== 'undefined' && !reduceMotion && shown.length) {
        gsap.fromTo(shown, { y: 12, opacity: 0 }, { y: 0, opacity: 1, duration: 0.36, stagger: 0.025, ease: 'power2.out', clearProps: 'transform,opacity' });
      }
    });
  });

  // 12. Inline Copy Email Feedback
  document.querySelectorAll('.copy-email-btn').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const email = btn.getAttribute('data-email') || 'azhar984629@gmail.com';
      const label = btn.querySelector('.copy-state');
      try {
        await navigator.clipboard.writeText(email);
        if (label) {
          const orig = label.textContent;
          label.textContent = orig.includes('·') ? '· Copied' : 'Copied';
          setTimeout(() => { label.textContent = orig; }, 1800);
        }
      } catch (_) {
        window.location.href = `mailto:${email}`;
      }
    });
  });

  // 13. Clean Lightbox Modal
  const lb = document.getElementById('lightbox');
  const lbImg = document.getElementById('lightboxImg');
  const lbCap = document.getElementById('lightboxCaption');
  function closeLB() { if (lb) lb.hidden = true; document.body.style.overflow = ''; }
  document.querySelectorAll('[data-lightbox-src]').forEach((el) => {
    el.addEventListener('click', () => {
      if (!lb || !lbImg) return;
      lbImg.src = el.getAttribute('data-lightbox-src');
      lbImg.alt = el.getAttribute('data-lightbox-caption') || '';
      if (lbCap) lbCap.textContent = el.getAttribute('data-lightbox-caption') || '';
      lb.hidden = false;
      document.body.style.overflow = 'hidden';
    });
  });
  document.getElementById('lightboxClose')?.addEventListener('click', closeLB);
  document.getElementById('lightboxBackdrop')?.addEventListener('click', closeLB);
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (lb && !lb.hidden) closeLB();
      else closeDrawer();
    }
  });
})();
