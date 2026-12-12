/* ==========================================================================
   Smart Digital Wings — Interactive Frontend Behavior
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  if (window.lucide && typeof window.lucide.createIcons === 'function') {
    window.lucide.createIcons();
  }

  document.querySelectorAll('[data-current-year]').forEach((el) => {
    el.textContent = String(new Date().getFullYear());
  });

  initHeaderAndNavigation();
  initContactPopup();
  initHeaderSearch();
  initServiceDiscoverySearch();
  initHeroSlider();
  initFaqAccordion();
  initPortfolioFilters();
  initPortfolioLightbox();
  initTechCardsInteraction();
  initIndustriesSlider();
  initClientTestimonials();
  initContactForm();
  initScrollReveal();
});

function resolveSiteUrl(relPath) {
  if (!relPath || /^(https?:|mailto:|tel:|#|\/)/i.test(relPath)) return relPath;
  const rootPrefix = (document.body && document.body.getAttribute('data-root')) || '';
  return `${rootPrefix}${relPath}`;
}

function escapeHtml(str) {
  return String(str).replace(/[&<>"']/g, (ch) => {
    const map = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
    return map[ch] || ch;
  });
}

function enhanceServicesMegaMenu() {
  const megaMenu = document.getElementById('services-mega-menu');
  if (!megaMenu || megaMenu.dataset.enhanced === 'true') return;
  megaMenu.dataset.enhanced = 'true';

  const cols = Array.from(megaMenu.querySelectorAll('.mega-col'));
  if (!cols.length) return;

  const pillarIconBySlug = [
    { match: 'seo-services', icon: 'search' },
    { match: 'social-media-marketing', icon: 'users' },
    { match: 'performance-marketing', icon: 'bar-chart-2' },
    { match: 'content-creation', icon: 'clapperboard' },
    { match: 'web-design-development', icon: 'monitor' },
    { match: 'ecommerce-marketing', icon: 'shopping-bag' }
  ];

  const subIconByHash = {
    '#ai-seo': 'sparkles',
    '#local-seo': 'map-pin',
    '#technical-seo': 'code-2',
    '#enterprise-seo': 'building-2',
    '#b2b-seo': 'briefcase',
    '#lead-generation-seo': 'target',
    '#link-building': 'award',
    '#international-seo': 'globe',
    '#social-media-management': 'layers',
    '#instagram-marketing': 'sparkles',
    '#facebook-marketing': 'users',
    '#linkedin-management': 'briefcase',
    '#youtube-management': 'clapperboard',
    '#social-media-advertising': 'zap',
    '#google-ads': 'search',
    '#meta-ads': 'layers',
    '#youtube-ads': 'clapperboard',
    '#linkedin-ads': 'briefcase',
    '#lead-generation-campaigns': 'target',
    '#remarketing': 'zap',
    '#graphic-designing': 'award',
    '#content-writing': 'send',
    '#video-editing': 'clapperboard',
    '#reels-production': 'sparkles',
    '#creative-ad-design': 'zap',
    '#custom-website-design': 'monitor',
    '#wordpress-development': 'layers',
    '#shopify-development': 'shopping-bag',
    '#woocommerce-development': 'compass',
    '#landing-page-design': 'target',
    '#website-redesign': 'zap',
    '#ecommerce-seo': 'search',
    '#ecommerce-ppc': 'zap',
    '#shopify-seo': 'shopping-bag',
    '#store-optimization': 'bar-chart-2',
    '#ecommerce-web-design': 'monitor'
  };

  const pillars = cols.map((col) => {
    const titleLink = col.querySelector('.mega-col__title');
    const href = titleLink ? titleLink.getAttribute('href') || '#' : '#';
    const rawTitle = titleLink ? (titleLink.querySelector('span')?.textContent || titleLink.textContent).trim() : '';
    const title = rawTitle.replace(/^\d+\.\s*/, '');
    const matched = pillarIconBySlug.find((entry) => href.includes(entry.match));
    const icon = matched ? matched.icon : 'layers';
    const links = Array.from(col.querySelectorAll('.mega-col__links a')).map((a) => {
      const linkHref = a.getAttribute('href') || '#';
      const hashIdx = linkHref.indexOf('#');
      const hash = hashIdx !== -1 ? linkHref.slice(hashIdx) : '';
      return {
        label: a.textContent.trim(),
        href: linkHref,
        icon: subIconByHash[hash] || icon
      };
    });
    return { title, href, icon, links };
  });

  const currentPath = window.location.pathname || '';
  const initialIndex = Math.max(
    0,
    pillars.findIndex((p) => p.href && currentPath.endsWith(p.href.replace(/^\.\.\//, '')))
  );

  megaMenu.innerHTML = '';

  const shell = document.createElement('div');
  shell.className = 'mega-split';

  const navList = document.createElement('div');
  navList.className = 'mega-nav';

  const panel = document.createElement('div');
  panel.className = 'mega-panel';

  const renderPanel = (idx) => {
    const pillar = pillars[idx];
    if (!pillar) return;

    navList.querySelectorAll('.mega-nav__item').forEach((el, i) => {
      el.classList.toggle('is-active', i === idx);
    });

    const linksHtml = pillar.links
      .map(
        (item) => `
          <li>
            <a href="${escapeHtml(item.href)}" class="mega-panel__link">
              <span class="mega-panel__link-icon" aria-hidden="true"><i data-lucide="${item.icon}"></i></span>
              <span class="mega-panel__link-label">${escapeHtml(item.label)}</span>
              <i data-lucide="arrow-up-right" class="mega-panel__link-arrow" aria-hidden="true"></i>
            </a>
          </li>`
      )
      .join('');

    panel.innerHTML = `
      <ul class="mega-panel__links">${linksHtml}</ul>
      <div class="mega-panel__foot">
        <a href="${escapeHtml(pillar.href)}" class="mega-panel__all">
          <span>All ${escapeHtml(pillar.title)}</span>
          <i data-lucide="arrow-right" aria-hidden="true"></i>
        </a>
      </div>
    `;

    if (window.lucide && typeof window.lucide.createIcons === 'function') {
      window.lucide.createIcons();
    }
  };

  pillars.forEach((pillar, idx) => {
    const item = document.createElement('a');
    item.href = pillar.href;
    item.className = 'mega-nav__item';
    if (idx === initialIndex) item.classList.add('is-active');
    item.innerHTML = `
      <span class="mega-nav__main">
        <span class="mega-nav__icon" aria-hidden="true"><i data-lucide="${pillar.icon}"></i></span>
        <span>${escapeHtml(pillar.title)}</span>
      </span>
      <i data-lucide="chevron-right" class="mega-nav__chevron" aria-hidden="true"></i>
    `;
    item.addEventListener('mouseenter', () => renderPanel(idx));
    item.addEventListener('focus', () => renderPanel(idx));
    navList.appendChild(item);
  });

  shell.appendChild(navList);
  shell.appendChild(panel);
  megaMenu.appendChild(shell);

  renderPanel(initialIndex);

  const dropdownParent = megaMenu.closest('.nav-item--dropdown');
  if (dropdownParent) {
    dropdownParent.addEventListener('mouseenter', () => renderPanel(initialIndex));
  }
}

/* --------------------------------------------------------------------------
   1. Sticky Header, Services Mega Menu & Mobile Menu Drawer
   -------------------------------------------------------------------------- */
function initHeaderAndNavigation() {
  enhanceServicesMegaMenu();

  const header = document.getElementById('site-header');
  const dropdownItems = Array.from(document.querySelectorAll('.nav-item--dropdown'));
  const mobileToggle = document.getElementById('mobile-menu-toggle');
  const mobileMenu = document.getElementById('mobile-menu');
  const mobileSubmenuToggles = Array.from(document.querySelectorAll('.mobile-menu button.mobile-nav-link[aria-controls]'));

  const handleScroll = () => {
    if (!header) return;
    header.classList.toggle('is-scrolled', window.scrollY > 12);
  };
  handleScroll();
  window.addEventListener('scroll', handleScroll, { passive: true });

  const closeAllDropdowns = (exceptItem = null) => {
    dropdownItems.forEach((item) => {
      if (item === exceptItem) return;
      item.classList.remove('is-open');
      const trigger = item.querySelector('.nav-dropdown-trigger');
      if (trigger) trigger.setAttribute('aria-expanded', 'false');
    });
  };

  dropdownItems.forEach((item) => {
    const trigger = item.querySelector('.nav-dropdown-trigger');
    if (!trigger) return;

    let openedViaHover = false;

    const setDropdownState = (open) => {
      if (open) closeAllDropdowns(item);
      item.classList.toggle('is-open', open);
      trigger.setAttribute('aria-expanded', String(open));
      if (!open) openedViaHover = false;
    };

    item.addEventListener('mouseenter', () => {
      openedViaHover = true;
      setDropdownState(true);
    });

    item.addEventListener('mouseleave', () => {
      setDropdownState(false);
    });

    item.addEventListener('focusin', () => {
      setDropdownState(true);
    });

    item.addEventListener('focusout', (e) => {
      if (!item.contains(e.relatedTarget)) {
        setDropdownState(false);
      }
    });

    trigger.addEventListener('click', (e) => {
      if (!item.classList.contains('is-open')) {
        e.preventDefault();
        openedViaHover = false;
        setDropdownState(true);
      } else if (openedViaHover) {
        openedViaHover = false;
      }
    });

    item.addEventListener('click', (e) => {
      if (e.target.closest('.nav-mega-menu a, .pf-dropdown-menu a')) {
        setDropdownState(false);
      }
    });
  });

  document.addEventListener('click', (e) => {
    if (!dropdownItems.some((item) => item.contains(e.target))) {
      closeAllDropdowns();
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeAllDropdowns();
    }
  });

  const setMobileMenuState = (open) => {
    if (!mobileMenu || !mobileToggle) return;
    mobileMenu.classList.toggle('is-open', open);
    mobileMenu.setAttribute('aria-hidden', String(!open));
    mobileToggle.setAttribute('aria-expanded', String(open));
    document.body.style.overflow = open ? 'hidden' : '';

    const iconName = open ? 'x' : 'menu';
    mobileToggle.innerHTML = `<i data-lucide="${iconName}" aria-hidden="true"></i>`;
    if (window.lucide) window.lucide.createIcons();
  };

  if (mobileToggle && mobileMenu) {
    mobileToggle.addEventListener('click', () => {
      const isOpen = mobileMenu.classList.contains('is-open');
      setMobileMenuState(!isOpen);
    });

    mobileMenu.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => setMobileMenuState(false));
    });
  }

  mobileSubmenuToggles.forEach((btn) => {
    const submenuId = btn.getAttribute('aria-controls');
    const submenu = submenuId ? document.getElementById(submenuId) : null;
    if (!submenu) return;

    btn.addEventListener('click', () => {
      const isOpen = !submenu.classList.contains('is-open');
      submenu.classList.toggle('is-open', isOpen);
      btn.setAttribute('aria-expanded', String(isOpen));
    });
  });

  // Highlight active category inside Portfolio header dropdown
  const curPath = window.location.pathname.replace(/\/$/, '');
  const curHash = window.location.hash;
  const pfDropdownLinks = Array.from(document.querySelectorAll('.pf-dropdown-link'));
  if (pfDropdownLinks.length) {
    pfDropdownLinks.forEach((link) => {
      try {
        const u = new URL(link.href, window.location.origin);
        const linkPath = u.pathname.replace(/\/$/, '');
        const matchPath = linkPath === curPath;
        const isMatch = u.hash ? (matchPath && curHash === u.hash) : (matchPath && curHash !== '#video-editing');
        link.classList.toggle('is-active', isMatch);
      } catch (err) {}
    });
  }

  // Keep Portfolio footer links permanently expanded on mobile
  document.querySelectorAll('.footer-collapse-btn[aria-controls]').forEach((btn) => {
    const targetId = btn.getAttribute('aria-controls');
    const listEl = targetId ? document.getElementById(targetId) : null;
    if (!listEl) return;

    if (targetId === 'footer-portfolio-links') {
      listEl.classList.add('is-open');
      btn.setAttribute('aria-expanded', 'true');
      return;
    }

    btn.addEventListener('click', () => {
      if (window.innerWidth > 640) return;
      const isOpen = !listEl.classList.contains('is-open');
      listEl.classList.toggle('is-open', isOpen);
      btn.setAttribute('aria-expanded', String(isOpen));
    });
  });
}

