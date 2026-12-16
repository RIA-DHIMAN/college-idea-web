<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>All Partner Universities | College Idea India</title>
  <link rel="icon" type="image/png" href="./images/favicon.png" />

  <!-- Tailwind CSS CDN -->
  <?php require __DIR__ . '/components/head-assets.php'; ?>
</head>
<body data-ub-page="universities">

  <!-- Common Top Pill Navbar (rendered by shared components) -->
  <?php require __DIR__ . '/components/header-mount.php'; ?>

  <!-- Container-Width Image Carousel Hero Banner (50vh height) -->
  <section class="ub-uni-hero-section" aria-labelledby="ubUniHeroHeading">
    <div class="w-full px-4 md:px-6 xl:px-12">
      <div class="mx-auto" style="max-width: 1320px;">
        <div class="ub-uni-hero-banner" id="ubUniHeroBanner">
          <!-- Crossfade Background Image Carousel -->
          <div class="ub-uni-hero-slides" id="ubHeroSlides" aria-hidden="true">
            <div class="ub-uni-hero-slide is-active" data-caption="Delhi NCR Study Hub">
              <img src="./images/loc/delhi.webp" alt="" class="ub-uni-hero-bg-img" />
            </div>
            <div class="ub-uni-hero-slide" data-caption="Bangalore Tech Campuses">
              <img src="./images/loc/banglore.webp" alt="" class="ub-uni-hero-bg-img" />
            </div>
            <div class="ub-uni-hero-slide" data-caption="Mumbai Premier Institutes">
              <img src="./images/loc/mumbai.webp" alt="" class="ub-uni-hero-bg-img" />
            </div>
            <div class="ub-uni-hero-slide" data-caption="Pune University Corridor">
              <img src="./images/loc/pune.webp" alt="" class="ub-uni-hero-bg-img" />
            </div>
            <div class="ub-uni-hero-slide" data-caption="Chennai Engineering Hub">
              <img src="./images/loc/chennai.webp" alt="" class="ub-uni-hero-bg-img" />
            </div>
          </div>
          <div class="ub-uni-hero-scrim" aria-hidden="true"></div>

          <div class="ub-uni-hero-copy">
            <span class="ub-uni-hero-eyebrow">UGC-DEB &amp; NAAC Verified Directory</span>
            <h1 class="ub-uni-hero-title" id="ubUniHeroHeading">All Partner Universities</h1>
            <p class="ub-uni-hero-desc">
              Explore verified online &amp; campus institutions across India. Filter by stream, city, and transparent tuition fees.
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
                placeholder="Search university, MBA, B.Tech, Delhi, IIM..."
                aria-label="Search partner universities"
              />
              <button type="submit" class="ub-uni-hero-search-btn">
                <span>Search</span>
                <span aria-hidden="true">&#8594;</span>
              </button>
            </form>

            <div class="ub-uni-carousel-bar">
              <span class="ub-uni-slide-caption" id="ubHeroSlideCaption">Delhi NCR Study Hub</span>
              <div class="ub-uni-carousel-dots" id="ubHeroCarouselDots" role="tablist" aria-label="Campus slides">
                <button type="button" class="ub-uni-carousel-dot is-active" data-slide="0" aria-label="Delhi NCR Study Hub"></button>
                <button type="button" class="ub-uni-carousel-dot" data-slide="1" aria-label="Bangalore Tech Campuses"></button>
                <button type="button" class="ub-uni-carousel-dot" data-slide="2" aria-label="Mumbai Premier Institutes"></button>
                <button type="button" class="ub-uni-carousel-dot" data-slide="3" aria-label="Pune University Corridor"></button>
                <button type="button" class="ub-uni-carousel-dot" data-slide="4" aria-label="Chennai Engineering Hub"></button>
              </div>
            </div>
          </div>
          <nav class="ub-detail-breadcrumb ub-hero-breadcrumb" aria-label="Breadcrumb"><a href="./index.php">Home</a><span aria-hidden="true">/</span><span class="is-current">Universities</span></nav>
        </div>
      </div>
    </div>
  </section>

  <!-- 2-Column Directory: 30% Filter Sidebar + 70% University Cards Column -->
  <main class="ub-uni-directory-section" id="ubUniDirectory" aria-label="University Directory">
    <div class="w-full px-4 md:px-6 xl:px-12">
      <div class="mx-auto" style="max-width: 1320px;">
        <div class="ub-uni-directory-grid">

          <!-- Left Column (30%): College Filters -->
          <aside class="ub-uni-filters" id="ubUniFiltersSidebar" aria-label="Filter Universities">
            <div class="ub-filter-header">
              <div class="ub-filter-heading-wrap">
                <h2 class="ub-filter-heading">Filter Colleges</h2>
                <span class="ub-filter-count-badge hidden" id="ubActiveFilterCount">0</span>
              </div>
              <button type="button" class="ub-filter-reset-btn" id="ubResetFiltersBtn">Reset All</button>
              <button type="button" class="ub-filter-close-btn" id="ubMobileFilterClose" aria-label="Close filters">&times;</button>
            </div>

            <!-- Search by University / Program -->
            <div class="ub-filter-group">
              <label for="ubFilterSearch" class="ub-filter-group-title block">Search University or Course</label>
              <div class="ub-filter-search-wrap">
                <svg class="ub-filter-search-icon" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <circle cx="11" cy="11" r="7" />
                  <line x1="21" y1="21" x2="16.65" y2="16.65" />
                </svg>
                <input
                  type="search"
                  id="ubFilterSearch"
                  class="ub-filter-search-input"
                  placeholder="e.g. IIM, IIT, Online MCA, Delhi..."
                />
              </div>
            </div>

            <!-- Academic Stream Checkboxes -->
            <div class="ub-filter-group">
              <h3 class="ub-filter-group-title">Academic Stream</h3>
              <div class="ub-filter-list" id="ubStreamFilterList"></div>
            </div>

            <!-- Degree Level Pills -->
            <div class="ub-filter-group">
              <h3 class="ub-filter-group-title">Degree Level</h3>
              <div class="ub-filter-level-pills" id="ubLevelPills">
                <button type="button" class="ub-level-pill is-active" data-level="all">All Levels</button>
                <button type="button" class="ub-level-pill" data-level="Undergraduate">Undergraduate</button>
                <button type="button" class="ub-level-pill" data-level="Postgraduate">Postgraduate</button>
                <button type="button" class="ub-level-pill" data-level="UG &amp; PG">UG &amp; PG</button>
              </div>
            </div>

            <!-- Study Location / City Checkboxes -->
            <div class="ub-filter-group">
              <h3 class="ub-filter-group-title">City / Study Hub</h3>
              <div class="ub-filter-list" id="ubCityFilterList"></div>
            </div>

            <!-- Fee Range Radio Group -->
            <div class="ub-filter-group">
              <h3 class="ub-filter-group-title">Fee Budget</h3>
              <div class="ub-filter-list" id="ubFeeFilterList">
                <label class="ub-filter-option">
                  <span class="ub-filter-option-left">
                    <input type="radio" name="ubFeeRange" value="all" checked />
                    <span>All Fee Ranges</span>
                  </span>
                </label>
                <label class="ub-filter-option">
                  <span class="ub-filter-option-left">
                    <input type="radio" name="ubFeeRange" value="under2" />
                    <span>Under &#8377; 2 Lakhs</span>
                  </span>
                </label>
                <label class="ub-filter-option">
                  <span class="ub-filter-option-left">
                    <input type="radio" name="ubFeeRange" value="2to10" />
                    <span>&#8377; 2 L &ndash; &#8377; 10 Lakhs</span>
                  </span>
                </label>
                <label class="ub-filter-option">
                  <span class="ub-filter-option-left">
                    <input type="radio" name="ubFeeRange" value="10plus" />
                    <span>&#8377; 10 Lakhs &amp; Above</span>
                  </span>
                </label>
              </div>
            </div>
          </aside>

          <!-- Right Column (70%): Results Toolbar + University Cards -->
          <section class="ub-uni-results-col" aria-label="Filtered Universities">
            <div class="ub-uni-results-toolbar">
              <div class="ub-uni-results-summary" id="ubResultsSummary">
                Showing <strong>60</strong> of <strong>60</strong> verified universities
              </div>

              <div class="ub-uni-toolbar-controls">
                <button type="button" class="ub-mobile-filter-toggle" id="ubMobileFilterToggle" aria-expanded="false">
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                    <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3" />
                  </svg>
                  <span>Filters</span>
                </button>

                <select id="ubSortSelect" class="ub-uni-sort-select" aria-label="Sort universities">
                  <option value="featured">Sort: Featured</option>
                  <option value="rating-desc">Rating: High to Low</option>
                  <option value="fee-asc">Fees: Low to High</option>
                  <option value="fee-desc">Fees: High to Low</option>
                  <option value="name-asc">Name: A to Z</option>
                </select>
              </div>
            </div>

            <div class="ub-active-chips hidden" id="ubActiveChips"></div>

            <!-- Same .ub-college-card grid as Home Page -->
            <div class="ub-uni-cards-grid" id="ubAllUniversitiesGrid"></div>
            <nav class="ub-directory-pagination hidden" id="ubUniversitiesPagination" aria-label="Universities pages"></nav>

            <div class="ub-uni-empty-state hidden" id="ubUniEmptyState">
              <h3 class="ub-uni-empty-title">No universities match these filters</h3>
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

  <script src="./assets/js/data/colleges-data.js?v=1"></script>
  <script src="./components/header.js?v=10"></script>
  <script src="./components/footer.js?v=5"></script>
  <script src="./assets/js/layout-interactions.js?v=2"></script>
  <script>
    document.addEventListener('DOMContentLoaded', () => {
      const allColleges = Array.isArray(window.UB_ALL_COLLEGES) ? window.UB_ALL_COLLEGES : [];
      const streamData = window.UB_COLLEGES_BY_STREAM || {};

      const gridEl = document.getElementById('ubAllUniversitiesGrid');
      const emptyEl = document.getElementById('ubUniEmptyState');
      const summaryEl = document.getElementById('ubResultsSummary');
      const activeChipsEl = document.getElementById('ubActiveChips');
      const badgeEl = document.getElementById('ubActiveFilterCount');
      const streamListEl = document.getElementById('ubStreamFilterList');
      const cityListEl = document.getElementById('ubCityFilterList');
      const searchInputEl = document.getElementById('ubFilterSearch');
      const heroSearchInputEl = document.getElementById('ubHeroSearchInput');
      const heroSearchFormEl = document.getElementById('ubHeroSearchForm');
      const heroBannerEl = document.getElementById('ubUniHeroBanner');
      const heroSlides = document.querySelectorAll('#ubHeroSlides .ub-uni-hero-slide');
      const heroDots = document.querySelectorAll('#ubHeroCarouselDots .ub-uni-carousel-dot');
      const heroCaptionEl = document.getElementById('ubHeroSlideCaption');
      const paginationEl = document.getElementById('ubUniversitiesPagination');
      const filterCloseBtn = document.getElementById('ubMobileFilterClose');
      const sortSelectEl = document.getElementById('ubSortSelect');
      const levelButtons = document.querySelectorAll('#ubLevelPills .ub-level-pill');
      const feeRadios = document.querySelectorAll('input[name="ubFeeRange"]');
      const resetBtn = document.getElementById('ubResetFiltersBtn');
      const emptyResetBtn = document.getElementById('ubEmptyResetBtn');
      const mobileFilterToggle = document.getElementById('ubMobileFilterToggle');
      const filtersSidebar = document.getElementById('ubUniFiltersSidebar');
      let currentPage = 1;
      const pageSize = 12;

      const state = {
        query: '',
        streams: new Set(),
        cities: new Set(),
        level: 'all',
        feeRange: 'all',
        sort: 'featured'
      };

      // Populate Stream checkboxes with counts
      const streamCounts = allColleges.reduce((acc, c) => {
        acc[c.stream] = (acc[c.stream] || 0) + 1;
        return acc;
      }, {});
      const orderedStreams = Object.keys(streamCounts);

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

      // Populate City checkboxes with counts (sorted by count desc, then alphabetically)
      const cityCounts = allColleges.reduce((acc, c) => {
        if (c.city) acc[c.city] = (acc[c.city] || 0) + 1;
        return acc;
      }, {});
      const orderedCities = Object.keys(cityCounts).sort((a, b) => {
        const diff = cityCounts[b] - cityCounts[a];
        return diff !== 0 ? diff : a.localeCompare(b);
      });

      if (cityListEl) {
        cityListEl.innerHTML = orderedCities
          .map(
            (city) => `
            <label class="ub-filter-option">
              <span class="ub-filter-option-left">
                <input type="checkbox" class="ub-city-checkbox" value="${city}" />
                <span>${city}</span>
              </span>
              <span class="ub-filter-option-count">${cityCounts[city]}</span>
            </label>
          `
          )
          .join('');
      }

      // Sync URL params (?stream=...&city=...&q=...)
      const params = new URLSearchParams(window.location.search);
      const paramStream = params.get('stream');
      const paramCity = params.get('city');
      const paramQ = params.get('q');

      if (paramStream && streamCounts[paramStream]) {
        state.streams.add(paramStream);
      }
      if (paramCity) {
        const matchedCity = orderedCities.find((c) => c.toLowerCase().includes(paramCity.toLowerCase()));
        if (matchedCity) state.cities.add(matchedCity);
      }
      if (paramQ) {
        state.query = paramQ.trim();
        if (searchInputEl) searchInputEl.value = state.query;
      }

      function syncInputsFromState() {
        document.querySelectorAll('.ub-stream-checkbox').forEach((cb) => {
          cb.checked = state.streams.has(cb.value);
        });
        document.querySelectorAll('.ub-city-checkbox').forEach((cb) => {
          cb.checked = state.cities.has(cb.value);
        });
        levelButtons.forEach((btn) => {
          btn.classList.toggle('is-active', btn.getAttribute('data-level') === state.level);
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

      function matchesFee(feeLakhs, rangeKey) {
        if (rangeKey === 'under2') return feeLakhs < 2;
        if (rangeKey === '2to10') return feeLakhs >= 2 && feeLakhs <= 10;
        if (rangeKey === '10plus') return feeLakhs > 10;
        return true;
      }

      function applyFiltersAndRender(resetPage = true) {
        if (resetPage) currentPage = 1;
        const q = state.query.trim().toLowerCase();

        let filtered = allColleges.filter((col) => {
          if (state.streams.size > 0 && !state.streams.has(col.stream)) return false;
          if (state.cities.size > 0 && !state.cities.has(col.city)) return false;
          if (state.level !== 'all' && col.degreeLevel !== state.level) return false;
          if (!matchesFee(col.feeLakhs, state.feeRange)) return false;
          if (q) {
            const haystack = `${col.name} ${col.initials} ${col.location} ${col.program} ${col.stream}`.toLowerCase();
            if (!haystack.includes(q)) return false;
          }
          return true;
        });

        if (state.sort === 'rating-desc') {
          filtered = filtered.slice().sort((a, b) => b.ratingScore - a.ratingScore);
        } else if (state.sort === 'fee-asc') {
          filtered = filtered.slice().sort((a, b) => a.feeLakhs - b.feeLakhs);
        } else if (state.sort === 'fee-desc') {
          filtered = filtered.slice().sort((a, b) => b.feeLakhs - a.feeLakhs);
        } else if (state.sort === 'name-asc') {
          filtered = filtered.slice().sort((a, b) => a.name.localeCompare(b.name));
        }

        if (summaryEl) {
          summaryEl.innerHTML = `Showing <strong>${filtered.length}</strong> of <strong>${allColleges.length}</strong> verified universities`;
        }

        // Update active chips & count badge
        const chips = [];
        if (q) chips.push({ type: 'query', value: state.query, label: `Search: "${state.query}"` });
        state.streams.forEach((s) => chips.push({ type: 'stream', value: s, label: s }));
        if (state.level !== 'all') chips.push({ type: 'level', value: state.level, label: state.level });
        state.cities.forEach((c) => chips.push({ type: 'city', value: c, label: c }));
        if (state.feeRange !== 'all') {
          const feeLabels = { under2: 'Under ₹ 2 L', '2to10': '₹ 2 L – 10 L', '10plus': '₹ 10 L+' };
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
              .map((col) => window.renderUniversityStudioCard(col, './index.php#courses-fees'))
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
        state.streams.clear();
        state.cities.clear();
        state.level = 'all';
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
          if (heroSearchInputEl) {
            state.query = heroSearchInputEl.value;
          }
          syncInputsFromState();
          applyFiltersAndRender();
          const dirEl = document.getElementById('ubUniDirectory');
          if (dirEl) dirEl.scrollIntoView({ behavior: 'smooth' });
        });
      }

      // Hero Image Carousel Controls & Autoplay
      if (heroSlides.length > 0) {
        let activeSlideIdx = 0;
        let carouselTimer = null;

        const showHeroSlide = (nextIdx) => {
          activeSlideIdx = ((nextIdx % heroSlides.length) + heroSlides.length) % heroSlides.length;
          heroSlides.forEach((slide, i) => {
            slide.classList.toggle('is-active', i === activeSlideIdx);
          });
          heroDots.forEach((dot, i) => {
            dot.classList.toggle('is-active', i === activeSlideIdx);
          });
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

      if (streamListEl) {
        streamListEl.addEventListener('change', (e) => {
          if (e.target && e.target.classList.contains('ub-stream-checkbox')) {
            if (e.target.checked) state.streams.add(e.target.value);
            else state.streams.delete(e.target.value);
            applyFiltersAndRender();
          }
        });
      }

      if (cityListEl) {
        cityListEl.addEventListener('change', (e) => {
          if (e.target && e.target.classList.contains('ub-city-checkbox')) {
            if (e.target.checked) state.cities.add(e.target.value);
            else state.cities.delete(e.target.value);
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
          if (type === 'stream') state.streams.delete(val);
          if (type === 'city') state.cities.delete(val);
          if (type === 'level') state.level = 'all';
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

      // Allow top header Search Overlay to live-filter when already on universities.php
      window.ubApplyExternalSearch = function (q) {
        state.query = q || '';
        syncInputsFromState();
        applyFiltersAndRender();
        const dirEl = document.getElementById('ubUniDirectory');
        if (dirEl) dirEl.scrollIntoView({ behavior: 'smooth' });
      };

      syncInputsFromState();
      applyFiltersAndRender();
    });
  </script>
</body>
</html>
