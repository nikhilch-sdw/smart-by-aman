/* ==========================================================================
   Smart Digital Wings — Embedded PDF.js Catalog Viewer Modal
   ========================================================================== */

(function initSdwPdfViewerModal() {
  const WORKER_SRC = '../assets/vendor/pdfjs/pdf.worker.min.js?v=3.11.174';

  function sanitizeFilename(title) {
    return (
      String(title || 'catalog')
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-+|-+$/g, '') || 'catalog'
    ) + '.pdf';
  }

  function createController() {
    const modal = document.getElementById('sdw-pdf-modal');
    if (!modal) return null;

    const dialog = modal.querySelector('.sdw-pdf-modal__dialog');
    const titleEl = document.getElementById('sdw-pdf-title');
    const closeBtn = document.getElementById('sdw-pdf-close');
    const prevBtn = document.getElementById('sdw-pdf-prev');
    const nextBtn = document.getElementById('sdw-pdf-next');
    const pageInput = document.getElementById('sdw-pdf-page-input');
    const totalEl = document.getElementById('sdw-pdf-total');
    const zoomOutBtn = document.getElementById('sdw-pdf-zoom-out');
    const zoomInBtn = document.getElementById('sdw-pdf-zoom-in');
    const zoomLabelEl = document.getElementById('sdw-pdf-zoom-label');
    const fitWidthBtn = document.getElementById('sdw-pdf-fit-width');
    const fullscreenBtn = document.getElementById('sdw-pdf-fullscreen');
    const downloadLink = document.getElementById('sdw-pdf-download');
    const viewportEl = document.getElementById('sdw-pdf-viewport');
    const pagesEl = document.getElementById('sdw-pdf-pages');
    const statusEl = document.getElementById('sdw-pdf-status');

    const ZOOM_STEPS = [0.5, 0.75, 1.0, 1.25, 1.5, 1.75, 2.0, 2.5, 3.0];
    let pdfDoc = null;
    let totalPages = 0;
    let currentPage = 1;
    let fitMode = 'width';
    let currentScale = 1;
    let activeUrl = '';
    let renderToken = 0;
    let pageWrappers = [];
    let lastFocused = null;
    let resizeTimer = null;

    const configureWorker = () => {
      if (window.pdfjsLib && window.pdfjsLib.GlobalWorkerOptions) {
        window.pdfjsLib.GlobalWorkerOptions.workerSrc = WORKER_SRC;
      }
    };

    const setStatus = (message, isError = false) => {
      if (!statusEl) return;
      if (!message) {
        statusEl.hidden = true;
        statusEl.textContent = '';
        statusEl.classList.remove('is-error');
        return;
      }
      statusEl.hidden = false;
      statusEl.textContent = message;
      statusEl.classList.toggle('is-error', isError);
    };

    const updateToolbarState = () => {
      if (pageInput) {
        pageInput.value = String(currentPage);
        pageInput.max = String(Math.max(1, totalPages));
        pageInput.disabled = totalPages <= 0;
      }
      if (totalEl) totalEl.textContent = String(totalPages);
      if (prevBtn) prevBtn.disabled = currentPage <= 1 || totalPages <= 0;
      if (nextBtn) nextBtn.disabled = currentPage >= totalPages || totalPages <= 0;
      if (zoomLabelEl) zoomLabelEl.textContent = `${Math.round(currentScale * 100)}%`;
      if (fitWidthBtn) {
        fitWidthBtn.classList.toggle('is-active', fitMode === 'width');
        fitWidthBtn.setAttribute('aria-pressed', String(fitMode === 'width'));
      }
      if (zoomOutBtn) zoomOutBtn.disabled = currentScale <= ZOOM_STEPS[0] + 0.01 || totalPages <= 0;
      if (zoomInBtn) zoomInBtn.disabled = currentScale >= ZOOM_STEPS[ZOOM_STEPS.length - 1] - 0.01 || totalPages <= 0;
    };

    const computeFitWidthScale = async (doc) => {
      const page = await doc.getPage(1);
      const baseViewport = page.getViewport({ scale: 1 });
      const paddingX = window.innerWidth <= 767 ? 24 : 56;
      const availableWidth = Math.max(240, (viewportEl ? viewportEl.clientWidth : window.innerWidth) - paddingX);
      const computed = availableWidth / baseViewport.width;
      return Math.min(3.0, Math.max(0.35, Number(computed.toFixed(4))));
    };

    const nextZoomStep = (scale, direction) => {
      const eps = 0.02;
      if (direction > 0) {
        for (let i = 0; i < ZOOM_STEPS.length; i += 1) {
          if (ZOOM_STEPS[i] > scale + eps) return ZOOM_STEPS[i];
        }
        return ZOOM_STEPS[ZOOM_STEPS.length - 1];
      }
      for (let i = ZOOM_STEPS.length - 1; i >= 0; i -= 1) {
        if (ZOOM_STEPS[i] < scale - eps) return ZOOM_STEPS[i];
      }
      return ZOOM_STEPS[0];
    };

    const renderAllPages = async (token, preservePageRatio = false) => {
      if (!pdfDoc || !pagesEl || !viewportEl) return;

      const prevScrollRatio =
        preservePageRatio && viewportEl.scrollHeight > 0
          ? viewportEl.scrollTop / viewportEl.scrollHeight
          : 0;

      if (fitMode === 'width') {
        currentScale = await computeFitWidthScale(pdfDoc);
        if (token !== renderToken) return;
      }

      updateToolbarState();
      pagesEl.innerHTML = '';
      pageWrappers = [];

      // Guarantee crisp retina backing store across all zoom levels without blowing GPU memory
      const baseDpr = Math.max(window.devicePixelRatio || 1, 2);

      for (let pageNum = 1; pageNum <= totalPages; pageNum += 1) {
        if (token !== renderToken) return;

        const page = await pdfDoc.getPage(pageNum);
        if (token !== renderToken) return;

        const cssViewport = page.getViewport({ scale: currentScale });
        const cssWidth = Math.round(cssViewport.width);
        const cssHeight = Math.round(cssViewport.height);
        const outputScale = Math.min(baseDpr, Math.max(1.5, 4096 / Math.max(cssWidth, cssHeight, 1)));

        const wrap = document.createElement('div');
        wrap.className = 'sdw-pdf-page-wrap';
        wrap.setAttribute('data-page-number', String(pageNum));
        wrap.style.width = `${cssWidth}px`;
        wrap.style.height = `${cssHeight}px`;

        const canvas = document.createElement('canvas');
        canvas.className = 'sdw-pdf-page-canvas';
        canvas.width = Math.max(1, Math.round(cssWidth * outputScale));
        canvas.height = Math.max(1, Math.round(cssHeight * outputScale));
        canvas.style.width = `${cssWidth}px`;
        canvas.style.height = `${cssHeight}px`;

        const ctx = canvas.getContext('2d', { alpha: false });
        if (ctx) {
          ctx.imageSmoothingEnabled = true;
          ctx.imageSmoothingQuality = 'high';
        }

        wrap.appendChild(canvas);

        const textLayerDiv = document.createElement('div');
        textLayerDiv.className = 'sdw-pdf-text-layer textLayer';
        textLayerDiv.style.setProperty('--scale-factor', String(cssViewport.scale));
        wrap.appendChild(textLayerDiv);

        pagesEl.appendChild(wrap);
        pageWrappers.push(wrap);

        const renderContext = {
          canvasContext: ctx,
          viewport: cssViewport
        };
        if (outputScale !== 1) {
          renderContext.transform = [outputScale, 0, 0, outputScale, 0, 0];
        }

        const renderTask = page.render(renderContext);
        await renderTask.promise;
        if (token !== renderToken) return;

        if (typeof window.pdfjsLib.renderTextLayer === 'function') {
          const textContent = await page.getTextContent();
          if (token !== renderToken) return;
          if (textContent && Array.isArray(textContent.items) && textContent.items.length > 0) {
            const textTask = window.pdfjsLib.renderTextLayer({
              textContentSource: textContent,
              container: textLayerDiv,
              viewport: cssViewport,
              textDivs: []
            });
            if (textTask && textTask.promise) {
              await textTask.promise;
            }
          }
        }
        if (token !== renderToken) return;

        if (pageNum === 1) {
          setStatus('');
        }
      }

      if (preservePageRatio && prevScrollRatio > 0) {
        viewportEl.scrollTop = Math.round(viewportEl.scrollHeight * prevScrollRatio);
      }
      updateToolbarState();
    };

    const goToPage = (targetPage) => {
      if (!totalPages || !viewportEl) return;
      const clamped = Math.min(totalPages, Math.max(1, targetPage));
      currentPage = clamped;
      updateToolbarState();
      const targetWrap = pageWrappers[clamped - 1];
      if (targetWrap) {
        targetWrap.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    };

    const syncPageFromScroll = () => {
      if (!viewportEl || !pageWrappers.length) return;
      const viewportRect = viewportEl.getBoundingClientRect();
      const pivotY = viewportRect.top + viewportRect.height * 0.35;

      let closestPage = currentPage;
      let minDist = Infinity;

      for (let i = 0; i < pageWrappers.length; i += 1) {
        const rect = pageWrappers[i].getBoundingClientRect();
        const pageMid = rect.top + rect.height / 2;
        const dist = Math.abs(pageMid - pivotY);
        if (dist < minDist) {
          minDist = dist;
          closestPage = i + 1;
        }
      }

      if (closestPage !== currentPage) {
        currentPage = closestPage;
        updateToolbarState();
      }
    };

    const updateFullscreenState = () => {
      const isNativeFs = Boolean(document.fullscreenElement && dialog && document.fullscreenElement === dialog);
      const isExpanded = isNativeFs || modal.classList.contains('is-fullscreen');
      if (fullscreenBtn) {
        fullscreenBtn.classList.toggle('is-active', isExpanded);
        fullscreenBtn.setAttribute('aria-pressed', String(isExpanded));
        fullscreenBtn.setAttribute('aria-label', isExpanded ? 'Exit fullscreen' : 'Enter fullscreen');
      }
    };

    const toggleFullscreen = async () => {
      if (!dialog) return;
      try {
        if (document.fullscreenElement === dialog) {
          await document.exitFullscreen();
        } else if (dialog.requestFullscreen && !modal.classList.contains('is-fullscreen')) {
          await dialog.requestFullscreen();
        } else {
          modal.classList.toggle('is-fullscreen');
        }
      } catch {
        modal.classList.toggle('is-fullscreen');
      }
      updateFullscreenState();
      if (fitMode === 'width' && pdfDoc) {
        renderToken += 1;
        renderAllPages(renderToken, true);
      }
    };

    const close = () => {
      if (!modal.classList.contains('is-open')) return;
      renderToken += 1;
      if (document.fullscreenElement === dialog && document.exitFullscreen) {
        document.exitFullscreen().catch(() => {});
      }
      modal.classList.remove('is-open', 'is-fullscreen');
      modal.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
      if (pagesEl) pagesEl.innerHTML = '';
      pageWrappers = [];
      if (pdfDoc && typeof pdfDoc.destroy === 'function') {
        pdfDoc.destroy().catch(() => {});
      }
      pdfDoc = null;
      totalPages = 0;
      currentPage = 1;
      activeUrl = '';
      setStatus('');
      updateFullscreenState();
      if (lastFocused && typeof lastFocused.focus === 'function') {
        lastFocused.focus();
      }
    };

    const open = async ({ url, title, triggerEl }) => {
      const safeUrl = typeof url === 'string' ? url.trim() : '';
      if (!safeUrl) return;

      configureWorker();
      lastFocused = triggerEl || document.activeElement;
      activeUrl = safeUrl;
      currentPage = 1;
      totalPages = 0;
      fitMode = 'width';
      renderToken += 1;
      const myToken = renderToken;

      if (titleEl) titleEl.textContent = title || 'Product Catalog';
      if (downloadLink) {
        downloadLink.href = safeUrl;
        downloadLink.setAttribute('download', sanitizeFilename(title));
      }
      if (pagesEl) pagesEl.innerHTML = '';
      if (viewportEl) viewportEl.scrollTop = 0;
      setStatus('Loading catalog PDF...');
      updateToolbarState();

      modal.classList.add('is-open');
      modal.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
      if (closeBtn) setTimeout(() => closeBtn.focus(), 40);

      if (!window.pdfjsLib || typeof window.pdfjsLib.getDocument !== 'function') {
        setStatus('PDF viewer library could not be initialized.', true);
        return;
      }

      try {
        const loadingTask = window.pdfjsLib.getDocument({
          url: safeUrl,
          cMapPacked: true
        });
        const loadedDoc = await loadingTask.promise;
        if (myToken !== renderToken || activeUrl !== safeUrl) {
          if (typeof loadedDoc.destroy === 'function') loadedDoc.destroy().catch(() => {});
          return;
        }
        pdfDoc = loadedDoc;
        totalPages = loadedDoc.numPages || 0;
        currentPage = 1;
        const naturalFitScale = await computeFitWidthScale(loadedDoc);
        if (myToken !== renderToken || activeUrl !== safeUrl) return;
        if (naturalFitScale > 1.0) {
          // Open at native 1:1 scale so desktop doesn't upscale artwork past 100% by default
          fitMode = 'custom';
          currentScale = 1.0;
        } else {
          fitMode = 'width';
          currentScale = naturalFitScale;
        }
        await renderAllPages(myToken, false);
      } catch {
        if (myToken === renderToken) {
          setStatus('Unable to display this PDF right now. You can use the Download button above.', true);
        }
      }
    };

    if (closeBtn) closeBtn.addEventListener('click', close);
    modal.addEventListener('click', (e) => {
      if (e.target === modal) close();
    });

    if (prevBtn) prevBtn.addEventListener('click', () => goToPage(currentPage - 1));
    if (nextBtn) nextBtn.addEventListener('click', () => goToPage(currentPage + 1));

    if (pageInput) {
      pageInput.addEventListener('change', () => {
        const parsed = parseInt(pageInput.value, 10);
        if (!Number.isNaN(parsed)) {
          goToPage(parsed);
        } else {
          updateToolbarState();
        }
      });
    }

    if (zoomInBtn) {
      zoomInBtn.addEventListener('click', () => {
        if (!pdfDoc) return;
        fitMode = 'custom';
        currentScale = nextZoomStep(currentScale, 1);
        renderToken += 1;
        renderAllPages(renderToken, true);
      });
    }

    if (zoomOutBtn) {
      zoomOutBtn.addEventListener('click', () => {
        if (!pdfDoc) return;
        fitMode = 'custom';
        currentScale = nextZoomStep(currentScale, -1);
        renderToken += 1;
        renderAllPages(renderToken, true);
      });
    }

    if (fitWidthBtn) {
      fitWidthBtn.addEventListener('click', () => {
        if (!pdfDoc) return;
        fitMode = 'width';
        renderToken += 1;
        renderAllPages(renderToken, true);
      });
    }

    if (fullscreenBtn) fullscreenBtn.addEventListener('click', toggleFullscreen);
    if (viewportEl) viewportEl.addEventListener('scroll', syncPageFromScroll, { passive: true });
    document.addEventListener('fullscreenchange', () => {
      updateFullscreenState();
      if (modal.classList.contains('is-open') && fitMode === 'width' && pdfDoc) {
        renderToken += 1;
        renderAllPages(renderToken, true);
      }
    });

    window.addEventListener('resize', () => {
      if (!modal.classList.contains('is-open') || fitMode !== 'width' || !pdfDoc) return;
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        renderToken += 1;
        renderAllPages(renderToken, true);
      }, 180);
    });

    document.addEventListener('keydown', (e) => {
      if (!modal.classList.contains('is-open')) return;
      if (e.key === 'Escape') {
        if (document.fullscreenElement === dialog && document.exitFullscreen) {
          document.exitFullscreen().catch(() => close());
        } else {
          close();
        }
      }
    });

    return { open, close };
  }

  let controller = null;
  window.SDW_PDF_VIEWER = {
    open(options) {
      if (!controller) controller = createController();
      if (controller) controller.open(options);
    },
    close() {
      if (controller) controller.close();
    }
  };
})();