/* --------------------------------------------------------------------------
   2. Right-Side Floating Contact Popup Card
   -------------------------------------------------------------------------- */
function initContactPopup() {
  const toggleBtn = document.getElementById('contact-popup-toggle');
  const popup = document.getElementById('contact-popup');
  const backdrop = document.getElementById('contact-popup-backdrop');
  const closeBtn = document.getElementById('contact-popup-close');

  if (!toggleBtn || !popup || !backdrop) return;

  let lastFocusedEl = null;

  const openPopup = () => {
    const searchOverlay = document.getElementById('header-search-overlay');
    const searchToggle = document.getElementById('header-search-toggle');
    if (searchOverlay && searchOverlay.classList.contains('is-open')) {
      searchOverlay.classList.remove('is-open');
      searchOverlay.setAttribute('aria-hidden', 'true');
      if (searchToggle) searchToggle.setAttribute('aria-expanded', 'false');
    }

    lastFocusedEl = document.activeElement;
    popup.classList.add('is-open');
    backdrop.classList.add('is-open');
    popup.setAttribute('aria-hidden', 'false');
    toggleBtn.setAttribute('aria-expanded', 'true');

    if (closeBtn) setTimeout(() => closeBtn.focus(), 60);
  };

  const closePopup = () => {
    if (!popup.classList.contains('is-open')) return;
    popup.classList.remove('is-open');
    backdrop.classList.remove('is-open');
    popup.setAttribute('aria-hidden', 'true');
    toggleBtn.setAttribute('aria-expanded', 'false');

    if (lastFocusedEl && typeof lastFocusedEl.focus === 'function') {
      lastFocusedEl.focus();
    }
  };

  toggleBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    if (popup.classList.contains('is-open')) closePopup();
    else openPopup();
  });

  if (closeBtn) closeBtn.addEventListener('click', closePopup);
  backdrop.addEventListener('click', closePopup);

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && popup.classList.contains('is-open')) {
      closePopup();
    }
  });
}

/* --------------------------------------------------------------------------
   3. Header Live Search Overlay (All 6 Services, 36 Sub-Services & Pages)
   -------------------------------------------------------------------------- */
