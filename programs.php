<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>All Degree Programs | College Idea India</title>
  <link rel="icon" type="image/png" href="./images/favicon.png" />

  <!-- Tailwind CSS CDN -->
  <?php require __DIR__ . '/components/head-assets.php'; ?>
</head>
<body data-ub-page="programs">

  <!-- Common Top Pill Navbar (rendered by shared components) -->
  <?php require __DIR__ . '/components/header-mount.php'; ?>

  <!-- Container-Width Image Carousel Hero Banner (50vh height) -->
  <section class="ub-uni-hero-section" aria-labelledby="ubProgHeroHeading">
    <div class="w-full px-4 md:px-6 xl:px-12">
      <div class="mx-auto" style="max-width: 1320px;">
        <div class="ub-uni-hero-banner" id="ubUniHeroBanner">
          <!-- Crossfade Background Image Carousel -->
          <div class="ub-uni-hero-slides" id="ubHeroSlides" aria-hidden="true">
            <div class="ub-uni-hero-slide is-active" data-caption="Online MBA & Management Tracks">
              <img src="./images/courses/mba.jpg" alt="" class="ub-uni-hero-bg-img" />
            </div>
            <div class="ub-uni-hero-slide" data-caption="B.Tech & Engineering Programs">
              <img src="./images/courses/btech.jpg" alt="" class="ub-uni-hero-bg-img" />
            </div>
            <div class="ub-uni-hero-slide" data-caption="Data Science & AI Degrees">
              <img src="./images/courses/datascience.jpg" alt="" class="ub-uni-hero-bg-img" />
            </div>
            <div class="ub-uni-hero-slide" data-caption="Online MCA & Tech Specializations">
              <img src="./images/courses/mca.jpg" alt="" class="ub-uni-hero-bg-img" />
            </div>
            <div class="ub-uni-hero-slide" data-caption="Executive PGDM & Leadership">
              <img src="./images/courses/pgdm.jpg" alt="" class="ub-uni-hero-bg-img" />
            </div>
          </div>
          <div class="ub-uni-hero-scrim" aria-hidden="true"></div>

          <div class="ub-uni-hero-copy">
            <span class="ub-uni-hero-eyebrow">UGC-Entitled &amp; Accredited Programs</span>
            <h1 class="ub-uni-hero-title" id="ubProgHeroHeading">Explore All Programs</h1>
            <p class="ub-uni-hero-desc">
              Compare online, hybrid, and campus degrees across MBA, B.Tech, MCA, Commerce, Data Science, and Executive tracks.
            </p>

            <!-- Hero Search Bar -->
            <form class="ub-uni-hero-search-form" id="ubHeroSearchForm" role="search">
              <span class="ub-uni-hero-search-icon" aria-hidden="true">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round">
                  <circle cx="11" cy="11" r="7" />
                  <line x1="21" y1="21" x2="16.65" y2="16.65" />
                </svg>
              </span>
              <input
                type="search"
                id="ubHeroSearchInput"
                class="ub-uni-hero-search-input"
                placeholder="Search MBA, BBA, MCA, B.Tech, Data Science, AICTE..."
                aria-label="Search degree programs"
              />
              <button type="submit" class="ub-uni-hero-search-btn">
                <span>Search</span>
                <span aria-hidden="true">&#8594;</span>
              </button>
            </form>

            <div class="ub-uni-carousel-bar">
              <span class="ub-uni-slide-caption" id="ubHeroSlideCaption">Online MBA &amp; Management Tracks</span>
              <div class="ub-uni-carousel-dots" id="ubHeroCarouselDots" role="tablist" aria-label="Program showcase slides">
                <button type="button" class="ub-uni-carousel-dot is-active" data-slide="0" aria-label="Online MBA & Management Tracks"></button>
                <button type="button" class="ub-uni-carousel-dot" data-slide="1" aria-label="B.Tech & Engineering Programs"></button>
                <button type="button" class="ub-uni-carousel-dot" data-slide="2" aria-label="Data Science & AI Degrees"></button>
                <button type="button" class="ub-uni-carousel-dot" data-slide="3" aria-label="Online MCA & Tech Specializations"></button>
                <button type="button" class="ub-uni-carousel-dot" data-slide="4" aria-label="Executive PGDM & Leadership"></button>
              </div>
            </div>
          </div>
          <nav class="ub-detail-breadcrumb ub-hero-breadcrumb" aria-label="Breadcrumb"><a href="./index.php">Home</a><span aria-hidden="true">/</span><span class="is-current">Programs</span></nav>
        </div>
      </div>
    </div>
  </section>

  <!-- 2-Column Directory: 30% Sticky Filter Sidebar + 70% 3-Column Program Cards -->
  <main class="ub-uni-directory-section" id="ubProgDirectory" aria-label="Programs Directory">
    <div class="w-full px-4 md:px-6 xl:px-12">
      <div class="mx-auto" style="max-width: 1320px;">
        <div class="ub-uni-directory-grid">

          <!-- Left Column (30%): Program Filters -->
          <aside class="ub-uni-filters" id="ubUniFiltersSidebar" aria-label="Filter Programs">
            <div class="ub-filter-header">
              <div class="ub-filter-heading-wrap">
                <h2 class="ub-filter-heading">Filter Programs</h2>
                <span class="ub-filter-count-badge hidden" id="ubActiveFilterCount">0</span>
              </div>
              <button type="button" class="ub-filter-reset-btn" id="ubResetFiltersBtn">Reset All</button>
              <button type="button" class="ub-filter-close-btn" id="ubMobileFilterClose" aria-label="Close filters">&times;</button>
            </div>

            <!-- Search by Program / Keyword -->
            <div class="ub-filter-group">
              <label for="ubFilterSearch" class="ub-filter-group-title block">Search Degree or Skill</label>
              <div class="ub-filter-search-wrap">
                <svg class="ub-filter-search-icon" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <circle cx="11" cy="11" r="7" />
                  <line x1="21" y1="21" x2="16.65" y2="16.65" />
                </svg>
                <input
                  type="search"
                  id="ubFilterSearch"
                  class="ub-filter-search-input"
                  placeholder="e.g. MBA, AI, FinTech, Law..."
                />
              </div>
            </div>

            <!-- Degree Level Pills -->
            <div class="ub-filter-group">
              <h3 class="ub-filter-group-title">Program Level</h3>
              <div class="ub-filter-level-pills" id="ubLevelPills">
                <button type="button" class="ub-level-pill is-active" data-level="all">All Levels</button>
                <button type="button" class="ub-level-pill" data-level="pg">Postgraduate</button>
                <button type="button" class="ub-level-pill" data-level="ug">Undergraduate</button>
                <button type="button" class="ub-level-pill" data-level="exec">Executive</button>
              </div>
            </div>

            <!-- Study Mode Checkboxes -->
            <div class="ub-filter-group">
              <h3 class="ub-filter-group-title">Study Mode</h3>
              <div class="ub-filter-list" id="ubModeFilterList"></div>
            </div>

            <!-- Academic Stream Checkboxes -->
            <div class="ub-filter-group">
              <h3 class="ub-filter-group-title">Academic Stream</h3>
              <div class="ub-filter-list" id="ubStreamFilterList"></div>
            </div>

            <!-- Duration Filter Pills -->
            <div class="ub-filter-group">
              <h3 class="ub-filter-group-title">Program Duration</h3>
              <div class="ub-filter-level-pills" id="ubDurationPills">
                <button type="button" class="ub-level-pill is-active" data-duration="all">Any</button>
                <button type="button" class="ub-level-pill" data-duration="short">1 &ndash; 2 Years</button>
                <button type="button" class="ub-level-pill" data-duration="medium">3 Years</button>
                <button type="button" class="ub-level-pill" data-duration="long">4+ Years</button>
              </div>
            </div>

            <!-- Fee Budget Radio Group -->
            <div class="ub-filter-group">
              <h3 class="ub-filter-group-title">Starting Fee Budget</h3>
              <div class="ub-filter-list" id="ubFeeFilterList">
                <label class="ub-filter-option">
                  <span class="ub-filter-option-left">
                    <input type="radio" name="ubFeeRange" value="all" checked />
                    <span>All Fee Ranges</span>
                  </span>
                </label>
                <label class="ub-filter-option">
                  <span class="ub-filter-option-left">
                    <input type="radio" name="ubFeeRange" value="under1" />
                    <span>Under &#8377; 1 Lakh</span>
                  </span>
                </label>
                <label class="ub-filter-option">
                  <span class="ub-filter-option-left">
                    <input type="radio" name="ubFeeRange" value="1to3" />
                    <span>&#8377; 1 L &ndash; &#8377; 3 Lakhs</span>
                  </span>
                </label>
                <label class="ub-filter-option">
                  <span class="ub-filter-option-left">
                    <input type="radio" name="ubFeeRange" value="3plus" />
                    <span>&#8377; 3 Lakhs &amp; Above</span>
                  </span>
                </label>
              </div>
            </div>
          </aside>

          <!-- Right Column (70%): Results Toolbar + 3-Column Program Cards -->
          <section class="ub-uni-results-col" aria-label="Filtered Programs">
            <div class="ub-uni-results-toolbar">
              <div class="ub-uni-results-summary" id="ubResultsSummary">
                Showing <strong>16</strong> of <strong>16</strong> verified programs
              </div>

              <div class="ub-uni-toolbar-controls">
                <button type="button" class="ub-mobile-filter-toggle" id="ubMobileFilterToggle" aria-expanded="false">
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                    <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3" />
                  </svg>
                  <span>Filters</span>
                </button>

                <select id="ubSortSelect" class="ub-uni-sort-select" aria-label="Sort programs">
                  <option value="featured">Sort: Featured</option>
                  <option value="fee-asc">Fees: Low to High</option>
                  <option value="fee-desc">Fees: High to Low</option>
                  <option value="dur-asc">Duration: Short to Long</option>
                  <option value="name-asc">Name: A to Z</option>
                </select>
              </div>
            </div>

            <div class="ub-active-chips hidden" id="ubActiveChips"></div>

            <!-- 3-Column Featured Courses-style Cards -->
            <div class="ub-uni-cards-grid" id="ubAllProgramsGrid"></div>
            <nav class="ub-directory-pagination hidden" id="ubProgramsPagination" aria-label="Programs pages"></nav>

            <div class="ub-uni-empty-state hidden" id="ubProgEmptyState">
              <h3 class="ub-uni-empty-title">No programs match these filters</h3>
              <p class="ub-uni-empty-desc">Try clearing one or more filters or broadening your fee range and search terms.</p>
              <button type="button" class="ub-courses-btn" id="ubEmptyResetBtn">
                <span>Clear All Filters</span>
                <span class="ub-courses-btn-arrow" aria-hidden="true">&#8599;</span>
              </button>
            </div>
          </section>

        </div>
      </div>
    </div>
  </main>

  <!-- Common Pre-Footer CTA, Footer, Search Overlay, Bottom Dock & FAB (rendered by shared components) -->
  <?php require __DIR__ . '/components/footer-mount.php'; ?>

  <script src="./assets/js/data/programs-data.js?v=1"></script>
  <script src="./components/header.js?v=10"></script>
  <script src="./components/footer.js?v=5"></script>
  <script src="./assets/js/layout-interactions.js?v=2"></script>
  <script>
    document.addEventListener('DOMContentLoaded', () => {
      const allPrograms = Array.isArray(window.UB_ALL_PROGRAMS) ? window.UB_ALL_PROGRAMS : [];

      const gridEl = document.getElementById('ubAllProgramsGrid');
      const emptyEl = document.getElementById('ubProgEmptyState');
      const summaryEl = document.getElementById('ubResultsSummary');
      const activeChipsEl = document.getElementById('ubActiveChips');
      const badgeEl = document.getElementById('ubActiveFilterCount');
      const modeListEl = document.getElementById('ubModeFilterList');
      const streamListEl = document.getElementById('ubStreamFilterList');
      const searchInputEl = document.getElementById('ubFilterSearch');
      const heroSearchInputEl = document.getElementById('ubHeroSearchInput');
      const heroSearchFormEl = document.getElementById('ubHeroSearchForm');
      const heroBannerEl = document.getElementById('ubUniHeroBanner');
      const heroSlides = document.querySelectorAll('#ubHeroSlides .ub-uni-hero-slide');
      const heroDots = document.querySelectorAll('#ubHeroCarouselDots .ub-uni-carousel-dot');
      const heroCaptionEl = document.getElementById('ubHeroSlideCaption');
      const paginationEl = document.getElementById('ubProgramsPagination');
      const filterCloseBtn = document.getElementById('ubMobileFilterClose');
      const sortSelectEl = document.getElementById('ubSortSelect');
      const levelButtons = document.querySelectorAll('#ubLevelPills .ub-level-pill');
      const durationButtons = document.querySelectorAll('#ubDurationPills .ub-level-pill');
      const feeRadios = document.querySelectorAll('input[name="ubFeeRange"]');
      const resetBtn = document.getElementById('ubResetFiltersBtn');
      const emptyResetBtn = document.getElementById('ubEmptyResetBtn');
      const mobileFilterToggle = document.getElementById('ubMobileFilterToggle');
      const filtersSidebar = document.getElementById('ubUniFiltersSidebar');
      let currentPage = 1;
      const pageSize = 12;

      const state = {
        query: '',
        level: 'all',
        modes: new Set(),
        streams: new Set(),
        duration: 'all',
        feeRange: 'all',
        sort: 'featured'
      };

      // Populate Study Mode checkboxes with counts
      const modeCounts = allPrograms.reduce((acc, p) => {
        acc[p.mode] = (acc[p.mode] || 0) + 1;
        return acc;
      }, {});
      const orderedModes = Object.keys(modeCounts);

      if (modeListEl) {
        modeListEl.innerHTML = orderedModes
          .map(
            (mode) => `
            <label class="ub-filter-option">
              <span class="ub-filter-option-left">
                <input type="checkbox" class="ub-mode-checkbox" value="${mode}" />
                <span>${mode}</span>
              </span>
              <span class="ub-filter-option-count">${modeCounts[mode]}</span>
            </label>
          `
          )
          .join('');
      }

      // Populate Stream checkboxes with counts
      const streamCounts = allPrograms.reduce((acc, p) => {
        acc[p.streamTarget] = (acc[p.streamTarget] || 0) + 1;
        return acc;
      }, {});
      const orderedStreams = Object.keys(streamCounts).sort((a, b) => streamCounts[b] - streamCounts[a] || a.localeCompare(b));

      if (streamListEl) {
        streamListEl.innerHTML = orderedStreams
          .map(
            (stream) => `
            <label class="ub-filter-option">
              <span class="ub-filter-option-left">
                <input type="checkbox" class="ub-stream-checkbox" value="${stream}" />
                <span>${stream}</span>
              </span>
              <span class="ub-filter-option-count">${streamCounts[stream]}</span>
            </label>
          `
          )
          .join('');
      }

      // Sync URL params (?cat=pg|ug|exec&mode=Online&stream=Management&q=...)
      const params = new URLSearchParams(window.location.search);
      const paramCat = params.get('cat');
      const paramMode = params.get('mode');
      const paramStream = params.get('stream');
      const paramQ = params.get('q');

      if (paramCat && ['pg', 'ug', 'exec'].includes(paramCat)) {
        state.level = paramCat;
      }
      if (paramMode && modeCounts[paramMode]) {
        state.modes.add(paramMode);
      }
      if (paramStream && streamCounts[paramStream]) {
        state.streams.add(paramStream);
      }
      if (paramQ) {
        state.query = paramQ.trim();
      }

      function syncInputsFromState() {
        levelButtons.forEach((btn) => {
          btn.classList.toggle('is-active', btn.getAttribute('data-level') === state.level);
        });
        durationButtons.forEach((btn) => {
          btn.classList.toggle('is-active', btn.getAttribute('data-duration') === state.duration);
        });
        document.querySelectorAll('.ub-mode-checkbox').forEach((cb) => {
          cb.checked = state.modes.has(cb.value);
        });
        document.querySelectorAll('.ub-stream-checkbox').forEach((cb) => {
          cb.checked = state.streams.has(cb.value);
        });
        feeRadios.forEach((radio) => {
          radio.checked = radio.value === state.feeRange;
        });
        if (searchInputEl && searchInputEl.value !== state.query) {
          searchInputEl.value = state.query;
        }
        if (heroSearchInputEl && heroSearchInputEl.value !== state.query) {
          heroSearchInputEl.value = state.query;
        }
        if (sortSelectEl) {
          sortSelectEl.value = state.sort;
        }
      }

      function matchesDuration(years, key) {
        if (key === 'short') return years <= 2;
        if (key === 'medium') return years > 2 && years <= 3;
        if (key === 'long') return years >= 4;
        return true;
      }

      function matchesFee(feeLakhs, key) {
        if (key === 'under1') return feeLakhs < 1;
        if (key === '1to3') return feeLakhs >= 1 && feeLakhs <= 3;
        if (key === '3plus') return feeLakhs > 3;
        return true;
      }

      function applyFiltersAndRender(resetPage = true) {
        if (resetPage) currentPage = 1;
        const q = state.query.trim().toLowerCase();

        let filtered = allPrograms.filter((prog) => {
          if (state.level !== 'all' && prog.category !== state.level) return false;
          if (state.modes.size > 0 && !state.modes.has(prog.mode)) return false;
          if (state.streams.size > 0 && !state.streams.has(prog.streamTarget)) return false;
          if (!matchesDuration(prog.durationYears, state.duration)) return false;
          if (!matchesFee(prog.feeLakhs, state.feeRange)) return false;
          if (q) {
            const haystack = `${prog.title} ${prog.subtitle} ${prog.desc} ${prog.mode} ${prog.accreditation} ${prog.streamTarget}`.toLowerCase();
            if (!haystack.includes(q)) return false;
          }
          return true;
        });

        if (state.sort === 'fee-asc') {
          filtered = filtered.slice().sort((a, b) => a.feeLakhs - b.feeLakhs);
        } else if (state.sort === 'fee-desc') {
          filtered = filtered.slice().sort((a, b) => b.feeLakhs - a.feeLakhs);
        } else if (state.sort === 'dur-asc') {
          filtered = filtered.slice().sort((a, b) => a.durationYears - b.durationYears);
        } else if (state.sort === 'name-asc') {
          filtered = filtered.slice().sort((a, b) => a.title.localeCompare(b.title));
        }

        if (summaryEl) {
          summaryEl.innerHTML = `Showing <strong>${filtered.length}</strong> of <strong>${allPrograms.length}</strong> verified programs`;
        }

        const chips = [];
        if (q) chips.push({ type: 'query', value: state.query, label: `Search: "${state.query}"` });
        if (state.level !== 'all') {
          const levelNames = { pg: 'Postgraduate', ug: 'Undergraduate', exec: 'Executive' };
          chips.push({ type: 'level', value: state.level, label: levelNames[state.level] || state.level });
        }
        state.modes.forEach((m) => chips.push({ type: 'mode', value: m, label: m }));
        state.streams.forEach((s) => chips.push({ type: 'stream', value: s, label: s }));
        if (state.duration !== 'all') {
          const durLabels = { short: '1–2 Years', medium: '3 Years', long: '4+ Years' };
          chips.push({ type: 'duration', value: state.duration, label: durLabels[state.duration] || state.duration });
        }
        if (state.feeRange !== 'all') {
          const feeLabels = { under1: 'Under ₹ 1 L', '1to3': '₹ 1 L – 3 L', '3plus': '₹ 3 L+' };
          chips.push({ type: 'fee', value: state.feeRange, label: feeLabels[state.feeRange] || state.feeRange });
        }

        if (badgeEl) {
          badgeEl.textContent = `${chips.length}`;
          badgeEl.classList.toggle('hidden', chips.length === 0);
        }

        if (activeChipsEl) {
          activeChipsEl.classList.toggle('hidden', chips.length === 0);
          activeChipsEl.innerHTML = chips
            .map(
              (chip) => `
              <button type="button" class="ub-active-chip" data-chip-type="${chip.type}" data-chip-val="${chip.value}">
                <span>${chip.label}</span>
                <span aria-hidden="true">&times;</span>
              </button>
            `
            )
            .join('');
        }

        if (gridEl && emptyEl) {
          if (filtered.length === 0) {
            gridEl.innerHTML = '';
            gridEl.classList.add('hidden');
            emptyEl.classList.remove('hidden');
          } else {
            gridEl.classList.remove('hidden');
            emptyEl.classList.add('hidden');
            const pageCount = Math.ceil(filtered.length / pageSize);
            currentPage = Math.min(currentPage, Math.max(1, pageCount));
            const pageItems = filtered.slice((currentPage - 1) * pageSize, currentPage * pageSize);
            gridEl.innerHTML = pageItems
              .map((prog) => window.renderProgramStudioCard(prog, null, 'ub-uni-course-card'))
              .join('');
          }
        }
        renderPagination(filtered.length);
      }

      function renderPagination(totalItems) {
        if (!paginationEl) return;
        const pageCount = Math.ceil(totalItems / pageSize);
        paginationEl.classList.toggle('hidden', pageCount <= 1);
        if (pageCount <= 1) { paginationEl.innerHTML = ''; return; }
        let pages;
        if (pageCount <= 7) pages = Array.from({ length: pageCount }, (_, index) => index + 1);
        else if (currentPage <= 4) pages = [1, 2, 3, 4, 5, '…', pageCount];
        else if (currentPage >= pageCount - 3) pages = [1, '…', pageCount - 4, pageCount - 3, pageCount - 2, pageCount - 1, pageCount];
        else pages = [1, '…', currentPage - 1, currentPage, currentPage + 1, '…', pageCount];
        const pageLinks = pages.map((page) => typeof page === 'number'
          ? `<button type="button" class="ub-page-button${page === currentPage ? ' is-current' : ''}" data-page="${page}"${page === currentPage ? ' aria-current="page"' : ''}>${page}</button>`
          : '<span class="ub-page-ellipsis" aria-hidden="true">…</span>').join('');
        paginationEl.innerHTML = `<button type="button" class="ub-page-button ub-page-arrow" data-page="${Math.max(1, currentPage - 1)}" aria-label="Previous page" ${currentPage === 1 ? 'disabled' : ''}>&lsaquo;</button>${pageLinks}<button type="button" class="ub-page-button ub-page-arrow" data-page="${Math.min(pageCount, currentPage + 1)}" aria-label="Next page" ${currentPage === pageCount ? 'disabled' : ''}>&rsaquo;</button>`;
      }

      function resetAllFilters() {
        state.query = '';
        state.level = 'all';
        state.modes.clear();
        state.streams.clear();
        state.duration = 'all';
        state.feeRange = 'all';
        state.sort = 'featured';
        syncInputsFromState();
        applyFiltersAndRender();
      }

      // Wire events
      if (searchInputEl) {
        searchInputEl.addEventListener('input', () => {
          state.query = searchInputEl.value;
          if (heroSearchInputEl && heroSearchInputEl.value !== state.query) {
            heroSearchInputEl.value = state.query;
          }
          applyFiltersAndRender();
        });
      }

      if (heroSearchInputEl) {
        heroSearchInputEl.addEventListener('input', () => {
          state.query = heroSearchInputEl.value;
          if (searchInputEl && searchInputEl.value !== state.query) {
            searchInputEl.value = state.query;
          }
          applyFiltersAndRender();
        });
      }

      if (heroSearchFormEl) {
        heroSearchFormEl.addEventListener('submit', (e) => {
          e.preventDefault();
          if (heroSearchInputEl) state.query = heroSearchInputEl.value;
          syncInputsFromState();
          applyFiltersAndRender();
          const dirEl = document.getElementById('ubProgDirectory');
          if (dirEl) dirEl.scrollIntoView({ behavior: 'smooth' });
        });
      }

      if (heroSlides.length > 0) {
        let activeSlideIdx = 0;
        let carouselTimer = null;

        const showHeroSlide = (nextIdx) => {
          activeSlideIdx = ((nextIdx % heroSlides.length) + heroSlides.length) % heroSlides.length;
          heroSlides.forEach((slide, i) => slide.classList.toggle('is-active', i === activeSlideIdx));
          heroDots.forEach((dot, i) => dot.classList.toggle('is-active', i === activeSlideIdx));
          if (heroCaptionEl && heroSlides[activeSlideIdx]) {
            heroCaptionEl.textContent = heroSlides[activeSlideIdx].getAttribute('data-caption') || '';
          }
        };

        const startAutoplay = () => {
          if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
          stopAutoplay();
          carouselTimer = setInterval(() => showHeroSlide(activeSlideIdx + 1), 4800);
        };

        const stopAutoplay = () => {
          if (carouselTimer) {
            clearInterval(carouselTimer);
            carouselTimer = null;
          }
        };

        heroDots.forEach((dot) => {
          dot.addEventListener('click', () => {
            const idx = parseInt(dot.getAttribute('data-slide'), 10);
            if (!Number.isNaN(idx)) {
              showHeroSlide(idx);
              startAutoplay();
            }
          });
        });
        if (heroBannerEl) {
          heroBannerEl.addEventListener('mouseenter', stopAutoplay);
          heroBannerEl.addEventListener('mouseleave', startAutoplay);
        }

        showHeroSlide(0);
        startAutoplay();
      }

      if (modeListEl) {
        modeListEl.addEventListener('change', (e) => {
          if (e.target && e.target.classList.contains('ub-mode-checkbox')) {
            if (e.target.checked) state.modes.add(e.target.value);
            else state.modes.delete(e.target.value);
            applyFiltersAndRender();
          }
        });
      }

      if (streamListEl) {
        streamListEl.addEventListener('change', (e) => {
          if (e.target && e.target.classList.contains('ub-stream-checkbox')) {
            if (e.target.checked) state.streams.add(e.target.value);
            else state.streams.delete(e.target.value);
            applyFiltersAndRender();
          }
        });
      }

      levelButtons.forEach((btn) => {
        btn.addEventListener('click', () => {
          state.level = btn.getAttribute('data-level') || 'all';
          syncInputsFromState();
          applyFiltersAndRender();
        });
      });

      durationButtons.forEach((btn) => {
        btn.addEventListener('click', () => {
          state.duration = btn.getAttribute('data-duration') || 'all';
          syncInputsFromState();
          applyFiltersAndRender();
        });
      });

      feeRadios.forEach((radio) => {
        radio.addEventListener('change', () => {
          if (radio.checked) {
            state.feeRange = radio.value;
            applyFiltersAndRender();
          }
        });
      });

      if (sortSelectEl) {
        sortSelectEl.addEventListener('change', () => {
          state.sort = sortSelectEl.value;
          applyFiltersAndRender();
        });
      }

      if (activeChipsEl) {
        activeChipsEl.addEventListener('click', (e) => {
          const btn = e.target.closest('.ub-active-chip');
          if (!btn) return;
          const type = btn.getAttribute('data-chip-type');
          const val = btn.getAttribute('data-chip-val');
          if (type === 'query') state.query = '';
          if (type === 'level') state.level = 'all';
          if (type === 'mode') state.modes.delete(val);
          if (type === 'stream') state.streams.delete(val);
          if (type === 'duration') state.duration = 'all';
          if (type === 'fee') state.feeRange = 'all';
          syncInputsFromState();
          applyFiltersAndRender();
        });
      }

      if (resetBtn) resetBtn.addEventListener('click', resetAllFilters);
      if (emptyResetBtn) emptyResetBtn.addEventListener('click', resetAllFilters);

      if (mobileFilterToggle && filtersSidebar) {
        mobileFilterToggle.addEventListener('click', () => {
          const isOpen = filtersSidebar.classList.toggle('is-open');
          mobileFilterToggle.setAttribute('aria-expanded', String(isOpen));
        });
      }
      filterCloseBtn?.addEventListener('click', () => {
        filtersSidebar?.classList.remove('is-open');
        mobileFilterToggle?.setAttribute('aria-expanded', 'false');
      });
      paginationEl?.addEventListener('click', (event) => {
        const button = event.target.closest('[data-page]');
        if (!button || button.disabled) return;
        currentPage = Number(button.dataset.page) || 1;
        applyFiltersAndRender(false);
        gridEl?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });

      window.ubApplyExternalSearch = function (q) {
        state.query = q || '';
        syncInputsFromState();
        applyFiltersAndRender();
        const dirEl = document.getElementById('ubProgDirectory');
        if (dirEl) dirEl.scrollIntoView({ behavior: 'smooth' });
      };

      syncInputsFromState();
      applyFiltersAndRender();
    });
  </script>
</body>
</html>
