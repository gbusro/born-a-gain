// ===== DARK MODE (default) / LIGHT MODE (opt-in) =====
const darkToggle = document.getElementById('darkModeToggle');
const body = document.body;

// Dark is the default. Light mode is opt-in via body.light class.
if (localStorage.getItem('lightMode') === 'true') {
  body.classList.add('light');
}

if (darkToggle) {
  darkToggle.addEventListener('click', () => {
    body.classList.toggle('light');
    localStorage.setItem('lightMode', body.classList.contains('light'));
  });
}

// ===== NAVBAR SCROLL =====
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});

// ===== HAMBURGER MENU =====
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');
const mobileClose = document.getElementById('mobileClose');

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('active');
  mobileMenu.classList.toggle('open');
  document.body.style.overflow = mobileMenu.classList.contains('open') ? 'hidden' : '';
});

mobileClose.addEventListener('click', closeMobile);

function closeMobile() {
  hamburger.classList.remove('active');
  mobileMenu.classList.remove('open');
  document.body.style.overflow = '';
}

// Close mobile menu on outside click
mobileMenu.addEventListener('click', (e) => {
  if (e.target === mobileMenu) closeMobile();
});

// ===== SCROLL TO TOP =====
const scrollTopBtn = document.getElementById('scrollTop');
window.addEventListener('scroll', () => {
  if (window.scrollY > 400) {
    scrollTopBtn.classList.add('visible');
  } else {
    scrollTopBtn.classList.remove('visible');
  }
});

// ===== SCROLL ANIMATIONS =====
const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -60px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, observerOptions);

// Add animation classes and observe elements
document.addEventListener('DOMContentLoaded', () => {
  // Hero elements use CSS entrance animations (heroSlideUp/heroSlideRight)
  // — no observer needed for hero

  // About elements
  const aboutVisual = document.querySelector('.about-visual');
  const aboutContent = document.querySelector('.about-content');
  if (aboutVisual) { aboutVisual.classList.add('fade-left'); observer.observe(aboutVisual); }
  if (aboutContent) { aboutContent.classList.add('fade-right'); observer.observe(aboutContent); }

  // Section headers
  document.querySelectorAll('.portfolio-header, .contact-info').forEach(el => {
    el.classList.add('fade-up');
    observer.observe(el);
  });

  // Portfolio items with stagger
  document.querySelectorAll('.portfolio-item').forEach((item, i) => {
    item.classList.add('fade-up');
    item.style.transitionDelay = `${i * 0.08}s`;
    observer.observe(item);
  });

  // Contact form
  const contactForm = document.querySelector('.contact-form-wrap');
  if (contactForm) { contactForm.classList.add('fade-right'); observer.observe(contactForm); }

  // About features stagger
  document.querySelectorAll('.about-feature').forEach((feat, i) => {
    feat.classList.add('fade-up');
    feat.style.transitionDelay = `${i * 0.1}s`;
    observer.observe(feat);
  });

  // Footer columns
  document.querySelectorAll('.footer-col, .footer-brand').forEach((col, i) => {
    col.classList.add('fade-up');
    col.style.transitionDelay = `${i * 0.1}s`;
    observer.observe(col);
  });
});

// ===== NAV DROPDOWN ITEMS =====
document.querySelectorAll('.nav-dd-item').forEach(item => {
  item.addEventListener('click', (e) => {
    const filter = item.getAttribute('data-filter');
    if (!filter) return; // No data-filter = normal anchor navigation (e.g. event highlights)
    e.preventDefault();
    switchToCategory(filter);
  });
});

// ===== MOBILE PORTFOLIO TOGGLE =====
const mobilePortfolioBtn = document.getElementById('mobilePortfolioBtn');
const mobileCatList = document.getElementById('mobileCatList');

if (mobilePortfolioBtn) {
  mobilePortfolioBtn.addEventListener('click', () => {
    const isOpen = mobileCatList.classList.toggle('open');
    mobilePortfolioBtn.classList.toggle('open', isOpen);
  });
}

document.querySelectorAll('.mobile-cat-item').forEach(item => {
  item.addEventListener('click', (e) => {
    e.preventDefault();
    const filter = item.getAttribute('data-filter');
    closeMobile();
    // Small delay to let mobile menu close first
    setTimeout(() => {
      switchToCategory(filter);
    }, 300);
  });
});