function buildSearchIndex() {
  const data = window.SDW_SITE_DATA;
  const items = [];
  if (!data) return items;

  if (Array.isArray(data.services)) {
    data.services.forEach((srv) => {
      items.push({
        title: srv.name,
        category: 'Core Service',
        target: srv.url,
        desc: srv.shortDesc,
        keywords: `${srv.name} ${srv.shortTitle} ${srv.subServices.map((s) => s.name).join(' ')}`
      });

      srv.subServices.forEach((sub) => {
        items.push({
          title: sub.name,
          category: srv.shortTitle,
          target: `${srv.url}${sub.anchor}`,
          desc: `Specialized deliverable under ${srv.name}.`,
          keywords: `${sub.name} ${srv.name}`
        });
      });
    });
  }

  if (Array.isArray(data.pages)) {
    data.pages.forEach((pg) => {
      items.push({
        title: pg.title,
        category: pg.category,
        target: pg.url,
        desc: pg.desc,
        keywords: pg.keywords
      });
    });
  }

  return items;
}

function initHeaderSearch() {
  const toggleBtn = document.getElementById('header-search-toggle');
  const overlay = document.getElementById('header-search-overlay');
  const form = document.getElementById('header-search-form');
  const input = document.getElementById('header-search-input');
  const closeBtn = document.getElementById('header-search-close');
  const resultsEl = document.getElementById('header-search-results');

  if (!toggleBtn || !overlay || !input || !resultsEl) return;

  const SEARCH_INDEX = buildSearchIndex();

  const renderResults = (query) => {
    const trimmed = query.trim().toLowerCase();
    const matches = trimmed
      ? SEARCH_INDEX.filter((item) => {
        const haystack = `${item.title} ${item.category} ${item.desc} ${item.keywords}`.toLowerCase();
        return haystack.includes(trimmed);
      })
      : SEARCH_INDEX.filter((item) => item.category === 'Core Service');

    if (!matches.length) {
      resultsEl.innerHTML = `<div class="search-empty-state">No matching services or pages found for &ldquo;${escapeHtml(query.trim())}&rdquo;. Try searching SEO, Google Ads, Shopify, Reels, WordPress, or Meta Ads.</div>`;
      return;
    }

    const label = trimmed ? `Matching Results (${matches.length})` : 'Core Agency Services';
    resultsEl.innerHTML = `
      <div class="search-results-label">${label}</div>
      <div class="search-results-list">
        ${matches
        .slice(0, 8)
        .map(
          (item, index) => `
          <button type="button" class="search-result-item" data-search-index="${index}">
            <span class="search-result-item__meta">
              <span class="search-result-item__title">${escapeHtml(item.title)}</span>
              <span class="search-result-item__desc">${escapeHtml(item.desc)}</span>
            </span>
            <span class="search-result-item__badge">${escapeHtml(item.category)}</span>
          </button>
        `
        )
        .join('')}
      </div>
    `;

    resultsEl.querySelectorAll('.search-result-item').forEach((btn, idx) => {
      btn.addEventListener('click', () => {
        const selected = matches[idx];
        closeSearch();
        if (selected && selected.target) {
          window.location.href = resolveSiteUrl(selected.target);
        }
      });
    });
  };

  const openSearch = () => {
    overlay.classList.add('is-open');
    overlay.setAttribute('aria-hidden', 'false');
    toggleBtn.setAttribute('aria-expanded', 'true');
    renderResults(input.value);
    setTimeout(() => input.focus(), 60);
  };

  const closeSearch = () => {
    if (!overlay.classList.contains('is-open')) return;
    overlay.classList.remove('is-open');
    overlay.setAttribute('aria-hidden', 'true');
    toggleBtn.setAttribute('aria-expanded', 'false');
  };

  toggleBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    if (overlay.classList.contains('is-open')) closeSearch();
    else openSearch();
  });

  if (closeBtn) {
    closeBtn.addEventListener('click', () => {
      closeSearch();
      toggleBtn.focus();
    });
  }

  input.addEventListener('input', () => renderResults(input.value));

  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const firstResultBtn = resultsEl.querySelector('.search-result-item');
      if (firstResultBtn) firstResultBtn.click();
    });
  }

  document.addEventListener('click', (e) => {
    if (overlay.classList.contains('is-open') && !overlay.contains(e.target) && !toggleBtn.contains(e.target)) {
      closeSearch();
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && overlay.classList.contains('is-open')) {
      closeSearch();
      toggleBtn.focus();
    }
  });
}

/* --------------------------------------------------------------------------
   4. Service Discovery Search (Homepage & Services Overview)
   -------------------------------------------------------------------------- */
function initServiceDiscoverySearch() {
  const input = document.getElementById('service-discovery-input');
  const clearBtn = document.getElementById('service-discovery-clear');
  const resultsPanel = document.getElementById('service-discovery-results');
  const data = window.SDW_SITE_DATA;

  if (!input || !resultsPanel || !data || !Array.isArray(data.services)) return;

  const renderDiscoveryResults = (rawQuery) => {
    const query = rawQuery.trim().toLowerCase();

    if (clearBtn) {
      clearBtn.classList.toggle('is-visible', query.length > 0);
    }

    if (!query) {
      resultsPanel.classList.remove('is-open');
      resultsPanel.innerHTML = '';
      return;
    }

    const matches = [];
    data.services.forEach((srv) => {
      const catMatches =
        srv.name.toLowerCase().includes(query) ||
        srv.shortTitle.toLowerCase().includes(query) ||
        srv.shortDesc.toLowerCase().includes(query);

      const matchingSubs = srv.subServices.filter((sub) => sub.name.toLowerCase().includes(query));

      if (catMatches || matchingSubs.length > 0) {
        matches.push({
          service: srv,
          matchedSubs: matchingSubs.length ? matchingSubs : srv.subServices.slice(0, 3)
        });
      }
    });

    resultsPanel.classList.add('is-open');

    if (!matches.length) {
      resultsPanel.innerHTML = `
        <div class="search-empty-state">
          No matching services found for &ldquo;${escapeHtml(rawQuery.trim())}&rdquo;. Try searching
          <strong>AI SEO</strong>, <strong>Google Ads</strong>, <strong>Shopify</strong>,
          <strong>Reels</strong>, <strong>WordPress</strong>, or <strong>Meta Ads</strong>.
        </div>
      `;
      return;
    }

    resultsPanel.innerHTML = `
      <div class="search-results-label">Matching Services (${matches.length})</div>
      <div class="discovery-results-grid">
        ${matches
        .map((m) => {
          const targetUrl =
            m.matchedSubs.length === 1
              ? `${m.service.url}${m.matchedSubs[0].anchor}`
              : m.service.url;
          return `
          <a href="${escapeHtml(targetUrl)}" class="discovery-result-card">
            <div>
              <div class="discovery-result-card__title">${escapeHtml(m.service.name)}</div>
              <div class="discovery-result-card__sub">Includes: ${escapeHtml(m.matchedSubs.map((s) => s.name).slice(0, 3).join(' · '))}</div>
            </div>
            <span class="search-result-item__badge">Explore</span>
          </a>
        `;
        })
        .join('')}
      </div>
    `;
  };

  input.addEventListener('input', () => renderDiscoveryResults(input.value));

  if (clearBtn) {
    clearBtn.addEventListener('click', () => {
      input.value = '';
      renderDiscoveryResults('');
      input.focus();
    });
  }
}

/* --------------------------------------------------------------------------
   5. Full-Width Hero Banner Slider
   -------------------------------------------------------------------------- */
