<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Search Universities and Programs | College Idea</title>
  <meta name="description" content="Search College Idea for universities, academic programs, and departments to find study options that match your goals." />
  <link rel="icon" type="image/png" href="./images/favicon.png" />
  <?php require __DIR__ . '/components/head-assets.php'; ?>
</head>
<body data-ub-page="search">
  <?php require __DIR__ . '/components/header-mount.php'; ?>

  <main class="ub-search-page">
    <section class="ub-uni-hero-section" aria-labelledby="ubSearchPageTitle">
      <div class="w-full px-4 md:px-6 xl:px-12"><div class="mx-auto" style="max-width:1320px;">
        <div class="ub-uni-hero-banner ub-dept-hero">
          <img src="./images/loc/banglore.webp" alt="University campus in Bengaluru" class="ub-dept-hero-image" />
          <div class="ub-uni-hero-scrim" aria-hidden="true"></div>
          <div class="ub-uni-hero-copy">
            <span class="ub-uni-hero-eyebrow">Explore your options</span>
            <h1 class="ub-uni-hero-title" id="ubSearchPageTitle">What would you like to study?</h1>
            <p class="ub-uni-hero-desc">Search colleges, programs, and departments in one place.</p>
            <form class="ub-uni-hero-search-form ub-search-page-form" id="ubSearchPageForm" role="search">
              <span class="ub-uni-hero-search-icon" aria-hidden="true">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="7" /><line x1="21" y1="21" x2="16.65" y2="16.65" /></svg>
              </span>
              <input type="search" id="ubSearchPageInput" class="ub-uni-hero-search-input" name="q" placeholder="Try Online MBA, engineering, Delhi..." aria-label="Search colleges, programs, and departments" autocomplete="off" />
              <button type="submit" class="ub-uni-hero-search-btn"><span>Search</span><span aria-hidden="true">&#8594;</span></button>
            </form>
          </div>
        <nav class="ub-detail-breadcrumb ub-hero-breadcrumb" aria-label="Breadcrumb">
          <a href="./index.php">Home</a><span aria-hidden="true">/</span><span class="is-current">Search</span>
        </nav>
        </div>
      </div></div>
    </section>

    <section class="ub-search-page-content" aria-labelledby="ubSearchResultsTitle">
      <div class="w-full px-4 md:px-6 xl:px-12"><div class="mx-auto" style="max-width:1320px;">
        <div class="ub-search-page-heading">
          <div><span class="ub-about-kicker">A clearer way to choose</span><h2 id="ubSearchResultsTitle">Explore your options.</h2></div>
          <p id="ubSearchResultCount" aria-live="polite">Enter a search to see matching options.</p>
        </div>

        <div class="ub-search-page-filters" role="tablist" aria-label="Filter search results">
          <button type="button" class="ub-detail-level-tab is-active" role="tab" aria-selected="true" data-search-type="all">All</button>
          <button type="button" class="ub-detail-level-tab" role="tab" aria-selected="false" data-search-type="college">Universities</button>
          <button type="button" class="ub-detail-level-tab" role="tab" aria-selected="false" data-search-type="program">Programs</button>
          <button type="button" class="ub-detail-level-tab" role="tab" aria-selected="false" data-search-type="department">Departments</button>
        </div>

        <div class="ub-search-suggestions" aria-label="Popular searches">
          <span>Try:</span>
          <button type="button" data-search-suggestion="Online MBA">Online MBA</button>
          <button type="button" data-search-suggestion="Engineering">Engineering</button>
          <button type="button" data-search-suggestion="Delhi">Delhi</button>
          <button type="button" data-search-suggestion="Data Science">Data Science</button>
        </div>

        <div class="ub-uni-cards-grid ub-search-results-grid" id="ubSearchResults" aria-live="polite"></div>
        <div class="ub-search-empty" id="ubSearchEmpty" role="status">Start with a program, university, subject, or city.</div>
        <button type="button" class="ub-search-more-btn hidden" id="ubSearchMore">Show more results</button>
      </div></div>
    </section>
  </main>

  <?php require __DIR__ . '/components/footer-mount.php'; ?>
  <script src="./assets/js/data/colleges-data.js?v=1"></script>
  <script src="./assets/js/data/programs-data.js?v=1"></script>
  <script src="./components/header.js?v=10"></script>
  <script src="./components/footer.js?v=5"></script>
  <script src="./assets/js/layout-interactions.js?v=2"></script>
  <script src="./assets/js/search-page.js?v=1"></script>
</body>
</html>