// ===== PORTFOLIO FILTER + SHOW MORE =====
const ITEMS_ALL_VIEW = 1;   // items per category when filter = 'all'
const ITEMS_CAT_VIEW = 3;   // items per category when specific filter active
let currentFilter = 'all';
let isExpanded = false;

const showMoreWrap = document.getElementById('portfolioShowMore');
const showMoreBtn = document.getElementById('showMoreBtn');
const showMoreLabel = document.getElementById('showMoreLabel');

function applyPortfolioLimit() {
  const allItems = document.querySelectorAll('.portfolio-item');
  const catCount = {};
  let hasHidden = false;
  const limit = currentFilter === 'all' ? ITEMS_ALL_VIEW : ITEMS_CAT_VIEW;

  allItems.forEach(item => {
    const cat = item.getAttribute('data-category');
    const matchFilter = currentFilter === 'all' || cat === currentFilter;

    if (!matchFilter) {
      item.style.display = 'none';
      item.style.opacity = '0';
      return;
    }

    if (isExpanded && currentFilter !== 'all') {
      item.style.display = '';
      requestAnimationFrame(() => {
        item.style.opacity = '1';
        item.style.transform = '';
      });
      return;
    }

    // Count per category
    if (!catCount[cat]) catCount[cat] = 0;
    catCount[cat]++;

    if (catCount[cat] <= limit) {
      item.style.display = '';
      requestAnimationFrame(() => {
        item.style.opacity = '1';
        item.style.transform = '';
      });
    } else {
      item.style.opacity = '0';
      item.style.transform = 'scale(0.9)';
      setTimeout(() => { item.style.display = 'none'; }, 200);
      hasHidden = true;
    }
  });

  // Show more button: only for specific category filter, not for 'all'
  const showBtn = hasHidden && !isExpanded && currentFilter !== 'all';
  if (showMoreWrap) showMoreWrap.style.display = showBtn ? 'block' : 'none';
  if (showMoreBtn) showMoreBtn.classList.toggle('expanded', isExpanded);
  if (showMoreLabel) showMoreLabel.textContent = isExpanded ? 'Lihat Lebih Sedikit' : 'Lihat Lebih Banyak';

  // Toggle all-mode class on grid for CSS styling
  const grid = document.getElementById('portfolioGrid');
  if (grid) grid.classList.toggle('all-mode', currentFilter === 'all');
}

function switchToCategory(cat) {
  const targetBtn = document.querySelector(`.filter-btn[data-filter="${cat}"]`);
  if (!targetBtn) return;
  filterBtns.forEach(b => b.classList.remove('active'));
  targetBtn.classList.add('active');
  currentFilter = cat;
  isExpanded = false;
  document.querySelectorAll('.portfolio-item').forEach(item => {
    item.style.transition = 'opacity 0.25s ease, transform 0.25s ease';
  });
  applyPortfolioLimit();
  document.getElementById('portfolio').scrollIntoView({ behavior: 'smooth', block: 'start' });
}

// Filter buttons
const filterBtns = document.querySelectorAll('.filter-btn');
filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    currentFilter = btn.getAttribute('data-filter');
    isExpanded = false;
    document.querySelectorAll('.portfolio-item').forEach(item => {
      item.style.transition = 'opacity 0.25s ease, transform 0.25s ease';
    });
    applyPortfolioLimit();
  });
});

