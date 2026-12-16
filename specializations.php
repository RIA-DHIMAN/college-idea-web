<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Explore Program Specializations | College Idea</title>
  <meta name="description" content="Explore specializations across business, technology, science, and other study areas. Find a focus that fits your goals." />
  <link rel="icon" type="image/png" href="./images/favicon.png" />
  <?php require __DIR__ . '/components/head-assets.php'; ?>
</head>
<body data-ub-page="specializations">
  <?php require __DIR__ . '/components/header-mount.php'; ?>

  <main class="ub-specializations-page">
    <section class="ub-uni-hero-section" aria-labelledby="ubSpecializationsTitle">
      <div class="w-full px-4 md:px-6 xl:px-12"><div class="mx-auto" style="max-width:1320px;">
        <div class="ub-uni-hero-banner ub-specializations-hero" id="ubSpecializationHero">
          <div class="ub-uni-hero-slides" id="ubSpecializationHeroSlides" aria-hidden="true">
            <div class="ub-uni-hero-slide is-active" data-caption="Business &amp; Management"><img src="./images/courses/mba.jpg" alt="" class="ub-uni-hero-bg-img" /></div>
            <div class="ub-uni-hero-slide" data-caption="Technology &amp; Computing"><img src="./images/courses/datascience.jpg" alt="" class="ub-uni-hero-bg-img" /></div>
            <div class="ub-uni-hero-slide" data-caption="Engineering &amp; Innovation"><img src="./images/courses/btech.jpg" alt="" class="ub-uni-hero-bg-img" /></div>
            <div class="ub-uni-hero-slide" data-caption="Commerce &amp; Finance"><img src="./images/courses/bcom.jpg" alt="" class="ub-uni-hero-bg-img" /></div>
            <div class="ub-uni-hero-slide" data-caption="Creative &amp; Applied Studies"><img src="./images/courses/bba.jpg" alt="" class="ub-uni-hero-bg-img" /></div>
          </div>
          <div class="ub-uni-hero-scrim" aria-hidden="true"></div>
          <div class="ub-uni-hero-copy">
            <span class="ub-uni-hero-eyebrow">Make your degree your own</span>
            <h1 class="ub-uni-hero-title" id="ubSpecializationsTitle">Explore specializations</h1>
            <p class="ub-uni-hero-desc">Go beyond the degree title. Find a subject focus that matches what you want to learn and where you want to go.</p>
            <form class="ub-uni-hero-search-form ub-specializations-search" id="ubSpecializationSearchForm" role="search">
              <span class="ub-uni-hero-search-icon" aria-hidden="true"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="7" /><line x1="21" y1="21" x2="16.65" y2="16.65" /></svg></span>
              <input type="search" id="ubSpecializationSearch" class="ub-uni-hero-search-input" placeholder="Search a subject or skill..." aria-label="Search specializations" autocomplete="off" />
              <button type="submit" class="ub-uni-hero-search-btn"><span>Search</span><span aria-hidden="true">&#8594;</span></button>
            </form>
            <div class="ub-uni-carousel-bar">
              <span class="ub-uni-slide-caption" id="ubSpecializationHeroCaption">Business &amp; Management</span>
              <div class="ub-uni-carousel-dots" id="ubSpecializationHeroDots" role="tablist" aria-label="Specialization showcase slides">
                <button type="button" class="ub-uni-carousel-dot is-active" data-slide="0" aria-label="Business and Management"></button>
                <button type="button" class="ub-uni-carousel-dot" data-slide="1" aria-label="Technology and Computing"></button>
                <button type="button" class="ub-uni-carousel-dot" data-slide="2" aria-label="Engineering and Innovation"></button>
                <button type="button" class="ub-uni-carousel-dot" data-slide="3" aria-label="Commerce and Finance"></button>
                <button type="button" class="ub-uni-carousel-dot" data-slide="4" aria-label="Creative and Applied Studies"></button>
              </div>
            </div>
          </div>
          <nav class="ub-detail-breadcrumb ub-hero-breadcrumb" aria-label="Breadcrumb"><a href="./index.php">Home</a><span aria-hidden="true">/</span><span class="is-current">Specializations</span></nav>
        </div>
      </div></div>
    </section>

    <section class="ub-uni-directory-section ub-specializations-directory" id="ubSpecializationDirectory" aria-label="Specializations directory">
      <div class="w-full px-4 md:px-6 xl:px-12"><div class="mx-auto" style="max-width:1320px;">
        <div class="ub-uni-directory-grid">
          <aside class="ub-uni-filters" id="ubSpecializationFiltersSidebar" aria-label="Filter specializations">
            <div class="ub-filter-header">
              <div class="ub-filter-heading-wrap"><h2 class="ub-filter-heading">Filter Specializations</h2><span class="ub-filter-count-badge hidden" id="ubSpecializationFilterCount">0</span></div>
              <button type="button" class="ub-filter-reset-btn" id="ubSpecializationReset">Reset All</button>
              <button type="button" class="ub-filter-close-btn" id="ubSpecializationFilterClose" aria-label="Close filters">&times;</button>
            </div>
            <div class="ub-filter-group">
              <label for="ubSpecializationSidebarSearch" class="ub-filter-group-title block">Search by subject or skill</label>
              <div class="ub-filter-search-wrap"><svg class="ub-filter-search-icon" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="7" /><line x1="21" y1="21" x2="16.65" y2="16.65" /></svg><input type="search" id="ubSpecializationSidebarSearch" class="ub-filter-search-input" placeholder="e.g. Finance, AI, Marketing..." /></div>
            </div>
            <div class="ub-filter-group"><h3 class="ub-filter-group-title">Discipline</h3><div class="ub-filter-list" id="ubSpecializationFilters" aria-label="Filter by discipline"></div></div>
            <div class="ub-filter-group">
              <h3 class="ub-filter-group-title">Study Level</h3>
              <div class="ub-filter-level-pills" id="ubSpecializationLevels">
                <button type="button" class="ub-level-pill is-active" data-level="all">All Levels</button>
                <button type="button" class="ub-level-pill" data-level="Undergraduate">Undergraduate</button>
                <button type="button" class="ub-level-pill" data-level="Postgraduate">Postgraduate</button>
                <button type="button" class="ub-level-pill" data-level="Executive">Executive</button>
              </div>
            </div>
          </aside>

          <section class="ub-uni-results-col" aria-label="Filtered specializations">
            <div class="ub-specializations-results-heading"><div><span class="ub-about-kicker">Browse by focus</span><h2 id="ubSpecializationGridTitle">Find what you want to focus on.</h2></div><p id="ubSpecializationCount" aria-live="polite">Browse specializations across our listed programs.</p></div>
            <div class="ub-uni-results-toolbar">
              <div class="ub-uni-results-summary" id="ubSpecializationResultsSummary">Browse specializations across our listed programs.</div>
              <div class="ub-uni-toolbar-controls">
                <button type="button" class="ub-mobile-filter-toggle" id="ubSpecializationFilterToggle" aria-expanded="false"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="22 3 2 3 10 12.46 14 12.46 14 19 10 21 10 12.46" /></svg><span>Filters</span></button>
                <select id="ubSpecializationSort" class="ub-uni-sort-select" aria-label="Sort specializations"><option value="featured">Sort: Featured</option><option value="name-asc">Name: A to Z</option></select>
              </div>
            </div>
            <div class="ub-active-chips hidden" id="ubSpecializationActiveChips"></div>
            <div class="ub-specialization-grid" id="ubSpecializationGrid" data-load-more-grid></div>
            <div class="ub-specialization-empty hidden" id="ubSpecializationEmpty" role="status">No specializations match these filters. Try adjusting your search or discipline.</div>
          </section>
        </div>
      </div></div>
    </section>
  </main>

  <?php require __DIR__ . '/components/footer-mount.php'; ?>
  <script src="./assets/js/data/programs-data.js?v=1"></script>
  <script src="./components/header.js?v=10"></script>
  <script src="./components/footer.js?v=5"></script>
  <script src="./assets/js/layout-interactions.js?v=2"></script>
  <script src="./assets/js/specializations-page.js?v=1"></script>
  <script src="./assets/js/load-more-cards.js?v=1"></script>
</body>
</html>
