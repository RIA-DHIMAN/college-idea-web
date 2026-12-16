<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Compare Colleges and Programs | College Idea</title>
  <meta name="description" content="Compare colleges and programs side by side by fees, location, study mode, duration, accreditation, and outcomes." />
  <link rel="icon" type="image/png" href="./images/favicon.png" />
  <?php require __DIR__ . '/components/head-assets.php'; ?>
</head>
<body data-ub-page="compare">
  <?php require __DIR__ . '/components/header-mount.php'; ?>

  <main class="ub-compare-page">
    <section class="ub-uni-hero-section" aria-labelledby="ubComparePageTitle">
      <div class="w-full px-4 md:px-6 xl:px-12"><div class="mx-auto" style="max-width:1320px;">
        <div class="ub-uni-hero-banner ub-dept-hero">
          <img src="./images/courses/mba.jpg" alt="Students comparing study options" class="ub-dept-hero-image" />
          <div class="ub-uni-hero-scrim" aria-hidden="true"></div>
          <div class="ub-uni-hero-copy">
            <span class="ub-uni-hero-eyebrow">Make an informed choice</span>
            <h1 class="ub-uni-hero-title" id="ubComparePageTitle">Compare colleges and programs</h1>
            <p class="ub-uni-hero-desc">Put two options side by side and compare the details that matter to your next step.</p>
          </div>
        <nav class="ub-detail-breadcrumb ub-hero-breadcrumb" aria-label="Breadcrumb">
          <a href="./index.php">Home</a><span aria-hidden="true">/</span><span class="is-current">Compare</span>
        </nav>
        </div>
      </div></div>
    </section>

    <section class="ub-compare-content" aria-labelledby="ubCompareHeading">
      <div class="w-full px-4 md:px-6 xl:px-12"><div class="mx-auto" style="max-width:1320px;">
        <div class="ub-compare-section-heading">
          <div><span class="ub-about-kicker">Side-by-side, at a glance</span><h2 id="ubCompareHeading">Find the option that fits you.</h2></div>
          <p>Choose three colleges or three programs to compare their key details.</p>
        </div>

        <div class="ub-detail-card ub-compare-panel">
          <div class="ub-compare-tabs" role="tablist" aria-label="Choose what to compare">
            <button type="button" class="ub-detail-level-tab is-active" id="ubCompareCollegeTab" role="tab" aria-selected="true" aria-controls="ubCompareWorkspace" data-compare-mode="college">Colleges</button>
            <button type="button" class="ub-detail-level-tab" id="ubCompareProgramTab" role="tab" aria-selected="false" aria-controls="ubCompareWorkspace" data-compare-mode="program">Programs</button>
          </div>

          <div id="ubCompareWorkspace" role="tabpanel" aria-labelledby="ubCompareCollegeTab">
            <div class="ub-compare-tools">
              <button type="button" class="ub-compare-swap" id="ubCompareSwap" aria-label="Rotate the selected options" title="Rotate options">&#8635; Rotate</button>
            </div>
            <div class="ub-compare-selectors">
              <label class="ub-compare-field"><span>Option 1</span><select id="ubCompareSelectA" class="ub-cmp-select" aria-label="Select first option"></select></label>
              <label class="ub-compare-field"><span>Option 2</span><select id="ubCompareSelectB" class="ub-cmp-select" aria-label="Select second option"></select></label>
              <label class="ub-compare-field"><span>Option 3</span><select id="ubCompareSelectC" class="ub-cmp-select" aria-label="Select third option"></select></label>
            </div>

            <div class="ub-cmp-matchup ub-compare-matchup" id="ubCompareCards" aria-live="polite"></div>
            <p class="ub-detail-section-sub">Highlighted cells show the highest outcome or lowest fee among the selected options.</p>
            <div class="ub-cmp-matrix ub-compare-matrix" id="ubCompareMatrix" role="region" aria-label="Side-by-side comparison details"></div>
          </div>
        </div>
      </div></div>
    </section>
  </main>

  <?php require __DIR__ . '/components/footer-mount.php'; ?>
  <script src="./assets/js/data/colleges-data.js?v=1"></script>
  <script src="./assets/js/data/programs-data.js?v=1"></script>
  <script src="./components/header.js?v=10"></script>
  <script src="./components/footer.js?v=5"></script>
  <script src="./assets/js/layout-interactions.js?v=2"></script>
  <script src="./assets/js/compare-page.js?v=5"></script>
</body>
</html>