// Show more / show less button
if (showMoreBtn) {
  showMoreBtn.addEventListener('click', () => {
    isExpanded = !isExpanded;
    document.querySelectorAll('.portfolio-item').forEach(item => {
      item.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
    });
    applyPortfolioLimit();
    if (!isExpanded) {
      document.getElementById('portfolio').scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
}

// Apply limit on page load
applyPortfolioLimit();

// ===== PORTFOLIO VIDEO THUMBNAILS (Lazy Load) =====
(function() {
  const thumbObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const item = entry.target;
      const src = item.getAttribute('data-video');
      const thumb = item.querySelector('.portfolio-thumb');
      if (!src || !thumb || thumb.querySelector('.pf-thumb-video')) return;

      const vid = document.createElement('video');
      vid.muted = true;
      vid.preload = 'metadata';
      vid.playsInline = true;
      vid.loop = true;
      vid.className = 'pf-thumb-video';

      // Show frame after seeking
      vid.addEventListener('loadedmetadata', () => {
        vid.currentTime = Math.min(1, vid.duration * 0.08);
      });
      vid.addEventListener('seeked', () => {
        vid.classList.add('loaded');
      });
      vid.addEventListener('error', () => {
        // On error, keep gradient background visible
        vid.remove();
      });

      vid.src = src;
      thumb.insertBefore(vid, thumb.firstChild);

      // Hover: play muted preview
      item.addEventListener('mouseenter', () => {
        vid.play().catch(() => {});
      });
      item.addEventListener('mouseleave', () => {
        vid.pause();
        vid.currentTime = Math.min(1, vid.duration * 0.08);
      });

      thumbObserver.unobserve(item);
    });
  }, { rootMargin: '300px 0px' });

  document.querySelectorAll('.portfolio-item').forEach(item => {
    thumbObserver.observe(item);
  });
})();

// ===== VIDEO MODAL =====
const videoModal = document.getElementById('videoModal');
const modalVideo = document.getElementById('modalVideo');
const modalVideoTitle = document.getElementById('modalVideoTitle');
const modalCategoryBadge = document.getElementById('modalCategoryBadge');
const videoModalClose = document.getElementById('videoModalClose');
const videoModalBackdrop = document.getElementById('videoModalBackdrop');

const catLabels = {
  bumper: 'Bumper Event',
  loop: 'Loop Videotron',
  opening: 'Opening Event',
  sosmed: 'Publikasi Sosmed',
  billboard: 'Iklan Billboard'
};

document.querySelectorAll('.portfolio-item').forEach(item => {
  item.addEventListener('click', () => {
    const cat = item.getAttribute('data-category');

    // In "Semua" view: clicking switches to that category filter
    if (currentFilter === 'all') {
      switchToCategory(cat);
      return;
    }

    // In category view: open video modal
    const src = item.getAttribute('data-video');
    const title = item.getAttribute('data-title');
    if (!src) return;
    modalVideo.src = src;
    if (modalVideoTitle) modalVideoTitle.textContent = title || '';
    if (modalCategoryBadge) modalCategoryBadge.textContent = catLabels[cat] || cat;
    if (videoModal) {
      videoModal.classList.add('open');
      videoModal.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
    }
    modalVideo.load();
    modalVideo.play().catch(() => {});
  });
});

function closeVideoModal() {
  if (!videoModal) return;
  videoModal.classList.remove('open');
  videoModal.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
  if (modalVideo) {
    modalVideo.pause();
    modalVideo.src = '';
  }
}

if (videoModalClose) videoModalClose.addEventListener('click', closeVideoModal);
if (videoModalBackdrop) videoModalBackdrop.addEventListener('click', closeVideoModal);
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeVideoModal(); });

// ===== CONTACT FORM =====
function handleSubmit(e) {
  e.preventDefault();
  const btn = document.querySelector('.form-submit');
  const successMsg = document.querySelector('.form-success');

  // Animate button
  btn.textContent = 'Sending...';
  btn.style.opacity = '0.8';
  btn.disabled = true;

  setTimeout(() => {
    btn.textContent = '✓ Message Sent!';
    btn.style.opacity = '1';
    if (successMsg) {
      successMsg.style.display = 'block';
    }
    // Reset after 3 seconds
    setTimeout(() => {
      btn.textContent = 'Send Message ✦';
      btn.disabled = false;
      if (successMsg) successMsg.style.display = 'none';
      e.target.reset();
    }, 3000);
  }, 1500);
}

// ===== SMOOTH ACTIVE NAV =====
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(section => {
    const sectionTop = section.offsetTop - 100;
    if (window.scrollY >= sectionTop) {
      current = section.getAttribute('id');
    }
  });
  navLinks.forEach(link => {
    link.style.color = '';
    link.style.background = '';
    if (link.getAttribute('href') === `#${current}`) {
      link.style.color = 'var(--pink)';
      link.style.background = 'rgba(255,107,157,.1)';
    }
  });
});

