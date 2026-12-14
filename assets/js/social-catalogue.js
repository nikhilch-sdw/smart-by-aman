/* ==========================================================================
   Smart Digital Wings — Social Media E-Commerce Portfolio Catalogue
   ========================================================================== */

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initSocialPortfolioCatalogue);
} else {
  initSocialPortfolioCatalogue();
}
window.addEventListener('load', () => {
  if (window.lucide && typeof window.lucide.createIcons === 'function') {
    window.lucide.createIcons();
  }
});

function initSocialPortfolioCatalogue() {
  const rootEl = document.getElementById('sm-catalogue-root');
  const gridEl = document.getElementById('sm-catalogue-grid');
  const titleEl = document.getElementById('sm-active-title');
  const descEl = document.getElementById('sm-active-desc');
  const eyebrowEl = document.getElementById('sm-active-eyebrow');
  const countEl = document.getElementById('sm-active-count');
  const sidebarEl = document.getElementById('sm-sidebar');
  const backdropEl = document.getElementById('sm-drawer-backdrop');
  const openDrawerBtn = document.getElementById('sm-drawer-open');
  const closeDrawerBtn = document.getElementById('sm-drawer-close');
  const mobilePillsEl = document.getElementById('sm-mobile-pills');

  if (!rootEl || !gridEl) return;

  const CATALOGUE_DATA = {
    creatives: {
      code: '01 / 05',
      name: 'Creatives',
      desc: 'Social media campaign creatives, product promos, and omnichannel feed post designs crafted for brand engagement.',
      items: [
        {
          title: 'BYR Insurance — Policyfy Social Post',
          meta: 'Social Campaign Creative',
          src: '../assets/images/brand-films/byr-policyfy.jpg',
          fit: 'contain',
          surface: 'obsidian'
        },
        {
          title: 'Deenee Packaging — Product Promo Creative',
          meta: 'Social Campaign Creative',
          src: '../assets/images/brand-films/deenee-packaging.jpg',
          fit: 'contain',
          surface: 'obsidian'
        },
        {
          title: 'Dilli Vibes — Dal Makhani Campaign',
          meta: 'Hospitality Social Post',
          src: '../assets/images/brand-films/dilli-vibes-dal-makhani.jpg',
          fit: 'contain',
          surface: 'obsidian'
        },
        {
          title: 'Singla Agencies — Maruti Suzuki Invicto',
          meta: 'Automotive Launch Creative',
          src: '../assets/images/brand-films/singla-invicto.jpg',
          fit: 'contain',
          surface: 'obsidian'
        },
        {
          title: 'Omnichannel Feed Grid & Carousel System',
          meta: 'Instagram Visual System',
          src: '../assets/images/portfolio-social-campaigns.jpg',
          fit: 'cover',
          surface: 'obsidian'
        },
        {
          title: 'Mobile Social Content & Campaign Studio',
          meta: 'Social Media Visual',
          src: '../assets/img/content-studio.jpg',
          fit: 'cover',
          surface: 'obsidian'
        }
      ]
    },
    'brand-logos': {
      code: '02 / 05',
      name: 'Brand Logos',
      desc: 'High-resolution custom logomarks and brand identity systems engineered for clarity across print and digital surfaces.',
      items: [
        { title: 'AMR Power Solutions', meta: 'Industrial & Power Identity', src: '../assets/images/logos/amr-power-solutions.jpg', fit: 'contain', surface: 'light' },
        { title: 'NUMAX', meta: 'Real Estate & Infra Logomark', src: '../assets/images/logos/numax.jpg', fit: 'contain', surface: 'light' },
        { title: 'Mitra Home Finance', meta: 'Financial Services Identity', src: '../assets/images/logos/mitra-home-finance.jpg', fit: 'contain', surface: 'light' },
        { title: 'Anamta Footwear', meta: 'Luxury Fashion Wordmark', src: '../assets/images/logos/anamta-footwear.png', fit: 'contain', surface: 'dark' },
        { title: 'Sky Roots Realty', meta: 'Property Advisory Emblem', src: '../assets/images/logos/sky-roots-realty.jpg', fit: 'contain', surface: 'light' },
        { title: 'Atrangi The Indian Cafe', meta: 'Hospitality Brand Mark', src: '../assets/images/logos/atrangi-cafe.jpg', fit: 'contain', surface: 'dark' },
        { title: 'Perfect Box Wala', meta: 'Packaging Brand Identity', src: '../assets/images/logos/perfect-box-wala.jpg', fit: 'contain', surface: 'light' },
        { title: 'EU Autoworks', meta: 'Automotive Service Logomark', src: '../assets/images/logos/eu-autoworks.jpg', fit: 'contain', surface: 'light' },
        { title: 'Meerut One Restaurant', meta: 'Dining & Culinary Seal', src: '../assets/images/logos/meerut-one-restaurant.jpg', fit: 'contain', surface: 'dark' },
        { title: 'Inferno Labs', meta: 'Fitness Nutrition Identity', src: '../assets/images/logos/inferno-labs.jpg', fit: 'contain', surface: 'light' },
        { title: 'Biofor Energy Infra', meta: 'Clean Energy Emblem', src: '../assets/images/logos/biofor-energy-infra.jpg', fit: 'contain', surface: 'light' },
        { title: 'Rohta Road Property', meta: 'Real Estate Brand Mark', src: '../assets/images/logos/rohta-road-property.jpg', fit: 'contain', surface: 'light' },
        { title: 'National Bodyline', meta: 'Fitness & Wellness Crest', src: '../assets/images/logos/national-bodyline.jpg', fit: 'contain', surface: 'dark' },
        { title: 'Deenee Packaging Private Limited', meta: 'Packaging Manufacturer Logo', src: '../assets/images/logos/deenee-packaging.jpg', fit: 'contain', surface: 'dark' },
        { title: "Kashi Biker's World", meta: 'Two-Wheeler Studio Emblem', src: '../assets/images/logos/kashi-bikers-world.jpg', fit: 'contain', surface: 'dark' },
        { title: 'Dilli Vibes', meta: 'Hospitality & Dining Emblem', src: '../assets/images/logos/dilli-vibes.jpg', fit: 'contain', surface: 'light' },
        { title: 'KAV9 Connect', meta: 'eCommerce & Retail Wordmark', src: '../assets/images/logos/kav9-connect.jpg', fit: 'contain', surface: 'light' },
        { title: 'Fusion Bistro', meta: 'Flavours & Delights Culinary Seal', src: '../assets/images/logos/fusion-bistro.jpg', fit: 'contain', surface: 'dark' },
        { title: 'Leadwings 360', meta: 'Performance & Growth Identity', src: '../assets/images/logos/leadwings-360.jpg', fit: 'contain', surface: 'dark' }
      ]
    },
    'product-catalogs': {
      code: '03 / 05',
      name: 'Product Catalogs',
      desc: 'Multi-page product brochures, rate cards, and structured commercial catalogs engineered for clean reading.',
      isCatalogCovers: true,
      getItems: () =>
        (window.SDW_PRODUCT_CATALOGS || []).map((catalog) => ({
          id: catalog.id || '',
          title: catalog.title || 'Product Catalog',
          src: catalog.image || '',
          pdf: typeof catalog.pdf === 'string' ? catalog.pdf.trim() : '',
          details: catalog.details || ''
        })),
      items: []
    },
    'business-cards': {
      code: '04 / 05',
      name: 'Business Cards',
      desc: 'Tactile corporate visiting cards, foil-stamped executive stationery, and refined contact collateral.',
      items: [
        { title: 'Vishwakarma Sports — Business Card', meta: 'Premium Corporate Business Card Design', src: '../assets/images/catalogue/card-vishwakarma-sports.png', fit: 'contain', surface: 'light' },
        { title: 'Arrowai Industries — Business Card', meta: 'Corporate Geometric Business Card', src: '../assets/images/catalogue/card-arrowai-industries.png', fit: 'contain', surface: 'light' },
        { title: 'Zipp Your Trip — Business Card', meta: 'Travel & Mobility Corporate Card', src: '../assets/images/catalogue/card-zipp-your-trip.png', fit: 'contain', surface: 'light' },
        { title: 'Eris-Nexa Elevators — Business Card', meta: 'Corporate Engineering Business Card', src: '../assets/images/catalogue/card-eris-nexa.png', fit: 'contain', surface: 'light' },
        { title: 'Altbygger Construction — Business Card', meta: 'Industrial & Construction Visiting Card', src: '../assets/images/catalogue/card-altbygger-construction.png', fit: 'contain', surface: 'light' },
        { title: 'Dilli Vibes — Premium Membership Card', meta: 'Hospitality VIP Membership Card', src: '../assets/images/catalogue/card-dilli-vibes.png', fit: 'contain', surface: 'light' }
      ]
    },
    'hoarding-banners': {
      code: '05 / 05',
      name: 'Hoarding Banners',
      desc: 'High-impact outdoor advertising billboards, highway unipoles, and metro gantry visuals built for instant legibility.',
      items: [
        { title: 'Rimberio — Car Wash & Detailing Service Banner', meta: 'Automotive Service Hoarding Banner', src: '../assets/images/catalogue/hoarding-rimberio-car-wash.jpg', fit: 'contain', surface: 'dark' },
        { title: 'RA-FRC49 — 3-in-1 Car Dash Camera Launch Banner', meta: 'Automotive Tech Product Banner', src: '../assets/images/catalogue/hoarding-dashcam-ra-frc49.jpg', fit: 'contain', surface: 'light' },
        { title: 'Expert Fitness — Premium Gym Equipment Banner', meta: 'Commercial Fitness Hoarding Banner', src: '../assets/images/catalogue/hoarding-expert-gym-equipment.jpg', fit: 'contain', surface: 'dark' },
        { title: 'Essence of My Research Endeavour — Promo Banner', meta: 'Book & Publication Banner', src: '../assets/images/catalogue/hoarding-devansh-research.jpg', fit: 'contain', surface: 'light' },
        { title: 'VSI Fitness — Commercial Equipment Banner', meta: 'Fitness & Sports Promo Hoarding', src: '../assets/images/catalogue/hoarding-vsi-fitness.jpg', fit: 'contain', surface: 'dark' },
        { title: 'Fauget Sport Shoes — Comfort Campaign Banner', meta: 'Retail Footwear Promo Banner', src: '../assets/images/catalogue/hoarding-fauget-shoes.jpg', fit: 'contain', surface: 'light' }
      ]
    }
  };

  const catKeys = Object.keys(CATALOGUE_DATA);
  const sidebarButtons = Array.from(document.querySelectorAll('.sm-cat-btn[data-category]'));
  const mobilePillButtons = Array.from(document.querySelectorAll('.sm-mobile-pill[data-category]'));

  // Scoped Lightbox Elements
  const modal = document.getElementById('pf-lightbox');
  const stage = modal ? modal.querySelector('.pf-lightbox__stage') : null;
  const lbTitleEl = modal ? modal.querySelector('.pf-lightbox__title') : null;
  const lbCountEl = modal ? modal.querySelector('.pf-lightbox__count') : null;
  const closeBtn = modal ? modal.querySelector('.pf-lightbox__close') : null;
  const prevBtn = modal ? modal.querySelector('.pf-lightbox__nav--prev') : null;
  const nextBtn = modal ? modal.querySelector('.pf-lightbox__nav--next') : null;

  let currentCat = 'creatives';
  let activeItems = [];
  let activeSlideIdx = 0;
  let lastFocused = null;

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

  sidebarButtons.forEach((btn) => {
    const key = btn.getAttribute('data-category');
    const badge = btn.querySelector('.sm-cat-btn__count');
    if (badge && key && CATALOGUE_DATA[key]) {
      const cat = CATALOGUE_DATA[key];
      const count = typeof cat.getItems === 'function' ? cat.getItems().length : cat.items.length;
      badge.textContent = String(count);
    }
  });

  const renderLightboxSlide = (index) => {
    if (!stage || !activeItems.length) return;
    activeSlideIdx = (index + activeItems.length) % activeItems.length;
    const item = activeItems[activeSlideIdx];

    const prevWrap = stage.querySelector('.pf-lightbox__media-wrap');
    if (prevWrap) prevWrap.remove();

    const wrap = document.createElement('div');
    wrap.className = 'pf-lightbox__media-wrap';

    if (item.pdf) {
      const frame = document.createElement('iframe');
      frame.className = 'pf-lightbox__pdf';
      frame.src = item.pdf;
      frame.title = item.title;
      wrap.appendChild(frame);
    } else {
      const img = document.createElement('img');
      img.className = 'pf-lightbox__img';
      img.src = item.src;
      img.alt = item.title;
      wrap.appendChild(img);
    }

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

  const escapeStr = (s) =>
    String(s).replace(/[&<>"']/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));

  const renderCategory = (catKey, updateHash = false) => {
    const category = CATALOGUE_DATA[catKey] || CATALOGUE_DATA.creatives;
    const categoryItems = typeof category.getItems === 'function' ? category.getItems() : category.items;
    currentCat = CATALOGUE_DATA[catKey] ? catKey : 'creatives';
    activeItems = categoryItems;

    if (eyebrowEl) eyebrowEl.textContent = `CATEGORY ${category.code}`;
    if (titleEl) titleEl.textContent = category.name;
    if (descEl) descEl.textContent = category.desc;
    if (countEl) {
      if (category.isCatalogCovers) {
        const noun = categoryItems.length === 1 ? 'Catalog' : 'Catalogs';
        countEl.textContent = `${categoryItems.length} ${noun}`;
      } else {
        const noun = categoryItems.length === 1 ? 'Project' : 'Projects';
        countEl.textContent = `${categoryItems.length} ${noun}`;
      }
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

    gridEl.classList.remove(
      'sm-catalogue-grid--brands',
      'sm-catalogue-grid--creatives',
      'sm-catalogue-grid--brand-logos',
      'sm-catalogue-grid--product-catalogs',
      'sm-catalogue-grid--business-cards',
      'sm-catalogue-grid--hoarding-banners',
      'sm-catalogue-grid--catalog-covers'
    );
    gridEl.classList.add(`sm-catalogue-grid--${currentCat}`);
    gridEl.classList.toggle('sm-catalogue-grid--catalog-covers', Boolean(category.isCatalogCovers));

    if (!categoryItems.length) {
      gridEl.innerHTML = `
        <div class="cat-empty-state" style="grid-column:1 / -1;">
          <span class="cat-empty-state__icon" aria-hidden="true"><i data-lucide="folder-open" width="26" height="26"></i></span>
          <h3 class="cat-empty-state__title">No ${escapeStr(category.name)} Projects Added Yet</h3>
          <p class="cat-empty-state__desc">Verified client designs for ${escapeStr(category.name)} will appear here once uploaded.</p>
        </div>
      `;
      if (window.lucide && typeof window.lucide.createIcons === 'function') {
        window.lucide.createIcons();
      }
      if (updateHash && history.replaceState) {
        history.replaceState(null, '', `#${currentCat}`);
      }
      return;
    }

    if (category.isCatalogCovers) {
      gridEl.innerHTML = categoryItems
        .map((item, idx) => {
          const pdfPath = typeof item.pdf === 'string' ? item.pdf.trim() : '';
          const hasPdf = Boolean(pdfPath);
          const safePdf = escapeStr(pdfPath);
          const safeSrc = escapeStr(item.src);
          const safeTitle = escapeStr(item.title);
          const mediaMarkup = hasPdf
            ? `<button type="button" class="sm-cover-card__media sm-cover-card__media--pdf" data-catalog-index="${idx}" data-catalog-pdf="true" aria-label="Open ${safeTitle} PDF viewer">
                <img src="${safeSrc}" alt="${safeTitle}" loading="lazy" />
              </button>`
            : `<div class="sm-cover-card__media sm-cover-card__media--pending" data-catalog-pending="true" aria-label="${safeTitle} — PDF coming soon">
                <img src="${safeSrc}" alt="${safeTitle}" loading="lazy" />
              </div>`;

          return `
            <article class="sm-cover-card" style="animation-delay:${Math.min(idx * 30, 240)}ms;">
              ${mediaMarkup}
            </article>
          `;
        })
        .join('');

      if (window.lucide && typeof window.lucide.createIcons === 'function') {
        window.lucide.createIcons();
      }

      gridEl.querySelectorAll('[data-catalog-index]').forEach((trigger) => {
        trigger.addEventListener('click', () => {
          const idx = parseInt(trigger.getAttribute('data-catalog-index'), 10) || 0;
          const catalogItem = categoryItems[idx];
          if (catalogItem && catalogItem.pdf && window.SDW_PDF_VIEWER && typeof window.SDW_PDF_VIEWER.open === 'function') {
            window.SDW_PDF_VIEWER.open({
              url: catalogItem.pdf,
              title: catalogItem.title,
              triggerEl: trigger
            });
          }
        });
      });

      if (updateHash && history.replaceState) {
        history.replaceState(null, '', `#${currentCat}`);
      }
      return;
    }

    gridEl.innerHTML = categoryItems
      .map((item, idx) => {
        const mediaCls = [
          'sm-cat-card__media',
          item.fit === 'contain' ? 'sm-cat-card__media--contained' : 'sm-cat-card__media--cover',
          item.surface === 'light' ? 'sm-cat-card__media--light' : '',
          item.surface === 'dark' ? 'sm-cat-card__media--dark' : ''
        ]
          .filter(Boolean)
          .join(' ');
        const safeTitle = escapeStr(item.title);
        const safeSrc = escapeStr(item.src);

        if (currentCat === 'business-cards') {
          return `
            <article class="sm-cat-card" style="animation-delay:${Math.min(idx * 30, 240)}ms;">
              <button type="button" class="sm-cat-card__media-trigger" data-item-index="${idx}" aria-label="View ${safeTitle}">
                <div class="sm-cat-card__media sm-cat-card__media--bcard">
                  <span class="sm-bcard-face sm-bcard-face--front">
                    <img src="${safeSrc}" alt="${safeTitle} front" loading="lazy" />
                  </span>
                  <span class="sm-bcard-face sm-bcard-face--back">
                    <img src="${safeSrc}" alt="" aria-hidden="true" loading="lazy" />
                  </span>
                  <span class="sm-cat-card__zoom" aria-hidden="true"><i data-lucide="maximize-2" width="15" height="15"></i></span>
                </div>
              </button>
            </article>
          `;
        }

        return `
          <article class="sm-cat-card" style="animation-delay:${Math.min(idx * 30, 240)}ms;">
            <button type="button" class="sm-cat-card__media-trigger" data-item-index="${idx}" aria-label="View ${safeTitle}">
              <div class="${mediaCls}">
                <img src="${safeSrc}" alt="${safeTitle}" loading="lazy" width="1000" height="1000" />
                <span class="sm-cat-card__zoom" aria-hidden="true"><i data-lucide="maximize-2" width="15" height="15"></i></span>
              </div>
            </button>
          </article>
        `;
      })
      .join('');

    if (window.lucide && typeof window.lucide.createIcons === 'function') {
      window.lucide.createIcons();
    }

    gridEl.querySelectorAll('[data-item-index]').forEach((trigger) => {
      trigger.addEventListener('click', () => {
        const idx = parseInt(trigger.getAttribute('data-item-index'), 10) || 0;
        openLightbox(idx, trigger);
      });
    });

    if (updateHash && history.replaceState) {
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

  if (mobilePillsEl) {
    mobilePillButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const cat = btn.getAttribute('data-category');
        renderCategory(cat, true);
      });
    });
  }

  const heroFeatureBtn = document.querySelector('.pf-detail-hero__feature-trigger');
  if (heroFeatureBtn && lbTitleEl) {
    heroFeatureBtn.addEventListener('click', () => {
      lbTitleEl.textContent = 'Social Media Creatives Showcase';
    });
  }

  const initialHash = window.location.hash.replace('#', '');
  const initialCat = catKeys.includes(initialHash) ? initialHash : 'creatives';
  renderCategory(initialCat, false);
}
