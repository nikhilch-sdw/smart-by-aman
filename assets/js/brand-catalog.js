/* ==========================================================================
   Smart Digital Wings — Individual Brand PDF Catalog Controller
   ========================================================================== */

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initBrandCatalogPage);
} else {
  initBrandCatalogPage();
}
window.addEventListener('load', () => {
  if (window.lucide && typeof window.lucide.createIcons === 'function') {
    window.lucide.createIcons();
  }
});

function initBrandCatalogPage() {
  const brands = Array.isArray(window.SDW_CATALOG_BRANDS) ? window.SDW_CATALOG_BRANDS : [];
  const navEl = document.getElementById('cat-brand-sidebar-nav');
  const mobilePillsEl = document.getElementById('cat-brand-mobile-pills');
  const docsRootEl = document.getElementById('cat-docs-root');
  const brandTitleEl = document.getElementById('sm-active-title');
  const brandDescEl = document.getElementById('sm-active-desc');
  const countEl = document.getElementById('sm-active-count');
  const breadcrumbCurEl = document.getElementById('cat-breadcrumb-brand');
  const sidebarEl = document.getElementById('sm-sidebar');
  const backdropEl = document.getElementById('sm-drawer-backdrop');
  const openDrawerBtn = document.getElementById('sm-drawer-open');
  const closeDrawerBtn = document.getElementById('sm-drawer-close');

  if (!brands.length || !navEl || !docsRootEl) return;

  const modal = document.getElementById('pf-lightbox');
  const stage = modal ? modal.querySelector('.pf-lightbox__stage') : null;
  const lbTitleEl = modal ? modal.querySelector('.pf-lightbox__title') : null;
  const lbCountEl = modal ? modal.querySelector('.pf-lightbox__count') : null;
  const closeBtn = modal ? modal.querySelector('.pf-lightbox__close') : null;
  const prevBtn = modal ? modal.querySelector('.pf-lightbox__nav--prev') : null;
  const nextBtn = modal ? modal.querySelector('.pf-lightbox__nav--next') : null;

  let activeBrand = brands[0];
  let activeCatalogs = [];
  let activePages = [];
  let lightboxItems = [];
  let lightboxMode = 'pdf';
  let activeLightboxIdx = 0;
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
    if (!stage || !lightboxItems.length) return;
    activeLightboxIdx = (index + lightboxItems.length) % lightboxItems.length;
    const item = lightboxItems[activeLightboxIdx];

    const prevWrap = stage.querySelector('.pf-lightbox__media-wrap');
    if (prevWrap) prevWrap.remove();

    const wrap = document.createElement('div');
    wrap.className = 'pf-lightbox__media-wrap';

    if (lightboxMode === 'image') {
      const img = document.createElement('img');
      img.className = 'pf-lightbox__img';
      img.src = item.src;
      img.alt = `${activeBrand.name} — ${item.title}`;
      wrap.appendChild(img);
    } else {
      const frame = document.createElement('iframe');
      frame.className = 'pf-lightbox__pdf';
      frame.src = item.file;
      frame.title = `${activeBrand.name} — ${item.title}`;
      wrap.appendChild(frame);
    }

    stage.insertBefore(wrap, prevBtn || null);
    if (lbTitleEl) lbTitleEl.textContent = `${activeBrand.name} — ${item.title}`;
    if (lbCountEl) lbCountEl.textContent = `${activeLightboxIdx + 1} / ${lightboxItems.length}`;
  };

  const openLightbox = (mode, items, idx, triggerEl) => {
    if (!modal || !items.length) return;
    lightboxMode = mode;
    lightboxItems = items;
    lastFocused = triggerEl || document.activeElement;
    renderLightboxSlide(idx);
    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    if (closeBtn) setTimeout(() => closeBtn.focus(), 40);
  };

  const closeModal = () => {
    if (!modal || !modal.classList.contains('is-open')) return;
    const prevWrap = stage ? stage.querySelector('.pf-lightbox__media-wrap') : null;
    if (prevWrap) prevWrap.remove();
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if (lastFocused && typeof lastFocused.focus === 'function') lastFocused.focus();
  };

  if (closeBtn) closeBtn.addEventListener('click', closeModal);
  if (prevBtn) prevBtn.addEventListener('click', () => renderLightboxSlide(activeLightboxIdx - 1));
  if (nextBtn) nextBtn.addEventListener('click', () => renderLightboxSlide(activeLightboxIdx + 1));
  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeModal();
    });
  }

  document.addEventListener('keydown', (e) => {
    if (modal && modal.classList.contains('is-open')) {
      if (e.key === 'Escape') closeModal();
      if (e.key === 'ArrowLeft') renderLightboxSlide(activeLightboxIdx - 1);
      if (e.key === 'ArrowRight') renderLightboxSlide(activeLightboxIdx + 1);
      return;
    }
    if (e.key === 'Escape' && sidebarEl && sidebarEl.classList.contains('is-open')) {
      setDrawerOpen(false);
    }
  });

  // Render sidebar & mobile pills once
  navEl.innerHTML = brands
    .map((b) => {
      const totalItems = (Array.isArray(b.catalogs) ? b.catalogs.length : 0) + (Array.isArray(b.pages) ? b.pages.length : 0);
      return `
      <button type="button" class="sm-cat-btn" data-brand="${escapeStr(b.slug)}" aria-current="false">
        <span class="sm-cat-btn__left"><i data-lucide="file-text"></i><span>${escapeStr(b.name)}</span></span>
        <span class="sm-cat-btn__count">${totalItems}</span>
      </button>
    `;
    })
    .join('');

  if (mobilePillsEl) {
    mobilePillsEl.innerHTML = brands
      .map(
        (b) => `
        <button type="button" class="sm-mobile-pill" data-brand="${escapeStr(b.slug)}" aria-pressed="false">${escapeStr(b.name)}</button>
      `
      )
      .join('');
  }

  const sidebarBtns = Array.from(navEl.querySelectorAll('.sm-cat-btn[data-brand]'));
  const mobileBtns = mobilePillsEl ? Array.from(mobilePillsEl.querySelectorAll('.sm-mobile-pill[data-brand]')) : [];

  const renderBrand = (slug, updateUrl = false) => {
    const found = brands.find((b) => b.slug === slug) || brands[0];
    activeBrand = found;
    activeCatalogs = Array.isArray(found.catalogs) ? found.catalogs : [];
    activePages = Array.isArray(found.pages) ? found.pages : [];

    document.title = `${found.name} Catalog | Smart Digital Wings`;
    if (brandTitleEl) brandTitleEl.textContent = found.name;
    if (breadcrumbCurEl) breadcrumbCurEl.textContent = found.name;
    if (brandDescEl) {
      if (activeCatalogs.length && activePages.length) {
        brandDescEl.textContent = `Browse official catalog pages and downloadable PDF documents for ${found.name}.`;
      } else if (activeCatalogs.length) {
        brandDescEl.textContent = `Browse and download official PDF catalogs for ${found.name}.`;
      } else if (activePages.length) {
        brandDescEl.textContent = `Browse and preview product catalog pages designed for ${found.name}. Click any page to inspect in full screen.`;
      } else {
        brandDescEl.textContent = `PDF catalogs for ${found.name} will appear in this section once uploaded.`;
      }
    }
    if (countEl) {
      if (activeCatalogs.length && activePages.length) {
        countEl.textContent = `${activeCatalogs.length} PDF & ${activePages.length} Pages`;
      } else if (activeCatalogs.length) {
        const noun = activeCatalogs.length === 1 ? 'PDF Catalog' : 'PDF Catalogs';
        countEl.textContent = `${activeCatalogs.length} ${noun}`;
      } else if (activePages.length) {
        const pageNoun = activePages.length === 1 ? 'Catalog Page' : 'Catalog Pages';
        countEl.textContent = `${activePages.length} ${pageNoun}`;
      } else {
        countEl.textContent = '0 PDF Catalogs';
      }
    }

    sidebarBtns.forEach((btn) => {
      const isMatch = btn.getAttribute('data-brand') === found.slug;
      btn.classList.toggle('is-active', isMatch);
      btn.setAttribute('aria-current', isMatch ? 'true' : 'false');
    });

    mobileBtns.forEach((btn) => {
      const isMatch = btn.getAttribute('data-brand') === found.slug;
      btn.classList.toggle('is-active', isMatch);
      btn.setAttribute('aria-pressed', String(isMatch));
    });

    if (!activeCatalogs.length && !activePages.length) {
      docsRootEl.innerHTML = `
        <div class="cat-empty-state">
          <span class="cat-empty-state__icon" aria-hidden="true"><i data-lucide="folder-open" width="26" height="26"></i></span>
          <h3 class="cat-empty-state__title">${escapeStr(found.name)} &mdash; Catalog Section Ready</h3>
          <p class="cat-empty-state__desc">No PDF catalogs have been uploaded for ${escapeStr(found.name)} yet. Uploaded catalogs for this brand will automatically display here with Preview and Download options.</p>
        </div>
      `;
    } else {
      const pdfMarkup = activeCatalogs.length
        ? `
        <div class="cat-docs-grid">
          ${activeCatalogs
            .map(
              (doc, idx) => `
            <article class="cat-doc-card">
              <div class="cat-doc-card__head">
                <span class="cat-doc-card__icon" aria-hidden="true"><i data-lucide="file-text" width="20" height="20"></i></span>
                <div>
                  <h3 class="cat-doc-card__title">${escapeStr(doc.title)}</h3>
                  <span class="cat-doc-card__meta">${escapeStr(doc.meta || 'PDF Catalog')}</span>
                </div>
              </div>
              <div class="cat-doc-card__actions">
                <button type="button" class="cat-doc-btn cat-doc-btn--preview" data-doc-index="${idx}">
                  <i data-lucide="eye" width="14" height="14"></i>
                  <span>Preview</span>
                </button>
                <a href="${escapeStr(doc.file)}" download class="cat-doc-btn cat-doc-btn--download">
                  <i data-lucide="download" width="14" height="14"></i>
                  <span>Download</span>
                </a>
              </div>
            </article>
          `
            )
            .join('')}
        </div>
      `
        : '';

      const pagesMarkup = activePages.length
        ? `
        <div class="cat-pages-grid">
          ${activePages
            .map(
              (page, idx) => `
            <article class="cat-page-card" style="animation-delay:${Math.min(idx * 25, 220)}ms;">
              <button type="button" class="cat-page-card__media${page.surface === 'light' ? ' cat-page-card__media--light' : ''}" data-page-index="${idx}" aria-label="View ${escapeStr(page.title)}">
                <img src="${escapeStr(page.src)}" alt="${escapeStr(found.name)} — ${escapeStr(page.title)}" loading="lazy" width="724" height="1024" />
                <span class="cat-page-card__zoom" aria-hidden="true"><i data-lucide="maximize-2" width="15" height="15"></i></span>
              </button>
            </article>
          `
            )
            .join('')}
        </div>
      `
        : '';

      docsRootEl.innerHTML = `${pdfMarkup}${pagesMarkup}`;

      docsRootEl.querySelectorAll('.cat-doc-btn--preview[data-doc-index]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const idx = parseInt(btn.getAttribute('data-doc-index'), 10) || 0;
          openLightbox('pdf', activeCatalogs, idx, btn);
        });
      });

      docsRootEl.querySelectorAll('[data-page-index]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const idx = parseInt(btn.getAttribute('data-page-index'), 10) || 0;
          openLightbox('image', activePages, idx, btn);
        });
      });
    }

    if (window.lucide && typeof window.lucide.createIcons === 'function') {
      window.lucide.createIcons();
    }

    if (updateUrl && history.replaceState) {
      history.replaceState(null, '', `brand-catalog.html?brand=${encodeURIComponent(found.slug)}`);
    }
  };

  sidebarBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const slug = btn.getAttribute('data-brand');
      renderBrand(slug, true);
      if (window.innerWidth <= 991) {
        setDrawerOpen(false);
        docsRootEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  mobileBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const slug = btn.getAttribute('data-brand');
      renderBrand(slug, true);
    });
  });

  const params = new URLSearchParams(window.location.search);
  const initialSlug = params.get('brand') || brands[0].slug;
  renderBrand(initialSlug, false);
}