// ===== SCROLL INTRO
(function() {
  const section   = document.getElementById('scroll-intro');
  const logoPhase = document.getElementById('siLogoPhase');
  const textPhase = document.getElementById('siTextPhase');
  const actPhase  = document.getElementById('siActionsPhase');
  const starsWrap = document.getElementById('siStars');
  if (!section) return;

  // ── Generate random sparkle stars ──────────────────────────
  const STAR_COUNT = 24;
  const STAR_COLORS = ['#FF6B9D','#9B59B6','#4A90D9','#FF8C69','#f0f0ff','#c7d2fe'];
  const STAR_PATH   = 'M12 2L13.5 9.5L21 11L13.5 12.5L12 20L10.5 12.5L3 11L10.5 9.5Z';

  // Keep stars away from center (logo area)
  function isNearCenter(x, y) {
    return x > 30 && x < 70 && y > 25 && y < 75;
  }

  for (let i = 0; i < STAR_COUNT; i++) {
    let x, y, attempts = 0;
    do {
      x = Math.random() * 92 + 4;
      y = Math.random() * 88 + 6;
      attempts++;
    } while (isNearCenter(x, y) && attempts < 20);

    const size    = Math.random() * 14 + 8;   // 8–22px
    const opacity = (Math.random() * 0.45 + 0.2).toFixed(2);
    const dur     = (2.5 + Math.random() * 2.5).toFixed(1);
    const delay   = (Math.random() * 3).toFixed(1);
    const color   = STAR_COLORS[Math.floor(Math.random() * STAR_COLORS.length)];

    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('width', size);
    svg.setAttribute('height', size);
    svg.setAttribute('viewBox', '0 0 24 24');
    svg.className = 'si-star';
    svg.style.cssText = `left:${x}%;top:${y}%;opacity:${opacity};animation:siStarTwinkle ${dur}s ease-in-out ${delay}s infinite;`;

    const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    path.setAttribute('d', STAR_PATH);
    path.setAttribute('fill', color);
    svg.appendChild(path);
    starsWrap.appendChild(svg);
  }

  // Inject star twinkle keyframe
  const kf = document.createElement('style');
  kf.textContent = `
    @keyframes siStarTwinkle {
      0%,100% { transform:scale(1) rotate(0deg);   opacity:var(--so,0.4); }
      50%      { transform:scale(1.4) rotate(18deg); opacity:0.95; }
    }
  `;
  document.head.appendChild(kf);

  // ── Scroll-driven phase animation ──────────────────────────
  function clamp(v, lo, hi) { return Math.max(lo, Math.min(hi, v)); }
  function invlerp(a, b, v) { return clamp((v - a) / (b - a), 0, 1); }

  function updateIntro() {
    const rect        = section.getBoundingClientRect();
    const totalScroll = section.offsetHeight - window.innerHeight;
    const scrolled    = clamp(-rect.top, 0, totalScroll);
    const p           = scrolled / totalScroll; // 0 → 1

    // Phase 1 — Logo:
    // CSS animation handles entrance (zoom-in on page load).
    // JS only controls exit: zoom-out + fade when user scrolls.
    const logoExitP = invlerp(0.28, 0.40, p);

    if (p < 0.02) {
      // Let CSS entrance animation run — clear any inline overrides
      logoPhase.style.animation = '';
      logoPhase.style.opacity   = '';
      logoPhase.style.transform = '';
      logoPhase.style.filter    = '';
      logoPhase.classList.add('si-active');
    } else {
      // Cancel CSS animation so JS inline styles take full control
      logoPhase.style.animation = 'none';
      // Hold at full opacity until exit zone (p=0.28), then fade+zoom out
      const logoOp    = Math.max(0, 1 - logoExitP);
      const logoScale = 1 + logoExitP * 0.18;
      const logoBlur  = logoExitP * 6;
      const logoY     = logoExitP * -24;
      logoPhase.style.opacity   = logoOp;
      logoPhase.style.transform = `translateY(${logoY}px) scale(${logoScale.toFixed(3)})`;
      logoPhase.style.filter    = `blur(${logoBlur.toFixed(1)}px)`;
      logoPhase.classList.toggle('si-active', logoOp > 0.05);
    }

    // Phase 2 — Text: fade in 0.34→0.44, hold 0.44→0.64, fade out 0.64→0.74
    const textIn  = invlerp(0.34, 0.44, p);
    const textOut = invlerp(0.74, 0.64, p);
    const textOp  = Math.min(textIn, textOut);
    const textY   = (1 - textIn) * 30;

    // Phase 3 — Buttons: fade in 0.68→0.78, stay visible
    const actOp = invlerp(0.68, 0.78, p);
    const actY  = (1 - actOp) * 30;

    // Stars: fade out gently as we progress past phase 1
    const starsOp = clamp(1 - invlerp(0.35, 0.55, p) * 0.6, 0.4, 1);

    // Apply (logo handled above)

    textPhase.style.opacity   = textOp;
    textPhase.style.transform = `translateY(${textY}px)`;
    textPhase.classList.toggle('si-active', textOp > 0.05);

    actPhase.style.opacity   = actOp;
    actPhase.style.transform = `translateY(${actY}px)`;
    actPhase.classList.toggle('si-active', actOp > 0.05);

    if (starsWrap) starsWrap.style.opacity = starsOp;
  }

  // Initial render + listen
  updateIntro();
  window.addEventListener('scroll', updateIntro, { passive: true });
})();

