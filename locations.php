<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Study Locations Across India | College Idea</title>
  <meta name="description" content="Explore popular study locations across India and find universities by city, campus, and academic options." />
  <link rel="icon" type="image/png" href="./images/favicon.png" />
  <?php require __DIR__ . '/components/head-assets.php'; ?>
</head>
<body data-ub-page="locations">
  <?php require __DIR__ . '/components/header-mount.php'; ?>

  <main class="ub-locations-directory-page">
    <section class="ub-uni-hero-section" aria-labelledby="ubLocationsPageTitle">
      <div class="w-full px-4 md:px-6 xl:px-12"><div class="mx-auto" style="max-width:1320px;">
        <div class="ub-uni-hero-banner ub-dept-hero ub-locations-hero">
          <img src="./images/loc/ahemdabad.webp" alt="Campus architecture in Ahmedabad" class="ub-dept-hero-image" />
          <div class="ub-uni-hero-scrim" aria-hidden="true"></div>
          <div class="ub-uni-hero-copy">
            <span class="ub-uni-hero-eyebrow">Find your place to learn</span>
            <h1 class="ub-uni-hero-title" id="ubLocationsPageTitle">Explore study locations</h1>
            <p class="ub-uni-hero-desc">From lively metros to focused campus towns, find a city that feels right for your next chapter.</p>
            <form class="ub-uni-hero-search-form ub-locations-search-form" id="ubLocationsSearchForm" role="search">
              <span class="ub-uni-hero-search-icon" aria-hidden="true">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="7" /><line x1="21" y1="21" x2="16.65" y2="16.65" /></svg>
              </span>
              <input type="search" id="ubLocationsSearch" class="ub-uni-hero-search-input" placeholder="Search a city or state..." aria-label="Search study locations" autocomplete="off" />
              <button type="submit" class="ub-uni-hero-search-btn"><span>Find a city</span><span aria-hidden="true">&#8594;</span></button>
            </form>
          </div>
          <div class="ub-locations-hero-stamp" aria-hidden="true"><span>Explore</span><strong>India</strong><span>One campus at a time</span></div>
        <nav class="ub-detail-breadcrumb ub-hero-breadcrumb" aria-label="Breadcrumb">
          <a href="./index.php">Home</a><span aria-hidden="true">/</span><span class="is-current">Study Locations</span>
        </nav>
        </div>
      </div></div>
    </section>

    <section class="ub-locations-directory" aria-labelledby="ubLocationGridTitle">
      <div class="w-full px-4 md:px-6 xl:px-12"><div class="mx-auto" style="max-width:1320px;">
        <div class="ub-locations-directory-heading">
          <div><span class="ub-about-kicker">A map of possibilities</span><h2 id="ubLocationGridTitle">Choose a city to explore.</h2></div>
          <p id="ubLocationCount" aria-live="polite">Explore popular education hubs across India.</p>
        </div>
        <div class="ub-location-region-filters" role="group" aria-label="Filter by region">
          <button type="button" class="is-active" data-location-region="all" aria-pressed="true">All locations</button>
          <button type="button" data-location-region="north" aria-pressed="false">North</button>
          <button type="button" data-location-region="west" aria-pressed="false">West</button>
          <button type="button" data-location-region="south" aria-pressed="false">South</button>
          <button type="button" data-location-region="east" aria-pressed="false">East</button>
        </div>
        <div class="ub-location-city-grid" id="ubLocationCityGrid" data-load-more-grid></div>
        <div class="ub-location-empty hidden" id="ubLocationEmpty" role="status">No locations match your search. Try another city or state.</div>
      </div></div>
    </section>

    <section class="ub-location-guide" aria-labelledby="ubLocationGuideTitle">
      <div class="w-full px-4 md:px-6 xl:px-12"><div class="mx-auto ub-location-guide-inner" style="max-width:1320px;">
        <div><span class="ub-about-kicker">Your next step</span><h2 id="ubLocationGuideTitle">Found a city that feels right?</h2><p>Explore the colleges in that location, compare programs, and see what each campus offers.</p></div>
        <a href="./universities.php">Browse all universities <span aria-hidden="true">&#8599;</span></a>
      </div></div>
    </section>
  </main>

  <?php require __DIR__ . '/components/footer-mount.php'; ?>
  <script src="./assets/js/data/colleges-data.js?v=1"></script>
  <script src="./components/header.js?v=10"></script>
  <script src="./components/footer.js?v=5"></script>
  <script src="./assets/js/layout-interactions.js?v=2"></script>
  <script src="./assets/js/locations-page.js?v=1"></script>
  <script src="./assets/js/load-more-cards.js?v=1"></script>
</body>
</html>