function initHeroSlider() {
  const hero = document.querySelector('.hero');
  const slides = Array.from(document.querySelectorAll('[data-hero-slide]'));
  if (!hero || slides.length <= 1) return;

  const prevBtn = document.getElementById('hero-prev');
  const nextBtn = document.getElementById('hero-next');
  const dots = Array.from(document.querySelectorAll('[data-hero-dot]'));
  const AUTOPLAY_DELAY = 5500;
  const SWIPE_THRESHOLD_PX = 40;
  const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

  let currentIndex = slides.findIndex((slide) => slide.classList.contains('is-active'));
  if (currentIndex < 0) currentIndex = 0;

  let autoplayTimer = null;
  let isHovered = false;
  let isFocused = false;
  let touchStartX = 0;
  let touchStartY = 0;

  const stopAutoplay = () => {
    if (autoplayTimer) {
      clearInterval(autoplayTimer);
      autoplayTimer = null;
    }
  };

  const startAutoplay = () => {
    stopAutoplay();
    if (reducedMotionQuery.matches || document.hidden || isHovered || isFocused) return;
    autoplayTimer = setInterval(() => {
      goToSlide(currentIndex + 1, false);
    }, AUTOPLAY_DELAY);
  };

  const goToSlide = (targetIndex, resetTimer = false) => {
    currentIndex = (targetIndex + slides.length) % slides.length;
    slides.forEach((slide, i) => {
      const active = i === currentIndex;
      slide.classList.toggle('is-active', active);
      slide.setAttribute('aria-hidden', String(!active));
    });
    dots.forEach((dot, i) => {
      const active = i === currentIndex;
      dot.classList.toggle('is-active', active);
      dot.setAttribute('aria-selected', String(active));
    });
    if (resetTimer) startAutoplay();
  };

  if (prevBtn) prevBtn.addEventListener('click', () => goToSlide(currentIndex - 1, true));
  if (nextBtn) nextBtn.addEventListener('click', () => goToSlide(currentIndex + 1, true));

  dots.forEach((dot) => {
    dot.addEventListener('click', () => {
      const idx = Number(dot.getAttribute('data-hero-dot'));
      if (!Number.isNaN(idx)) goToSlide(idx, true);
    });
  });

  hero.addEventListener('mouseenter', () => { isHovered = true; stopAutoplay(); });
  hero.addEventListener('mouseleave', () => { isHovered = false; startAutoplay(); });
  hero.addEventListener('focusin', () => { isFocused = true; stopAutoplay(); });
  hero.addEventListener('focusout', (e) => {
    if (!hero.contains(e.relatedTarget)) {
      isFocused = false;
      startAutoplay();
    }
  });

  hero.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') { e.preventDefault(); goToSlide(currentIndex - 1, true); }
    else if (e.key === 'ArrowRight') { e.preventDefault(); goToSlide(currentIndex + 1, true); }
  });

  hero.addEventListener('touchstart', (e) => {
    const t = e.touches[0];
    if (!t) return;
    touchStartX = t.clientX;
    touchStartY = t.clientY;
  }, { passive: true });

  hero.addEventListener('touchend', (e) => {
    const t = e.changedTouches[0];
    if (!t) return;
    const dx = t.clientX - touchStartX;
    const dy = t.clientY - touchStartY;
    if (Math.abs(dx) > SWIPE_THRESHOLD_PX && Math.abs(dx) > Math.abs(dy)) {
      goToSlide(dx < 0 ? currentIndex + 1 : currentIndex - 1, true);
    }
  }, { passive: true });

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) stopAutoplay();
    else startAutoplay();
  });

  startAutoplay();
}

/* --------------------------------------------------------------------------
   6. FAQ Accordion
   -------------------------------------------------------------------------- */
function initFaqAccordion() {
  const items = Array.from(document.querySelectorAll('#faq-accordion .faq-item'));
  if (!items.length) return;

  items.forEach((item) => {
    const button = item.querySelector('.faq-question');
    if (!button) return;

    button.addEventListener('click', () => {
      const isCurrentlyOpen = item.classList.contains('is-open');

      items.forEach((other) => {
        other.classList.remove('is-open');
        const otherBtn = other.querySelector('.faq-question');
        if (otherBtn) otherBtn.setAttribute('aria-expanded', 'false');
      });

      if (!isCurrentlyOpen) {
        item.classList.add('is-open');
        button.setAttribute('aria-expanded', 'true');
      }
    });
  });
}

/* --------------------------------------------------------------------------
   7. Portfolio Filter Pills
   -------------------------------------------------------------------------- */
function initPortfolioFilters() {
  const filterBtns = Array.from(document.querySelectorAll('[data-filter]'));
  const cards = Array.from(document.querySelectorAll('.portfolio-card[data-category]'));
  if (!filterBtns.length || !cards.length) return;

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const category = btn.getAttribute('data-filter');
      filterBtns.forEach((b) => b.classList.toggle('is-active', b === btn));

      cards.forEach((card) => {
        const match = category === 'all' || card.getAttribute('data-category') === category;
        card.classList.toggle('is-hidden', !match);
      });
    });
  });
}

/* --------------------------------------------------------------------------
   7B. Portfolio Category Media Lightbox (Square Tiles + MP4 Video Player)
   -------------------------------------------------------------------------- */
function initPortfolioLightbox() {
  const triggers = Array.from(document.querySelectorAll('.pf-media-trigger'));
  const modal = document.getElementById('pf-lightbox');
  if (!triggers.length || !modal) return;

  const stage = modal.querySelector('.pf-lightbox__stage');
  const countEl = modal.querySelector('.pf-lightbox__count');
  const closeBtn = modal.querySelector('.pf-lightbox__close');
  const prevBtn = modal.querySelector('.pf-lightbox__nav--prev');
  const nextBtn = modal.querySelector('.pf-lightbox__nav--next');

  let activeIndex = 0;
  let lastFocused = null;

  const stopPlayback = () => {
    const vid = stage.querySelector('video');
    if (vid) {
      vid.pause();
      vid.innerHTML = '';
      vid.removeAttribute('src');
      vid.load();
    }
  };

  const renderSlide = (index) => {
    if (!triggers.length) return;
    activeIndex = (index + triggers.length) % triggers.length;
    const trigger = triggers[activeIndex];
    const mediaType = trigger.getAttribute('data-media-type') || 'image';
    const mediaSrc = trigger.getAttribute('data-media-src') || '';
    const videoSrc = trigger.getAttribute('data-video-src') || '';
    const mediaAlt = trigger.getAttribute('aria-label') || 'Portfolio media preview';

    stopPlayback();

    const existingContent = stage.querySelector('.pf-lightbox__media-wrap');
    if (existingContent) existingContent.remove();

    const wrap = document.createElement('div');
    wrap.className = 'pf-lightbox__media-wrap';

    if (mediaType === 'video' && videoSrc) {
      const video = document.createElement('video');
      video.className = 'pf-lightbox__video';
      video.controls = true;
      video.autoplay = true;
      video.muted = false;
      video.playsInline = true;
      video.preload = 'metadata';

      const source = document.createElement('source');
      source.src = videoSrc;
      source.type = 'video/mp4';
      video.appendChild(source);

      wrap.appendChild(video);
      const playPromise = video.play();
      if (playPromise && typeof playPromise.catch === 'function') {
        playPromise.catch(() => {});
      }
    } else if (mediaSrc) {
      const img = document.createElement('img');
      img.className = 'pf-lightbox__img';
      img.src = mediaSrc;
      img.alt = mediaAlt;
      wrap.appendChild(img);
    }

    stage.insertBefore(wrap, prevBtn || null);
    if (countEl) countEl.textContent = `${activeIndex + 1} / ${triggers.length}`;
  };

  const openModal = (trigger) => {
    lastFocused = document.activeElement;
    const idx = Math.max(0, triggers.indexOf(trigger));
    renderSlide(idx);
    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    if (closeBtn) setTimeout(() => closeBtn.focus(), 40);
  };

  const closeModal = () => {
    if (!modal.classList.contains('is-open')) return;
    stopPlayback();
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if (lastFocused && typeof lastFocused.focus === 'function') lastFocused.focus();
  };

  triggers.forEach((btn) => {
    btn.addEventListener('click', () => openModal(btn));
  });

  if (closeBtn) closeBtn.addEventListener('click', closeModal);
  if (prevBtn) prevBtn.addEventListener('click', () => renderSlide(activeIndex - 1));
  if (nextBtn) nextBtn.addEventListener('click', () => renderSlide(activeIndex + 1));

  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });

  document.addEventListener('keydown', (e) => {
    if (!modal.classList.contains('is-open')) return;
    if (e.key === 'Escape') closeModal();
    else if (e.key === 'ArrowLeft') renderSlide(activeIndex - 1);
    else if (e.key === 'ArrowRight') renderSlide(activeIndex + 1);
  });
}