// ===== PARALLAX SCROLL — Leonardo.ai style =====
(function() {
  let rafPending = false;
  window.addEventListener('scroll', () => {
    if (rafPending) return;
    rafPending = true;
    requestAnimationFrame(() => {
      const scrollY = window.scrollY;
      // Parallax for all blob/orb elements
      document.querySelectorAll('.blob').forEach((blob, i) => {
        const speeds  = [0.12, 0.07, 0.16, 0.09, 0.13, 0.06];
        const dirs    = [1, -1, 1, -1, 1, -1];
        const speed   = speeds[i % speeds.length];
        const dir     = dirs[i % dirs.length];
        blob.style.transform = `translateY(${scrollY * speed * dir}px)`;
      });
      rafPending = false;
    });
  }, { passive: true });
})();

// ===== CURSOR GLOW EFFECT (Desktop only) =====
if (window.innerWidth > 768) {
  const glow = document.createElement('div');
  glow.style.cssText = `
    position:fixed;width:300px;height:300px;border-radius:50%;
    background:radial-gradient(circle,rgba(255,107,157,0.06),transparent 70%);
    pointer-events:none;z-index:9999;transform:translate(-50%,-50%);
    transition:left 0.15s ease,top 0.15s ease;
  `;
  document.body.appendChild(glow);

  document.addEventListener('mousemove', (e) => {
    glow.style.left = e.clientX + 'px';
    glow.style.top = e.clientY + 'px';
  });
}

// ===== ADD SPARKLE KEYFRAME =====
const style = document.createElement('style');
style.textContent = `
  @keyframes sparkSpin {
    0%,100%{transform:rotate(0deg) scale(1)}
    50%{transform:rotate(20deg) scale(1.15)}
  }
`;
document.head.appendChild(style);

// ===== EVENT HIGHLIGHTS
(function() {
  const ehcObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const item = entry.target;
      const src = item.getAttribute('data-video');
      const thumb = item.querySelector('.ehc-video-thumb');
      if (!src || !thumb || thumb.querySelector('.ehc-thumb-video')) return;

      const vid = document.createElement('video');
      vid.muted = true;
      vid.preload = 'metadata';
      vid.playsInline = true;
      vid.loop = true;
      vid.className = 'ehc-thumb-video';

      vid.addEventListener('loadedmetadata', () => {
        vid.currentTime = Math.min(1, vid.duration * 0.08);
      });
      vid.addEventListener('seeked', () => { vid.classList.add('loaded'); });
      vid.addEventListener('error', () => { vid.remove(); });

      vid.src = src;
      thumb.insertBefore(vid, thumb.firstChild);

      item.addEventListener('mouseenter', () => { vid.play().catch(() => {}); });
      item.addEventListener('mouseleave', () => {
        vid.pause();
        vid.currentTime = Math.min(1, vid.duration * 0.08);
      });

      ehcObserver.unobserve(item);
    });
  }, { rootMargin: '300px 0px' });

  document.querySelectorAll('.ehc-video-item').forEach(item => {
    ehcObserver.observe(item);
  });
})();

