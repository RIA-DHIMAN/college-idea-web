/* Shared site interactions */
(function () {
  const pageType = (document.body && document.body.getAttribute('data-ub-page')) || 'home';
  const isHome = pageType === 'home';
  const homePrefix = isHome ? '' : './index.php';
  function initSharedLayoutInteractions() {
    // 1. Mobile Pill Drawer Toggle
    const toggleBtn = document.getElementById('ubMenuToggle');
    const mobileDrawer = document.getElementById('ubMobileDrawer');
    if (toggleBtn && mobileDrawer) {
      toggleBtn.addEventListener('click', () => {
        const isOpen = mobileDrawer.classList.toggle('show');
        toggleBtn.setAttribute('aria-expanded', String(isOpen));
      });
    }

    // 2. Full-Screen Blur on Nav Hover
    const navElements = document.querySelectorAll('.ub-pill-nav, #ubBottomDock');
    const clearNavHoverBlur = () => {
      document.body.classList.remove('ub-nav-hovered');
    };
    navElements.forEach((navEl) => {
      navEl.addEventListener('mouseenter', () => {
        document.body.classList.add('ub-nav-hovered');
      });
      navEl.addEventListener('mouseleave', clearNavHoverBlur);
      navEl.querySelectorAll('a, button').forEach((item) => {
        item.addEventListener('click', () => {
          clearNavHoverBlur();
          if (document.activeElement && typeof document.activeElement.blur === 'function') {
            document.activeElement.blur();
          }
        });
      });
    });
    window.addEventListener('scroll', clearNavHoverBlur, { passive: true });
    window.addEventListener('blur', clearNavHoverBlur);

    // 3. Bottom Sticky Dock Visibility, Smooth Anchors & Scroll-Spy
    const bottomDock = document.getElementById('ubBottomDock');
    if (bottomDock) {
      const dockTopBtn = document.getElementById('ubDockTopBtn');
      if (dockTopBtn) {
        dockTopBtn.addEventListener('click', (e) => {
          e.preventDefault();
          window.scrollTo({ top: 0, behavior: 'smooth' });
        });
      }

      const dockLinks = Array.from(bottomDock.querySelectorAll('.ub-dock-link'));
      const sectionTargets = dockLinks
        .map((link) => {
          const href = link.getAttribute('href') || '';
          if (!href.startsWith('#') || href.length < 2) return null;
          const target = document.getElementById(href.slice(1));
          return target ? { link, target } : null;
        })
        .filter(Boolean);

      bottomDock.querySelectorAll('a[href^="#"]').forEach((anchor) => {
        if (anchor === dockTopBtn) return;
        anchor.addEventListener('click', (e) => {
          const href = anchor.getAttribute('href') || '';
          const target = href.length > 1 ? document.getElementById(href.slice(1)) : null;
          if (!target) return;
          e.preventDefault();
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        });
      });

      const updateDockState = () => {
        bottomDock.classList.toggle('is-visible', window.scrollY > 200);
        if (!sectionTargets.length) return;
        const threshold = window.innerHeight * 0.42;
        let currentMatch = null;
        for (const item of sectionTargets) {
          if (item.target.getBoundingClientRect().top <= threshold) {
            currentMatch = item;
          }
        }
        dockLinks.forEach((l) => l.classList.remove('is-active'));
        if (currentMatch) currentMatch.link.classList.add('is-active');
      };

      window.addEventListener('scroll', updateDockState, { passive: true });
      updateDockState();
    }

    // 4. Full-Screen Search Overlay
    const searchOverlay = document.getElementById('ubSearchOverlay');
    const searchModal = document.getElementById('ubSearchModal');
    const overlaySearchInput = document.getElementById('ubOverlaySearchInput');
    const searchCloseBtn = document.getElementById('ubSearchCloseBtn');

    const openSearchOverlay = () => {
      if (!searchOverlay) return;
      searchOverlay.classList.add('is-open');
      searchOverlay.setAttribute('aria-hidden', 'false');
      document.documentElement.classList.add('ub-search-open');
      document.body.classList.add('ub-search-open');
      setTimeout(() => {
        if (overlaySearchInput) overlaySearchInput.focus();
      }, 80);
    };

    const closeSearchOverlay = () => {
      if (!searchOverlay) return;
      searchOverlay.classList.remove('is-open');
      searchOverlay.setAttribute('aria-hidden', 'true');
      document.documentElement.classList.remove('ub-search-open');
      document.body.classList.remove('ub-search-open');
    };

    if (searchCloseBtn) searchCloseBtn.addEventListener('click', closeSearchOverlay);

    if (searchOverlay && searchModal) {
      searchOverlay.addEventListener('click', (e) => {
        if (!searchModal.contains(e.target)) {
          closeSearchOverlay();
        }
      });
    }

    if (overlaySearchInput) {
      overlaySearchInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' && overlaySearchInput.value.trim()) {
          const q = overlaySearchInput.value.trim();
          closeSearchOverlay();
          if ((pageType === 'universities' || pageType === 'programs') && typeof window.ubApplyExternalSearch === 'function') {
            window.ubApplyExternalSearch(q);
          } else {
            window.location.href = `./search.php?q=${encodeURIComponent(q)}`;
          }
        } else if (e.key === 'Escape') {
          closeSearchOverlay();
        }
      });
    }

    document.querySelectorAll('.ub-search-chip').forEach((chip) => {
      chip.addEventListener('click', closeSearchOverlay);
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && searchOverlay && searchOverlay.classList.contains('is-open')) {
        closeSearchOverlay();
      }
    });

    // 5. Sticky Right-Side FAB Toggle
    const fabDock = document.getElementById('ubFabDock');
    const fabToggle = document.getElementById('ubFabToggle');
    const fabMenu = document.getElementById('ubFabMenu');
    const fabSearch = document.getElementById('ubFabSearch');

    if (fabDock && fabToggle && fabMenu) {
      const setFabOpen = (open) => {
        fabDock.classList.toggle('is-open', open);
        fabToggle.setAttribute('aria-expanded', String(open));
        fabMenu.setAttribute('aria-hidden', String(!open));
      };

      fabToggle.addEventListener('click', (e) => {
        e.stopPropagation();
        setFabOpen(!fabDock.classList.contains('is-open'));
      });

      document.addEventListener('click', (e) => {
        if (fabDock.classList.contains('is-open') && !fabDock.contains(e.target)) {
          setFabOpen(false);
        }
      });

      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && fabDock.classList.contains('is-open')) {
          setFabOpen(false);
        }
      });

      if (fabSearch) {
        fabSearch.addEventListener('click', () => {
          setFabOpen(false);
          openSearchOverlay();
        });
      }
    }

    // 6. Pre-Footer Callback & Newsletter Forms
    const ctaFocusBtn = document.getElementById('ubCtaCallbackFocusBtn');
    const callbackInput = document.getElementById('ubCallbackNameInput');
    if (ctaFocusBtn && callbackInput) {
      ctaFocusBtn.addEventListener('click', () => {
        callbackInput.scrollIntoView({ behavior: 'smooth', block: 'center' });
        setTimeout(() => callbackInput.focus(), 220);
      });
    }

    const callbackForm = document.getElementById('ubQuickCallbackForm');
    const callbackSuccess = document.getElementById('ubQuickCallbackSuccess');
    if (callbackForm && callbackSuccess) {
      callbackForm.addEventListener('submit', (e) => {
        e.preventDefault();
        callbackSuccess.classList.remove('hidden');
        callbackForm.reset();
      });
    }

    const newsletterForm = document.getElementById('ubNewsletterForm');
    const newsletterMsg = document.getElementById('ubNewsletterMsg');
    if (newsletterForm && newsletterMsg) {
      newsletterForm.addEventListener('submit', (e) => {
        e.preventDefault();
        newsletterMsg.classList.remove('hidden');
        newsletterForm.reset();
      });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initSharedLayoutInteractions);
  } else {
    initSharedLayoutInteractions();
  }
})();