/* --------------------------------------------------------------------------
   8. Enquiry / Quote Form Validation & WhatsApp Brief Routing
   -------------------------------------------------------------------------- */
function initContactForm() {
  const forms = Array.from(document.querySelectorAll('[data-enquiry-form], #contact-form'));
  if (!forms.length) return;

  const urlService = new URLSearchParams(window.location.search).get('service');

  forms.forEach((form) => {
    const serviceSelect = form.querySelector('select[name="service"]');
    if (serviceSelect && urlService) {
      const matchOption = Array.from(serviceSelect.options).find(
        (opt) => opt.value.toLowerCase().includes(urlService.toLowerCase())
      );
      if (matchOption) serviceSelect.value = matchOption.value;
    }

    const statusBox = form.querySelector('.form-status');
    const submitBtn = form.querySelector('button[type="submit"]');

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      if (statusBox) {
        statusBox.className = 'form-status';
        statusBox.innerHTML = '';
      }

      const nameEl = form.querySelector('input[name="name"]');
      const phoneEl = form.querySelector('input[name="phone"]');
      const emailEl = form.querySelector('input[name="email"]');
      const msgEl = form.querySelector('textarea[name="message"]');
      const honeyEl = form.querySelector('input[name="website"]');

      const nameVal = nameEl ? nameEl.value.trim() : '';
      const phoneVal = phoneEl ? phoneEl.value.trim() : '';
      const emailVal = emailEl ? emailEl.value.trim() : '';
      const serviceVal = serviceSelect ? serviceSelect.value : 'Digital Marketing Enquiry';
      const msgVal = msgEl ? msgEl.value.trim() : '';
      const honeyVal = honeyEl ? honeyEl.value.trim() : '';

      let hasError = false;
      if (nameEl && nameVal.length < 2) {
        nameEl.classList.add('is-invalid');
        hasError = true;
      } else if (nameEl) {
        nameEl.classList.remove('is-invalid');
      }

      if (phoneEl && !/^[+\d][\d\s().-]{7,20}$/.test(phoneVal)) {
        phoneEl.classList.add('is-invalid');
        hasError = true;
      } else if (phoneEl) {
        phoneEl.classList.remove('is-invalid');
      }

      if (emailEl && emailVal && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(emailVal)) {
        emailEl.classList.add('is-invalid');
        hasError = true;
      } else if (emailEl) {
        emailEl.classList.remove('is-invalid');
      }

      if (hasError) {
        if (statusBox) {
          statusBox.classList.add('is-error');
          statusBox.innerHTML = `<i data-lucide="alert-circle" aria-hidden="true"></i><span>Please enter a valid name and phone/WhatsApp number before submitting.</span>`;
          if (window.lucide) window.lucide.createIcons();
        }
        return;
      }

      const waMessage =
        `Hello Smart Digital Wings,%0A%0A` +
        `Name: ${encodeURIComponent(nameVal)}%0A` +
        `Phone: ${encodeURIComponent(phoneVal)}%0A` +
        (emailVal ? `Email: ${encodeURIComponent(emailVal)}%0A` : '') +
        `Service Interest: ${encodeURIComponent(serviceVal)}%0A` +
        (msgVal ? `Project Details: ${encodeURIComponent(msgVal)}` : '');

      const actionUrl = form.getAttribute('action') || resolveSiteUrl('send-enquiry.php');
      const payload = new FormData();
      payload.append('name', nameVal);
      payload.append('phone', phoneVal);
      payload.append('email', emailVal);
      payload.append('service', serviceVal);
      payload.append('message', msgVal);
      payload.append('website', honeyVal);

      if (submitBtn) submitBtn.disabled = true;

      let sentOverPhp = false;
      try {
        if (window.location.protocol.startsWith('http')) {
          const resp = await fetch(actionUrl, {
            method: 'POST',
            headers: {
              Accept: 'application/json',
              'X-Requested-With': 'XMLHttpRequest',
            },
            body: payload,
          });
          const data = await resp.json().catch(() => null);
          if (resp.ok && data && data.ok) {
            sentOverPhp = Boolean(data.mailSent);
          } else if (resp.status >= 400 && data && data.message) {
            if (statusBox) {
              statusBox.classList.add('is-error');
              statusBox.innerHTML = `<i data-lucide="alert-circle" aria-hidden="true"></i><span>${escapeHtml(data.message)}</span>`;
              if (window.lucide) window.lucide.createIcons();
            }
            if (submitBtn) submitBtn.disabled = false;
            return;
          }
        }
      } catch (_) {
        // Fallback smoothly to WhatsApp / direct email prompt if PHP endpoint is unavailable
      } finally {
        if (submitBtn) submitBtn.disabled = false;
      }

      if (statusBox) {
        statusBox.classList.add('is-success');
        const confirmLead = sentOverPhp
          ? `Thank you, ${escapeHtml(nameVal)}. Your enquiry for <strong>${escapeHtml(serviceVal)}</strong> has been sent to our team.`
          : `Thank you, ${escapeHtml(nameVal)}. Your brief for <strong>${escapeHtml(serviceVal)}</strong> is ready.`;
        statusBox.innerHTML = `<i data-lucide="check-circle-2" aria-hidden="true"></i><span>${confirmLead} Need a faster reply? <a href="https://wa.me/917017281826?text=${waMessage}" target="_blank" rel="noopener noreferrer" style="text-decoration:underline;font-weight:700;">Open WhatsApp</a> or email <a href="mailto:smartdigitalwings@gmail.com" style="text-decoration:underline;font-weight:700;">smartdigitalwings@gmail.com</a>.</span>`;
        if (window.lucide) window.lucide.createIcons();
      }
      form.reset();
    });
  });
}

/* --------------------------------------------------------------------------
   9. Scroll Reveal Observer
   -------------------------------------------------------------------------- */
function initScrollReveal() {
  const targets = document.querySelectorAll('.reveal');
  if (!targets.length) return;

  if (!('IntersectionObserver' in window)) {
    targets.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.08, rootMargin: '0px 0px -24px 0px' }
  );

  targets.forEach((el) => observer.observe(el));
}

/* --------------------------------------------------------------------------
   10. Orbital Constellation Showcases (#tech-universe-orbit & #why-orbit)
   -------------------------------------------------------------------------- */