// ===== EVENT HIGHLIGHTS — Click to open modal =====
document.querySelectorAll('.ehc-video-item').forEach(item => {
  item.addEventListener('click', () => {
    const src = item.getAttribute('data-video');
    const title = item.getAttribute('data-title');
    const cat = item.getAttribute('data-category');
    if (!src) return;
    modalVideo.src = src;
    if (modalVideoTitle) modalVideoTitle.textContent = title || '';
    if (modalCategoryBadge) modalCategoryBadge.textContent = catLabels[cat] || cat;
    if (videoModal) {
      videoModal.classList.add('open');
      videoModal.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
    }
    modalVideo.load();
    modalVideo.play().catch(() => {});
  });
});

// ===== EVENT HIGHLIGHTS — Video Navigator (Stage + Prev/Next + Show All Grid) =====
(function() {
  const catLabelsLocal = {
    bumper:'Bumper Event', loop:'Loop Videotron', opening:'Opening Event',
    sosmed:'Publikasi Sosmed', billboard:'Iklan Billboard'
  };

  function openModal(src, title, cat) {
    const mv = document.getElementById('modalVideo');
    const mvt = document.getElementById('modalVideoTitle');
    const mcb = document.getElementById('modalCategoryBadge');
    const vm = document.getElementById('videoModal');
    if (!src || !mv) return;
    mv.src = src;
    if (mvt) mvt.textContent = title || '';
    if (mcb) mcb.textContent = catLabelsLocal[cat] || cat;
    if (vm) { vm.classList.add('open'); vm.setAttribute('aria-hidden','false'); document.body.style.overflow='hidden'; }
    mv.load(); mv.play().catch(()=>{});
  }

  function buildStageThumb(item) {
    const src = item.getAttribute('data-video');
    const title = item.getAttribute('data-title');
    const cat = item.getAttribute('data-category');
    const origThumb = item.querySelector('.ehc-video-thumb');
    const thumbClass = origThumb ? origThumb.className : 'ehc-video-thumb';

    const stage = document.createElement('div');
    stage.className = 'ehc-video-stage';

    const thumb = document.createElement('div');
    thumb.className = thumbClass;

    const playBtn = document.createElement('div');
    playBtn.className = 'ehc-play-btn';
    playBtn.innerHTML = '<svg viewBox="0 0 24 24" fill="currentColor" width="22" height="22"><polygon points="5,3 19,12 5,21"/></svg>';

    const overlay = document.createElement('div');
    overlay.className = 'ehc-video-overlay';
    const span = document.createElement('span');
    span.textContent = title || '';
    overlay.appendChild(span);

    thumb.appendChild(playBtn);
    thumb.appendChild(overlay);
    stage.appendChild(thumb);

    // Lazy video thumbnail
    if (src) {
      const vid = document.createElement('video');
      vid.muted = true; vid.preload = 'metadata'; vid.playsInline = true;
      vid.loop = true; vid.className = 'ehc-thumb-video';
      vid.addEventListener('loadedmetadata', () => { vid.currentTime = Math.min(1, vid.duration * 0.08); });
      vid.addEventListener('seeked', () => { vid.classList.add('loaded'); });
      vid.addEventListener('error', () => { vid.remove(); });
      vid.src = src;
      thumb.insertBefore(vid, thumb.firstChild);
      stage.addEventListener('mouseenter', () => { vid.play().catch(()=>{}); });
      stage.addEventListener('mouseleave', () => { vid.pause(); vid.currentTime = Math.min(1, vid.duration * 0.08); });
    }

    // Click to open modal
    stage.addEventListener('click', () => openModal(src, title, cat));

    return stage;
  }

  document.querySelectorAll('.ehc-videos-wrap').forEach(wrap => {
    const oldContainer = wrap.querySelector('.ehc-videos');
    if (!oldContainer) return;
    const items = Array.from(oldContainer.querySelectorAll('.ehc-video-item'));
    if (items.length === 0) return;

    let currentIndex = 0;
    let gridVisible = false;

    // --- Stage ---
    let stage = buildStageThumb(items[0]);

    // --- Nav Row ---
    const navRow = document.createElement('div');
    navRow.className = 'ehc-nav-row';

    const prevBtn = document.createElement('button');
    prevBtn.className = 'ehc-nav-btn ehc-nav-prev';
    prevBtn.innerHTML = '&#8592;';
    prevBtn.title = 'Sebelumnya';

    const counter = document.createElement('span');
    counter.className = 'ehc-nav-counter';
    counter.textContent = `1 / ${items.length}`;

    const nextBtn = document.createElement('button');
    nextBtn.className = 'ehc-nav-btn ehc-nav-next';
    nextBtn.innerHTML = '&#8594;';
    nextBtn.title = 'Berikutnya';

    navRow.appendChild(prevBtn);
    navRow.appendChild(counter);
    navRow.appendChild(nextBtn);

    // --- Show All Button ---
    const showAllBtn = document.createElement('button');
    showAllBtn.className = 'ehc-show-all-btn';
    showAllBtn.textContent = `✦ Lihat Semua Karya (${items.length})`;

    // --- Grid ---
    const grid = document.createElement('div');
    grid.className = 'ehc-videos-grid';
    // CSS handles hidden state via max-height:0 / opacity:0

    items.forEach((item, i) => {
      const clone = item.cloneNode(true);
      // Add lazy video to clone
      const src = item.getAttribute('data-video');
      const title = item.getAttribute('data-title');
      const cat = item.getAttribute('data-category');
      const cloneThumb = clone.querySelector('.ehc-video-thumb');
      if (src && cloneThumb) {
        const vid = document.createElement('video');
        vid.muted = true; vid.preload = 'metadata'; vid.playsInline = true;
        vid.loop = true; vid.className = 'ehc-thumb-video';
        vid.addEventListener('loadedmetadata', () => { vid.currentTime = Math.min(1, vid.duration * 0.08); });
        vid.addEventListener('seeked', () => { vid.classList.add('loaded'); });
        vid.addEventListener('error', () => { vid.remove(); });
        vid.src = src;
        cloneThumb.insertBefore(vid, cloneThumb.firstChild);
        clone.addEventListener('mouseenter', () => { vid.play().catch(()=>{}); });
        clone.addEventListener('mouseleave', () => { vid.pause(); vid.currentTime = Math.min(1, vid.duration * 0.08); });
      }
      clone.addEventListener('click', () => openModal(src, title, cat));
      grid.appendChild(clone);
    });

    // --- Update Stage ---
    function updateStage(index) {
      const newStage = buildStageThumb(items[index]);
      wrap.replaceChild(newStage, stage);
      stage = newStage;
      counter.textContent = `${index + 1} / ${items.length}`;
      prevBtn.disabled = index === 0;
      nextBtn.disabled = index === items.length - 1;
    }

    // Init button states
    prevBtn.disabled = true;
    nextBtn.disabled = items.length <= 1;

    prevBtn.addEventListener('click', () => {
      if (currentIndex > 0) { currentIndex--; updateStage(currentIndex); }
    });
    nextBtn.addEventListener('click', () => {
      if (currentIndex < items.length - 1) { currentIndex++; updateStage(currentIndex); }
    });

    showAllBtn.addEventListener('click', () => {
      gridVisible = !gridVisible;
      grid.classList.toggle('open', gridVisible);
      showAllBtn.textContent = gridVisible
        ? '✦ Sembunyikan Karya ↑'
        : `✦ Lihat Semua Karya (${items.length})`;
    });

    // --- Assemble ---
    wrap.innerHTML = '';
    wrap.appendChild(stage);
    if (items.length > 1) wrap.appendChild(navRow);
    wrap.appendChild(showAllBtn);
    wrap.appendChild(grid);
  });
})();

// ===== EVENT HIGHLIGHTS — Scroll animations =====
document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.event-highlight-card').forEach((card, i) => {
    card.classList.add('fade-up');
    card.style.transitionDelay = `${i * 0.12}s`;
    observer.observe(card);
  });
  const ehHeader = document.querySelector('.event-highlights-header');
  if (ehHeader) { ehHeader.classList.add('fade-up'); observer.observe(ehHeader); }
});

console.log('%c✦ BORN A-GAIN ✦', 'color:#FF6B9D;font-size:20px;font-weight:bold;font-family:Space Grotesk');
console.log('%cMotion Graphic Studio | gbusro@gmail.com', 'color:#9B59B6;font-size:12px');
