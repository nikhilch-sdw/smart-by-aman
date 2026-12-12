/* ==========================================================================
   Smart Digital Wings — Reusable Portfolio Catalogue Controller
   Powers category sidebars, responsive slide-out drawers & scoped previews
   ========================================================================== */

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initPortfolioCataloguePage);
} else {
  initPortfolioCataloguePage();
}
window.addEventListener('load', () => {
  if (window.lucide && typeof window.lucide.createIcons === 'function') {
    window.lucide.createIcons();
  }
});

function initPortfolioCataloguePage() {
  const dataEl = document.getElementById('sm-catalogue-data');
  const rootEl = document.getElementById('sm-catalogue-root');
  const gridEl = document.getElementById('sm-catalogue-grid');
  if (!dataEl || !rootEl || !gridEl) return;

  let catalogueData = {};
  try {
    catalogueData = JSON.parse(dataEl.textContent || '{}');
  } catch (err) {
    return;
  }

  const catKeys = Object.keys(catalogueData);
  if (!catKeys.length) return;

  const titleEl = document.getElementById('sm-active-title');
  const descEl = document.getElementById('sm-active-desc');
  const eyebrowEl = document.getElementById('sm-active-eyebrow');
  const countEl = document.getElementById('sm-active-count');
  const sidebarEl = document.getElementById('sm-sidebar');
  const backdropEl = document.getElementById('sm-drawer-backdrop');
  const openDrawerBtn = document.getElementById('sm-drawer-open');
  const closeDrawerBtn = document.getElementById('sm-drawer-close');
  const sidebarButtons = Array.from(document.querySelectorAll('.sm-cat-btn[data-category]'));
  const mobilePillButtons = Array.from(document.querySelectorAll('.sm-mobile-pill[data-category]'));

  const modal = document.getElementById('pf-lightbox');
  const stage = modal ? modal.querySelector('.pf-lightbox__stage') : null;
  const lbTitleEl = modal ? modal.querySelector('.pf-lightbox__title') : null;
  const lbCountEl = modal ? modal.querySelector('.pf-lightbox__count') : null;
  const closeBtn = modal ? modal.querySelector('.pf-lightbox__close') : null;
  const prevBtn = modal ? modal.querySelector('.pf-lightbox__nav--prev') : null;
  const nextBtn = modal ? modal.querySelector('.pf-lightbox__nav--next') : null;

  let currentCat = catKeys[0];
  let activeItems = [];
  let activeSlideIdx = 0;
  let lastFocused = null;

  const escapeStr = (s) =>
    String(s || '').replace(/[&<>"']/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));

  const setDrawerOpen = (open) => {
    if (!sidebarEl) return;
    sidebarEl.classList.toggle('is-open', open);
    sidebarEl.setAttribute('aria-hidden', window.innerWidth <= 991 ? String(!open) : 'false');
    if (backdropEl) backdropEl.classList.toggle('is-open', open);
    if (openDrawerBtn) openDrawerBtn.setAttribute('aria-expanded', String(open));
    document.body.style.overflow = open ? 'hidden' : '';
  };

  if (openDrawerBtn) openDrawerBtn.addEventListener('click', () => setDrawerOpen(true));
  if (closeDrawerBtn) closeDrawerBtn.addEventListener('click', () => setDrawerOpen(false));
  if (backdropEl) backdropEl.addEventListener('click', () => setDrawerOpen(false));

  const renderLightboxSlide = (index) => {
    if (!stage || !activeItems.length) return;
    activeSlideIdx = (index + activeItems.length) % activeItems.length;
    const item = activeItems[activeSlideIdx];

    const prevWrap = stage.querySelector('.pf-lightbox__media-wrap');
    if (prevWrap) prevWrap.remove();

    const wrap = document.createElement('div');
    wrap.className = 'pf-lightbox__media-wrap';

    const img = document.createElement('img');
    img.className = 'pf-lightbox__img';
    img.src = item.src;
    img.alt = item.title;
    wrap.appendChild(img);

    stage.insertBefore(wrap, prevBtn || null);
    if (lbTitleEl) lbTitleEl.textContent = item.title;
    if (lbCountEl) lbCountEl.textContent = `${activeSlideIdx + 1} / ${activeItems.length}`;
  };

  const openLightbox = (idx, triggerEl) => {
    if (!modal || !activeItems.length) return;
    lastFocused = triggerEl || document.activeElement;
    renderLightboxSlide(idx);
    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    if (closeBtn) setTimeout(() => closeBtn.focus(), 40);
  };

  const closeLightbox = () => {
    if (!modal || !modal.classList.contains('is-open')) return;
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if (lastFocused && typeof lastFocused.focus === 'function') lastFocused.focus();
  };

  if (closeBtn) closeBtn.addEventListener('click', closeLightbox);
  if (prevBtn) prevBtn.addEventListener('click', () => renderLightboxSlide(activeSlideIdx - 1));
  if (nextBtn) nextBtn.addEventListener('click', () => renderLightboxSlide(activeSlideIdx + 1));
  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeLightbox();
    });
  }

  document.addEventListener('keydown', (e) => {
    if (modal && modal.classList.contains('is-open')) {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') renderLightboxSlide(activeSlideIdx - 1);
      if (e.key === 'ArrowRight') renderLightboxSlide(activeSlideIdx + 1);
      return;
    }
    if (e.key === 'Escape' && sidebarEl && sidebarEl.classList.contains('is-open')) {
      setDrawerOpen(false);
    }
  });

  const renderCategory = (catKey, updateHash = false) => {
    const category = catalogueData[catKey] || catalogueData[catKeys[0]];
    currentCat = catalogueData[catKey] ? catKey : catKeys[0];
    activeItems = category.items || [];

    if (eyebrowEl && category.code) eyebrowEl.textContent = category.code;
    if (titleEl) titleEl.textContent = category.name;
    if (descEl) descEl.textContent = category.desc;
    if (countEl) {
      const noun = activeItems.length === 1 ? 'Project' : 'Projects';
      countEl.textContent = `${activeItems.length} ${noun}`;
    }

    sidebarButtons.forEach((btn) => {
      const isMatch = btn.getAttribute('data-category') === currentCat;
      btn.classList.toggle('is-active', isMatch);
      btn.setAttribute('aria-current', isMatch ? 'true' : 'false');
    });

    mobilePillButtons.forEach((btn) => {
      const isMatch = btn.getAttribute('data-category') === currentCat;
      btn.classList.toggle('is-active', isMatch);
      btn.setAttribute('aria-pressed', String(isMatch));
    });

    gridEl.innerHTML = activeItems
      .map((item, idx) => {
        const mediaCls = [
          'sm-cat-card__media',
          item.fit === 'contain' ? 'sm-cat-card__media--contained' : 'sm-cat-card__media--cover',
          item.surface === 'light' ? 'sm-cat-card__media--light' : '',
          item.surface === 'dark' ? 'sm-cat-card__media--dark' : ''
        ]
          .filter(Boolean)
          .join(' ');

        const isLink = typeof item.href === 'string' && item.href.length > 0;
        const iconName = isLink ? 'link-2' : 'maximize-2';
        const innerMarkup = `
          <div class="${mediaCls}">
            <img src="${escapeStr(item.src)}" alt="${escapeStr(item.alt || item.title)}" loading="lazy" width="1000" height="1000" />
            <span class="sm-cat-card__zoom" aria-hidden="true"><i data-lucide="${iconName}" width="15" height="15"></i></span>
          </div>
        `;

        if (isLink) {
          const targetAttr = item.external ? ' target="_blank" rel="noopener noreferrer"' : '';
          return `
            <article class="sm-cat-card" style="animation-delay:${Math.min(idx * 30, 240)}ms;">
              <a href="${escapeStr(item.href)}"${targetAttr} class="sm-cat-card__btn" aria-label="${escapeStr(item.ariaLabel || ('Visit ' + item.title + ' website'))}">
                ${innerMarkup}
              </a>
            </article>
          `;
        }

        return `
          <article class="sm-cat-card" style="animation-delay:${Math.min(idx * 30, 240)}ms;">
            <button type="button" class="sm-cat-card__btn" data-item-index="${idx}" aria-label="View ${escapeStr(item.title)}">
              ${innerMarkup}
            </button>
          </article>
        `;
      })
      .join('');

    if (window.lucide && typeof window.lucide.createIcons === 'function') {
      window.lucide.createIcons();
    }

    gridEl.querySelectorAll('button.sm-cat-card__btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = parseInt(btn.getAttribute('data-item-index'), 10) || 0;
        openLightbox(idx, btn);
      });
    });

    if (updateHash && catKeys.length > 1 && history.replaceState) {
      history.replaceState(null, '', `#${currentCat}`);
    }
  };

  sidebarButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const cat = btn.getAttribute('data-category');
      renderCategory(cat, true);
      if (window.innerWidth <= 991) {
        setDrawerOpen(false);
        rootEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  mobilePillButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const cat = btn.getAttribute('data-category');
      renderCategory(cat, true);
    });
  });

  const heroFeatureBtn = document.querySelector('.pf-detail-hero__feature-trigger');
  if (heroFeatureBtn && lbTitleEl) {
    const heroLabel = heroFeatureBtn.getAttribute('aria-label') || 'Featured Project';
    heroFeatureBtn.addEventListener('click', () => {
      lbTitleEl.textContent = heroLabel;
    });
  }

  const initialHash = window.location.hash.replace('#', '');
  const initialCat = catKeys.includes(initialHash) ? initialHash : catKeys[0];
  renderCategory(initialCat, false);
}