function initOrbitalShowcase({
  orbitId,
  readoutId,
  tagId,
  titleId,
  descId,
  linkId,
  nodeSelector,
  spokeSelector,
  tagAttr,
  tagSuffix,
  mobileBreakpoint
}) {
  const orbit = document.getElementById(orbitId);
  const readout = document.getElementById(readoutId);
  const tagEl = document.getElementById(tagId);
  const titleEl = document.getElementById(titleId);
  const descEl = document.getElementById(descId);
  const linkEl = linkId ? document.getElementById(linkId) : null;
  if (!orbit || !readout || !tagEl || !titleEl || !descEl) return;

  const nodes = Array.from(orbit.querySelectorAll(nodeSelector));
  const spokes = Array.from(orbit.querySelectorAll(spokeSelector));
  if (!nodes.length) return;

  const defaultNode = orbit.querySelector('[data-default="true"]') || nodes[0];
  let currentNode = null;
  let animRafId = 0;

  const activateNode = (node, animateText = true) => {
    if (!node || currentNode === node) return;
    currentNode = node;

    const id = node.getAttribute('data-pillar');
    const tagVal = node.getAttribute(tagAttr) || '';
    const title = node.getAttribute('data-title') || '';
    const desc = node.getAttribute('data-desc') || '';
    const href = node.getAttribute('data-href') || '';

    nodes.forEach((item) => {
      const isMatch = item === node;
      item.classList.toggle('is-active', isMatch);
      item.setAttribute('aria-expanded', String(isMatch));
    });
    spokes.forEach((spoke) => {
      spoke.classList.toggle('is-active', spoke.getAttribute('data-spoke') === id);
    });

    if (animRafId) cancelAnimationFrame(animRafId);
    if (animateText) {
      readout.classList.add('is-updating');
    }

    tagEl.textContent = tagSuffix ? `${tagVal}${tagSuffix}` : tagVal;
    titleEl.textContent = title;
    descEl.textContent = desc;
    if (linkEl && href) {
      linkEl.setAttribute('href', href);
    }

    if (animateText) {
      animRafId = requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          readout.classList.remove('is-updating');
        });
      });
    }
  };

  activateNode(defaultNode, false);

  nodes.forEach((node) => {
    node.addEventListener('mouseenter', () => {
      if (window.matchMedia('(hover: hover)').matches) {
        activateNode(node, true);
      }
    });

    node.addEventListener('focus', () => activateNode(node, true));

    node.addEventListener('click', () => {
      const wasActive = node.classList.contains('is-active');
      if ((window.innerWidth <= mobileBreakpoint || !window.matchMedia('(hover: hover)').matches) && wasActive && node !== defaultNode) {
        activateNode(defaultNode, true);
      } else {
        activateNode(node, true);
      }
    });
  });

  orbit.addEventListener('mouseleave', () => {
    if (window.matchMedia('(hover: hover)').matches) {
      activateNode(defaultNode, true);
      if (orbit.contains(document.activeElement)) {
        document.activeElement.blur();
      }
    }
  });

  document.addEventListener('click', (e) => {
    if (!e.target.closest(`#${orbitId} ${nodeSelector}`)) {
      activateNode(defaultNode, true);
    }
  });
}

function initTechCardsInteraction() {
  initOrbitalShowcase({
    orbitId: 'tech-universe-orbit',
    readoutId: 'tech-universe-readout',
    tagId: 'tech-readout-tag',
    titleId: 'tech-readout-title',
    descId: 'tech-readout-desc',
    linkId: 'tech-readout-link',
    nodeSelector: '.tech-orbit__node',
    spokeSelector: '.tech-orbit__spoke',
    tagAttr: 'data-tag',
    tagSuffix: '',
    mobileBreakpoint: 640
  });

}

/* ==========================================================================
   11. Client Testimonials Horizontal Slider
   ==========================================================================
   EDITABLE CLIENT TESTIMONIALS DATA STRUCTURE (4 SLIDES)
   Replace each placeholder entry below with genuine client feedback, names,
   designations, companies, and client portrait image paths (`photo`).
   Leaving `photo: ""` renders the clean light-grey user portrait placeholder.
   ========================================================================== */
window.SDW_TESTIMONIALS = [
  {
    quote:
      'Client testimonial placeholder #1 — replace this copy with verified feedback from a brand partner highlighting campaign strategy and growth with Smart Digital Wings.',
    name: 'Client Name (Placeholder 1)',
    designation: 'Designation',
    company: 'Company / Brand Name',
    photo: 'assets/img/testimonials/client-1.jpg',
    rating: 5,
    verifiedLabel: 'Verified Client'
  },
  {
    quote:
      'Client testimonial placeholder #2 — add genuine client remarks covering search engine visibility, lead quality, and transparent reporting.',
    name: 'Client Name (Placeholder 2)',
    designation: 'Designation',
    company: 'Company / Brand Name',
    photo: 'assets/img/testimonials/client-2.jpg',
    rating: 5,
    verifiedLabel: 'Verified Client'
  },
  {
    quote:
      'Client testimonial placeholder #3 — replace with verified client commentary on social media management, creative production, or branding execution.',
    name: 'Client Name (Placeholder 3)',
    designation: 'Designation',
    company: 'Company / Brand Name',
    photo: 'assets/img/testimonials/client-3.jpg',
    rating: 5,
    verifiedLabel: 'Verified Client'
  },
  {
    quote:
      'Client testimonial placeholder #4 — add a genuine review covering website engineering, conversion performance, or eCommerce growth.',
    name: 'Client Name (Placeholder 4)',
    designation: 'Designation',
    company: 'Company / Brand Name',
    photo: 'assets/img/testimonials/client-4.jpg',
    rating: 5,
    verifiedLabel: 'Verified Client'
  }
];

function initClientTestimonials() {
  const viewport = document.getElementById('tm-slide-viewport');
  const cardShell = document.querySelector('#client-testimonials .tm-card-shell');
  const prevBtn = document.querySelector('#client-testimonials [data-tm-prev]');
  const nextBtn = document.querySelector('#client-testimonials [data-tm-next]');
  const dotsWrap = document.getElementById('tm-slider-dots');
  if (!viewport || !cardShell) return;

  const counterCurrent = document.getElementById('tm-counter-current');
  const counterTotal = document.getElementById('tm-counter-total');

  const AUTOPLAY_MS = 5500;
  const RESUME_DELAY_MS = 6500;
  let autoplayId = null;
  let resumeTimerId = null;
  let isHoveredOrFocused = false;
  let currentIndex = 0;

  const escapeHtml = (str) =>
    String(str ?? '').replace(/[&<>"']/g, (ch) => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;'
    }[ch]));

  const renderStars = (count = 5) => {
    const safeCount = Math.max(1, Math.min(5, Number(count) || 5));
    const starSvg =
      '<svg class="tm-star" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">' +
      '<path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.17 3.602a1 1 0 0 0 .95.69h3.788c.969 0 1.371 1.24.588 1.81l-3.065 2.226a1 1 0 0 0-.364 1.118l1.17 3.602c.3.921-.755 1.688-1.539 1.118l-3.065-2.226a1 1 0 0 0-1.176 0l-3.065 2.226c-.783.57-1.838-.197-1.539-1.118l1.17-3.602a1 1 0 0 0-.364-1.118L2.55 9.029c-.783-.57-.38-1.81.588-1.81h3.788a1 1 0 0 0 .95-.69l1.173-3.602Z" />' +
      '</svg>';
    return `<div class="tm-stars" aria-label="${safeCount} out of 5 stars">${starSvg.repeat(safeCount)}</div>`;
  };

  const verifiedIcon =
    '<svg class="tm-verified-badge__icon" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">' +
    '<path fill-rule="evenodd" d="M10 18a8 8 0 1 0 0-16 8 8 0 0 0 0 16Zm3.707-9.293a1 1 0 0 0-1.414-1.414L9 10.586 7.707 9.293a1 1 0 0 0-1.414 1.414l2 2a1 1 0 0 0 1.414 0l4-4Z" clip-rule="evenodd" />' +
    '</svg>';

  const quoteIcon =
    '<span class="tm-quote-icon" aria-hidden="true"><svg viewBox="0 0 36 28" fill="currentColor">' +
    '<path d="M14.4 0C6.4 2.8 1.2 9.6 1.2 18.2 1.2 24 5 28 9.8 28c4.4 0 7.6-3.2 7.6-7.4 0-4-3-6.8-6.6-6.8-.8 0-1.8.2-2.4.5.7-4.5 3.6-8.4 7.8-10.3L14.4 0Zm19.2 0c-8 2.8-13.2 9.6-13.2 18.2 0 5.8 3.8 9.8 8.6 9.8 4.4 0 7.6-3.2 7.6-7.4 0-4-3-6.8-6.6-6.8-.8 0-1.8.2-2.4.5.7-4.5 3.6-8.4 7.8-10.3L33.6 0Z" />' +
    '</svg></span>';

  const placeholderSilhouette =
    '<svg class="tm-portrait-silhouette" viewBox="0 0 120 140" fill="none" aria-hidden="true">' +
    '<circle cx="60" cy="48" r="21" stroke="currentColor" stroke-width="2.4" />' +
    '<path d="M22 120c0-20 17-34 38-34s38 14 38 34" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" />' +
    '</svg>';

  const getItems = () =>
    Array.isArray(window.SDW_TESTIMONIALS)
      ? window.SDW_TESTIMONIALS.filter(
          (item) => item && item.quote && item.name && (item.company || item.designation)
        )
      : [];

  const stopAutoplay = () => {
    if (autoplayId) {
      window.clearInterval(autoplayId);
      autoplayId = null;
    }
  };

  const clearResumeTimer = () => {
    if (resumeTimerId) {
      window.clearTimeout(resumeTimerId);
      resumeTimerId = null;
    }
  };

  const startAutoplay = () => {
    stopAutoplay();
    const items = getItems();
    if (items.length <= 1 || isHoveredOrFocused) return;
    autoplayId = window.setInterval(() => {
      renderSlide(getItems(), currentIndex + 1);
    }, AUTOPLAY_MS);
  };

  const pauseAndScheduleResume = () => {
    stopAutoplay();
    clearResumeTimer();
    if (!isHoveredOrFocused) {
      resumeTimerId = window.setTimeout(() => {
        if (!isHoveredOrFocused) startAutoplay();
      }, RESUME_DELAY_MS);
    }
  };

  const renderSlide = (items, index) => {
    if (items.length === 0) return;

    const total = items.length;
    currentIndex = ((index % total) + total) % total;
    const item = items[currentIndex];
    const safeName = escapeHtml(item.name);
    const safeQuote = escapeHtml(item.quote).replace(/^[\u201C"]|[\u201D"]$/g, '');
    const verifiedText = escapeHtml(item.verifiedLabel || 'Verified Client');
    const roleLine = [item.designation, item.company].filter(Boolean).map(escapeHtml).join(' \u00B7 ');

    if (counterCurrent) {
      counterCurrent.textContent = String(currentIndex + 1).padStart(2, '0');
    }
    if (counterTotal) {
      counterTotal.textContent = String(total).padStart(2, '0');
    }

    const portraitMarkup = item.photo
      ? `<img class="tm-portrait-img" src="${escapeHtml(item.photo)}" alt="${safeName}" onerror="this.style.display='none';this.nextElementSibling.style.display='block';" /><span style="display:none">${placeholderSilhouette}</span>`
      : placeholderSilhouette;

    viewport.innerHTML = `
      <article class="tm-slide-grid is-active">
        <div class="tm-portrait-col">
          <div class="tm-portrait-stage">
            <div class="tm-portrait-frame">
              ${portraitMarkup}
            </div>
            <div class="tm-verified-badge">
              ${verifiedIcon}
              <span>${verifiedText}</span>
            </div>
          </div>
        </div>

        <div class="tm-content-col">
          <div class="tm-content-top">
            <div class="tm-rating-group">
              ${renderStars(item.rating || 5)}
              <span class="tm-rating-label">VERIFIED PARTNERSHIP</span>
            </div>
            ${quoteIcon}
          </div>
          <div class="tm-quote-wrap">
            <blockquote class="tm-quote">&ldquo;${safeQuote}&rdquo;</blockquote>
          </div>
          <div class="tm-author-row">
            <span class="tm-gold-divider" aria-hidden="true"></span>
            <div class="tm-author-meta">
              <p class="tm-author-name">${safeName}</p>
              <p class="tm-author-role">${roleLine}</p>
            </div>
          </div>
        </div>
      </article>
    `;

    if (dotsWrap) {
      dotsWrap.innerHTML = items
        .map(
          (_, idx) =>
            `<button type="button" class="tm-dot${idx === currentIndex ? ' is-active' : ''}" data-tm-dot="${idx}" aria-label="Show testimonial ${idx + 1}"${idx === currentIndex ? ' aria-current="true"' : ''}></button>`
        )
        .join('');

      dotsWrap.querySelectorAll('[data-tm-dot]').forEach((dot) => {
        dot.addEventListener('click', () => {
          renderSlide(getItems(), Number(dot.getAttribute('data-tm-dot')));
          pauseAndScheduleResume();
        });
      });
    }

    const single = total <= 1;
    if (prevBtn) prevBtn.disabled = single;
    if (nextBtn) nextBtn.disabled = single;
  };

  const renderTestimonials = () => {
    stopAutoplay();
    clearResumeTimer();
    currentIndex = 0;

    const items = getItems();
    items.forEach((item) => {
      if (item.photo) {
        const img = new Image();
        img.src = item.photo;
      }
    });
    renderSlide(items, 0);

    if (prevBtn) {
      prevBtn.onclick = () => {
        const list = getItems();
        if (list.length <= 1) return;
        renderSlide(list, currentIndex - 1);
        pauseAndScheduleResume();
      };
    }

    if (nextBtn) {
      nextBtn.onclick = () => {
        const list = getItems();
        if (list.length <= 1) return;
        renderSlide(list, currentIndex + 1);
        pauseAndScheduleResume();
      };
    }

    startAutoplay();
  };

  cardShell.addEventListener('mouseenter', () => {
    isHoveredOrFocused = true;
    stopAutoplay();
    clearResumeTimer();
  });

  cardShell.addEventListener('mouseleave', () => {
    isHoveredOrFocused = false;
    startAutoplay();
  });

  cardShell.addEventListener('focusin', () => {
    isHoveredOrFocused = true;
    stopAutoplay();
    clearResumeTimer();
  });

  cardShell.addEventListener('focusout', (ev) => {
    if (!cardShell.contains(ev.relatedTarget)) {
      isHoveredOrFocused = false;
      startAutoplay();
    }
  });

  let touchStartX = 0;
  cardShell.addEventListener(
    'touchstart',
    (ev) => {
      touchStartX = ev.changedTouches[0]?.clientX || 0;
      stopAutoplay();
      clearResumeTimer();
    },
    { passive: true }
  );
  cardShell.addEventListener(
    'touchend',
    (ev) => {
      const list = getItems();
      if (list.length <= 1) return;
      const dx = (ev.changedTouches[0]?.clientX || 0) - touchStartX;
      if (Math.abs(dx) > 40) {
        renderSlide(list, dx < 0 ? currentIndex + 1 : currentIndex - 1);
      }
      pauseAndScheduleResume();
    },
    { passive: true }
  );

  window.SDW_RENDER_TESTIMONIALS = renderTestimonials;
  renderTestimonials();
}

/* ==========================================================================
   12. Industries We Serve Infinite Photo Carousel
   ========================================================================== */
function initIndustriesSlider() {
  const section = document.getElementById('industries-we-serve');
  const carousel = document.getElementById('ind-carousel');
  const track = document.getElementById('ind-track');
  const dotsWrap = document.getElementById('ind-dots');
  const prevBtn = section ? section.querySelector('[data-ind-prev]') : null;
  const nextBtn = section ? section.querySelector('[data-ind-next]') : null;
  if (!section || !carousel || !track) return;

  const originalCards = Array.from(track.querySelectorAll('.ind-card'));
  const total = originalCards.length;
  if (!total) return;

  const CLONE_COUNT = 4;
  const AUTOPLAY_MS = 3500;
  const RESUME_DELAY_MS = 5000;

  // Build leading tail clones and trailing head clones for seamless bidirectional wrap
  const headClones = originalCards.slice(0, CLONE_COUNT).map((card) => {
    const clone = card.cloneNode(true);
    clone.setAttribute('aria-hidden', 'true');
    return clone;
  });
  const tailClones = originalCards.slice(-CLONE_COUNT).map((card) => {
    const clone = card.cloneNode(true);
    clone.setAttribute('aria-hidden', 'true');
    return clone;
  });

  tailClones.forEach((clone) => track.insertBefore(clone, track.firstChild));
  headClones.forEach((clone) => track.appendChild(clone));

  const allCards = Array.from(track.querySelectorAll('.ind-card'));
  let trackIndex = CLONE_COUNT;
  let autoplayId = null;
  let resumeTimerId = null;
  let isHoveredOrFocused = false;
  let isTransitioning = false;

  if (dotsWrap) {
    dotsWrap.innerHTML = originalCards
      .map(
        (_, idx) =>
          `<button type="button" class="ind-dot${idx === 0 ? ' is-active' : ''}" data-ind-dot="${idx}" aria-label="Show industry ${idx + 1}"${idx === 0 ? ' aria-current="true"' : ''}></button>`
      )
      .join('');
  }

  const updateDots = () => {
    if (!dotsWrap) return;
    const realIndex = (((trackIndex - CLONE_COUNT) % total) + total) % total;
    dotsWrap.querySelectorAll('.ind-dot').forEach((dot, idx) => {
      const active = idx === realIndex;
      dot.classList.toggle('is-active', active);
      dot.setAttribute('aria-current', active ? 'true' : 'false');
    });
  };

  const applyTransform = (animate = true) => {
    const firstCard = allCards[0];
    if (!firstCard) return;
    const trackStyle = getComputedStyle(track);
    const gap = parseFloat(trackStyle.columnGap || trackStyle.gap || '20') || 20;
    const step = firstCard.getBoundingClientRect().width + gap;
    if (!animate) {
      track.classList.add('is-instant');
    } else {
      track.classList.remove('is-instant');
    }
    track.style.transform = `translate3d(${-trackIndex * step}px, 0, 0)`;
    if (!animate) {
      void track.offsetWidth;
      track.classList.remove('is-instant');
    }
    updateDots();
  };

  const normalizeIndex = () => {
    if (trackIndex >= CLONE_COUNT + total) {
      trackIndex -= total;
      applyTransform(false);
    } else if (trackIndex < CLONE_COUNT) {
      trackIndex += total;
      applyTransform(false);
    }
    isTransitioning = false;
  };

  const goTo = (nextTrackIndex) => {
    if (isTransitioning) {
      normalizeIndex();
    }
    isTransitioning = true;
    trackIndex = nextTrackIndex;
    applyTransform(true);
  };

  track.addEventListener('transitionend', (ev) => {
    if (ev.target === track && ev.propertyName === 'transform') {
      normalizeIndex();
    }
  });

  const stopAutoplay = () => {
    if (autoplayId) {
      window.clearInterval(autoplayId);
      autoplayId = null;
    }
  };

  const clearResumeTimer = () => {
    if (resumeTimerId) {
      window.clearTimeout(resumeTimerId);
      resumeTimerId = null;
    }
  };

  const startAutoplay = () => {
    stopAutoplay();
    if (isHoveredOrFocused) return;
    autoplayId = window.setInterval(() => {
      goTo(trackIndex + 1);
    }, AUTOPLAY_MS);
  };

  const pauseAndScheduleResume = () => {
    stopAutoplay();
    clearResumeTimer();
    if (!isHoveredOrFocused) {
      resumeTimerId = window.setTimeout(() => {
        if (!isHoveredOrFocused) startAutoplay();
      }, RESUME_DELAY_MS);
    }
  };

  if (prevBtn) {
    prevBtn.addEventListener('click', () => {
      goTo(trackIndex - 1);
      pauseAndScheduleResume();
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      goTo(trackIndex + 1);
      pauseAndScheduleResume();
    });
  }

  if (dotsWrap) {
    dotsWrap.querySelectorAll('[data-ind-dot]').forEach((dot) => {
      dot.addEventListener('click', () => {
        const idx = Number(dot.getAttribute('data-ind-dot'));
        goTo(CLONE_COUNT + idx);
        pauseAndScheduleResume();
      });
    });
  }

  carousel.addEventListener('mouseenter', () => {
    isHoveredOrFocused = true;
    stopAutoplay();
    clearResumeTimer();
  });

  carousel.addEventListener('mouseleave', () => {
    isHoveredOrFocused = false;
    startAutoplay();
  });

  carousel.addEventListener('focusin', () => {
    isHoveredOrFocused = true;
    stopAutoplay();
    clearResumeTimer();
  });

  carousel.addEventListener('focusout', (ev) => {
    if (!carousel.contains(ev.relatedTarget)) {
      isHoveredOrFocused = false;
      startAutoplay();
    }
  });

  let touchStartX = 0;
  let touchStartY = 0;
  carousel.addEventListener(
    'touchstart',
    (ev) => {
      touchStartX = ev.changedTouches[0]?.clientX || 0;
      touchStartY = ev.changedTouches[0]?.clientY || 0;
      stopAutoplay();
      clearResumeTimer();
    },
    { passive: true }
  );

  carousel.addEventListener(
    'touchend',
    (ev) => {
      const dx = (ev.changedTouches[0]?.clientX || 0) - touchStartX;
      const dy = (ev.changedTouches[0]?.clientY || 0) - touchStartY;
      if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) {
        goTo(dx < 0 ? trackIndex + 1 : trackIndex - 1);
      }
      pauseAndScheduleResume();
    },
    { passive: true }
  );

  let resizeTimer;
  window.addEventListener('resize', () => {
    window.clearTimeout(resizeTimer);
    resizeTimer = window.setTimeout(() => applyTransform(false), 80);
  });

  applyTransform(false);
  startAutoplay();
}

/* Section 13: Dark Interactive Service Experience replaced with direct page links */
