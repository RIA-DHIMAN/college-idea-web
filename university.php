<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title id="ubDocTitle">University Profile | College Idea India</title>
  <link rel="icon" type="image/png" href="./images/favicon.png" />

  <!-- Tailwind CSS CDN -->
  <?php require __DIR__ . '/components/head-assets.php'; ?>
</head>
<body data-ub-page="university">

  <!-- Common Top Pill Navbar (rendered by shared components) -->
  <?php require __DIR__ . '/components/header-mount.php'; ?>

  <!-- Clean, Minimalist Container Hero Banner (40vh) + Breadcrumb Below -->
  <section class="ub-detail-hero-section" aria-labelledby="ubUniNameHeading">
    <div class="w-full px-4 md:px-6 xl:px-12">
      <div class="mx-auto" style="max-width: 1320px;">

        <div class="ub-detail-hero-banner">
          <img src="./images/loc/delhi.webp" alt="" class="ub-detail-hero-bg" id="ubHeroCoverBg" />
          <div class="ub-detail-hero-scrim" aria-hidden="true"></div>

          <div class="ub-detail-hero-copy">
            <span class="ub-detail-hero-eyebrow" id="ubHeroEyebrow">NAAC A++ &middot; Est. 1996</span>
            <h1 class="ub-detail-title" id="ubUniNameHeading">University Name</h1>
            <p class="ub-detail-subline">
              <span id="ubHeroLocationWrap">City, State</span>
              <span aria-hidden="true">&middot;</span>
              <span id="ubHeroTypeWrap">Institution Type</span>
            </p>
          </div>
        <nav class="ub-detail-breadcrumb ub-hero-breadcrumb" aria-label="Breadcrumb">
          <a href="./index.php">Home</a>
          <span aria-hidden="true">/</span>
          <a href="./universities.php">Universities</a>
          <span aria-hidden="true">/</span>
          <a href="./universities.php" id="ubBreadcrumbStream">Stream</a>
          <span aria-hidden="true">/</span>
          <span class="is-current" id="ubBreadcrumbName">University Profile</span>
        </nav>

        </div>

      </div>
    </div>
  </section>

  <!-- Main 2-Column Layout: Left Sticky Card + Right Structured Content -->
  <main class="ub-detail-body-section">
    <div class="w-full px-4 md:px-6 xl:px-12">
      <div class="mx-auto" style="max-width: 1320px;">
        <div class="ub-detail-layout">

          <!-- LEFT: Sticky University Snapshot & Contact Card -->
          <aside class="ub-detail-sidebar" aria-label="Institution Snapshot and Contact">
            <div class="ub-sidebar-preview-media">
              <img src="./images/loc/delhi.webp" alt="Campus Preview" id="ubSidebarImg" />
              <span class="ub-sidebar-crest-pill" id="ubSidebarCrest">UNIV</span>
              <span class="ub-sidebar-rating-pill">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="#fbbf24" aria-hidden="true">
                  <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                </svg>
                <span id="ubSidebarRating">4.8 / 5 (650 Reviews)</span>
              </span>
            </div>

            <h2 class="ub-sidebar-title" id="ubSidebarTitle">Institution Name</h2>
            <p class="ub-sidebar-sub" id="ubSidebarSub">Category &middot; City, State</p>

            <div class="ub-sidebar-map-card" aria-label="Campus Google Map">
              <div class="ub-sidebar-map-head">
                <div class="ub-sidebar-map-title">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                  <span>Campus Map</span>
                </div>
                <a href="#" target="_blank" rel="noopener noreferrer" class="ub-sidebar-map-link" id="ubSidebarMapLink">
                  <span>Open Maps</span>
                  <span aria-hidden="true">&#8599;</span>
                </a>
              </div>
              <div class="ub-sidebar-map-frame">
                <iframe
                  id="ubSidebarMapFrame"
                  title="Campus location on Google Maps"
                  loading="lazy"
                  referrerpolicy="no-referrer-when-downgrade"
                  allowfullscreen
                ></iframe>
              </div>
              <p class="ub-sidebar-map-footer" id="ubSidebarMapAddress">Campus Address</p>
            </div>

            <div class="ub-sidebar-icon-bar" aria-label="Quick university actions">
              <button type="button" class="ub-icon-action ub-icon-action--primary" id="ubSidebarCallbackBtn" title="Enquire &amp; Request Brochure" aria-label="Enquire &amp; Request Brochure">
                <span class="ub-icon-circle">
                  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                  </svg>
                </span>
                <span class="ub-icon-lbl">Enquire</span>
              </button>

              <a href="#" target="_blank" rel="noopener noreferrer" class="ub-icon-action" id="ubSidebarIconWeb" title="Official Website" aria-label="Visit Official Website">
                <span class="ub-icon-circle">
                  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                    <circle cx="12" cy="12" r="10" />
                    <line x1="2" y1="12" x2="22" y2="12" />
                    <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
                  </svg>
                </span>
                <span class="ub-icon-lbl">Web</span>
              </a>

              <a href="#" class="ub-icon-action" id="ubSidebarIconMail" title="Admissions Email" aria-label="Send Admissions Email">
                <span class="ub-icon-circle">
                  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                    <polyline points="22,6 12,13 2,6" />
                  </svg>
                </span>
                <span class="ub-icon-lbl">Mail</span>
              </a>

              <a href="#" class="ub-icon-action" id="ubSidebarIconCall" title="Call Helpline" aria-label="Call Helpline">
                <span class="ub-icon-circle">
                  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                  </svg>
                </span>
                <span class="ub-icon-lbl">Call</span>
              </a>

              <a href="./universities.php" class="ub-icon-action" id="ubSidebarMoreLink" title="All Universities" aria-label="Browse All Universities">
                <span class="ub-icon-circle">
                  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                    <rect x="3" y="3" width="7" height="7" rx="1" />
                    <rect x="14" y="3" width="7" height="7" rx="1" />
                    <rect x="3" y="14" width="7" height="7" rx="1" />
                    <rect x="14" y="14" width="7" height="7" rx="1" />
                  </svg>
                </span>
                <span class="ub-icon-lbl">All</span>
              </a>
            </div>
          </aside>

          <!-- RIGHT: Structured Minimal Content -->
          <div class="ub-detail-main-col">

            <!-- About Institution -->
            <section class="ub-detail-card" aria-labelledby="ubAboutHeading">
              <div class="ub-detail-card-head">
                <h2 class="ub-detail-section-title" id="ubAboutHeading">About Institution</h2>
                <span class="ub-detail-section-sub" id="ubAboutAffiliationTag">UGC &amp; NAAC Verified</span>
              </div>
              <p class="ub-detail-about-text ub-about-clamped" id="ubAboutText"></p>
              <button type="button" class="ub-readmore-link" id="ubAboutReadMore">Read more &#8595;</button>

              <div class="ub-detail-fact-grid">
                <div class="ub-detail-fact-box">
                  <div class="ub-detail-fact-lbl">Institution Type</div>
                  <div class="ub-detail-fact-val" id="ubFactType">-</div>
                </div>
                <div class="ub-detail-fact-box">
                  <div class="ub-detail-fact-lbl">Category</div>
                  <div class="ub-detail-fact-val" id="ubFactCategory">-</div>
                </div>
                <div class="ub-detail-fact-box">
                  <div class="ub-detail-fact-lbl">Established Year</div>
                  <div class="ub-detail-fact-val" id="ubFactEst">-</div>
                </div>
                <div class="ub-detail-fact-box">
                  <div class="ub-detail-fact-lbl">Affiliation</div>
                  <div class="ub-detail-fact-val" id="ubFactAffiliation">-</div>
                </div>
              </div>
            </section>

            <!-- 6 Minimal Highlights Grid -->
            <section class="ub-detail-kpis" aria-label="Key Institution Metrics">
              <div class="ub-detail-kpi-card">
                <div class="ub-detail-kpi-lbl">Campus Area</div>
                <div class="ub-detail-kpi-val" id="ubKpiCampus">120 Acres</div>
              </div>
              <div class="ub-detail-kpi-card">
                <div class="ub-detail-kpi-lbl">Accreditation</div>
                <div class="ub-detail-kpi-val" id="ubKpiAccreditation">NAAC A++</div>
              </div>
              <div class="ub-detail-kpi-card">
                <div class="ub-detail-kpi-lbl">Total Students</div>
                <div class="ub-detail-kpi-val" id="ubKpiStudents">5,400+</div>
              </div>
              <div class="ub-detail-kpi-card">
                <div class="ub-detail-kpi-lbl">Total Faculty</div>
                <div class="ub-detail-kpi-val" id="ubKpiFaculty">320+</div>
              </div>
              <div class="ub-detail-kpi-card">
                <div class="ub-detail-kpi-lbl">Average Annual Fee</div>
                <div class="ub-detail-kpi-val" id="ubKpiAnnualFee">₹ 1,25,000 / yr</div>
              </div>
              <div class="ub-detail-kpi-card">
                <div class="ub-detail-kpi-lbl">Placement Rate</div>
                <div class="ub-detail-kpi-val" id="ubKpiPlacement">96%</div>
              </div>
            </section>

            <!-- Programs Offered (UG, PG, Doctoral) in Programs Page Studio Card Design -->
            <section class="ub-detail-card" id="ubUniCourses" aria-labelledby="ubCoursesOfferedHeading">
              <div class="ub-detail-card-head">
                <div>
                  <h2 class="ub-detail-section-title" id="ubCoursesOfferedHeading">Programs Offered (UG, PG &amp; Doctoral)</h2>
                  <div class="ub-detail-section-sub">Filter by degree track and click any card to enquire directly</div>
                </div>

                <div class="ub-detail-level-tabs" id="ubCourseLevelTabs" role="tablist" aria-label="Filter university programs by level">
                  <button type="button" class="ub-detail-level-tab is-active" data-level="all" aria-selected="true">All</button>
                  <button type="button" class="ub-detail-level-tab" data-level="ug" aria-selected="false">UG</button>
                  <button type="button" class="ub-detail-level-tab" data-level="pg" aria-selected="false">PG</button>
                  <button type="button" class="ub-detail-level-tab" data-level="doc" aria-selected="false">Doctoral</button>
                </div>
              </div>

              <div class="ub-detail-courses-grid" id="ubDetailCoursesGrid"></div>
              <div class="ub-courses-more-wrap">
                <button type="button" class="ub-readmore-pill hidden" id="ubCoursesShowMoreBtn">Show More Programs</button>
              </div>
            </section>

            <!-- Placements & Career Outcomes (Image-Centric Showcase) -->
            <section class="ub-detail-card ub-outcomes-visual-card" id="ubOutcomesSection" aria-labelledby="ubOutcomesHeading">
              <img src="./images/loc/delhi.webp" alt="" class="ub-outcomes-bg-img" id="ubOutcomesBgImg" />
              <div class="ub-outcomes-scrim" aria-hidden="true"></div>

              <div class="ub-outcomes-visual-content">
                <div class="ub-detail-card-head">
                  <div>
                    <h2 class="ub-detail-section-title" id="ubOutcomesHeading">Placements &amp; Career Outcomes</h2>
                    <div class="ub-detail-section-sub">Key campus placement highlights and return on investment</div>
                  </div>
                  <span class="ub-outcomes-aid-pill" id="ubScholarshipPill">Up to 40% Merit Aid</span>
                </div>

                <div class="ub-outcomes-stats-grid">
                  <div class="ub-outcomes-stat-card is-featured">
                    <div class="ub-outcomes-stat-lbl">Placement Rate</div>
                    <div class="ub-outcomes-stat-val" id="ubOutPlacedRate">87%</div>
                  </div>
                  <div class="ub-outcomes-stat-card">
                    <div class="ub-outcomes-stat-lbl">Average CTC</div>
                    <div class="ub-outcomes-stat-val" id="ubOutAvgCtc">₹ 12.6 LPA</div>
                  </div>
                  <div class="ub-outcomes-stat-card">
                    <div class="ub-outcomes-stat-lbl">Highest CTC</div>
                    <div class="ub-outcomes-stat-val" id="ubOutHighCtc">₹ 29.6 LPA</div>
                  </div>
                  <div class="ub-outcomes-stat-card">
                    <div class="ub-outcomes-stat-lbl">ROI Payback</div>
                    <div class="ub-outcomes-stat-val" id="ubOutRoi">8.8x</div>
                  </div>
                </div>
              </div>
            </section>

            <!-- Compare Universities -->
            <section class="ub-detail-card" id="ubUniCompare" aria-labelledby="ubCompareHeading">
              <div class="ub-detail-card-head">
                <div>
                  <h2 class="ub-detail-section-title" id="ubCompareHeading">Compare Universities</h2>
                  <div class="ub-detail-section-sub">Side-by-side comparison on fees, accreditation, campus depth, and ROI</div>
                </div>
              </div>

              <div class="ub-cmp-matchup">
                <div class="ub-cmp-party-card is-current">
                  <div class="ub-cmp-party-media">
                    <img src="./images/loc/delhi.webp" alt="Current university campus" id="ubCmpImgA" />
                    <div class="ub-cmp-media-scrim" aria-hidden="true"></div>
                    <div class="ub-cmp-media-top">
                      <span class="ub-cmp-badge is-current">Viewing Now</span>
                      <span class="ub-cmp-rating" id="ubCmpRatingA">&#9733; 4.4 / 5</span>
                    </div>
                    <span class="ub-cmp-media-crest" id="ubCmpCrestA">UNIV</span>
                  </div>
                  <div class="ub-cmp-party-body">
                    <div class="ub-cmp-party-name" id="ubCmpNameA">Current University</div>
                    <div class="ub-cmp-party-sub" id="ubCmpSubA">Category · City</div>
                  </div>
                </div>

                <div class="ub-cmp-vs" aria-hidden="true">VS</div>

                <div class="ub-cmp-party-card is-peer">
                  <div class="ub-cmp-party-media">
                    <img src="./images/loc/mumbai.webp" alt="Peer university campus" id="ubCmpImgB" />
                    <div class="ub-cmp-media-scrim" aria-hidden="true"></div>
                    <div class="ub-cmp-media-top">
                      <span class="ub-cmp-badge">Compare With</span>
                      <a href="#" class="ub-cmp-peer-link" id="ubCmpPeerLink">Open Profile &#8599;</a>
                    </div>
                    <span class="ub-cmp-media-crest" id="ubCmpCrestB">PEER</span>
                  </div>
                  <div class="ub-cmp-party-body">
                    <select id="ubCompareSelect" class="ub-cmp-select" aria-label="Select peer university to compare"></select>
                    <div class="ub-cmp-party-sub" id="ubCmpSubB">Peer Category · City</div>
                  </div>
                </div>
              </div>

              <div class="ub-cmp-matrix" id="ubCompareMatrix" role="region" aria-label="University benchmark comparison"></div>
            </section>

            <!-- Campus Facilities & Photo Gallery -->
            <section class="ub-detail-card" id="ubUniFacilities" aria-labelledby="ubFacilitiesHeading">
              <div class="ub-detail-card-head">
                <div>
                  <h2 class="ub-detail-section-title" id="ubFacilitiesHeading">Campus Facilities &amp; Gallery</h2>
                  <div class="ub-detail-section-sub">Verified student infrastructure and academic spaces</div>
                </div>
              </div>

              <div class="ub-detail-gallery" id="ubDetailGallery"></div>
              <div class="ub-gallery-carousel-nav" id="ubGalleryCarouselNav" aria-label="Campus gallery slides"></div>
              <div class="ub-facilities-grid" id="ubDetailFacilities"></div>
            </section>

            <!-- Enquire Now Form -->
            <section class="ub-detail-card ub-enquire-card" id="ubUniEnquire" aria-labelledby="ubEnquireHeading">
              <div class="ub-detail-card-head">
                <div>
                  <h2 class="ub-detail-section-title" id="ubEnquireHeading">Enquire for 2026 Admissions</h2>
                  <div class="ub-detail-section-sub" id="ubEnquireSub">Get fee structure, scholarship criteria &amp; admission dates directly</div>
                </div>
              </div>

              <form id="ubUniEnquireForm" class="ub-enquire-grid">
                <div class="ub-enquire-field">
                  <label for="ubEnqName" class="ub-enquire-label">Full Name *</label>
                  <input type="text" id="ubEnqName" class="ub-enquire-input" placeholder="Enter your full name" required />
                </div>
                <div class="ub-enquire-field">
                  <label for="ubEnqPhone" class="ub-enquire-label">Mobile Number (+91) *</label>
                  <input type="tel" id="ubEnqPhone" class="ub-enquire-input" placeholder="+91 98765 43210" required />
                </div>
                <div class="ub-enquire-field">
                  <label for="ubEnqEmail" class="ub-enquire-label">Email Address *</label>
                  <input type="email" id="ubEnqEmail" class="ub-enquire-input" placeholder="you@example.com" required />
                </div>
                <div class="ub-enquire-field">
                  <label for="ubEnqProgram" class="ub-enquire-label">Program Interested In</label>
                  <select id="ubEnqProgram" class="ub-enquire-input"></select>
                </div>
                <div class="ub-enquire-field ub-enquire-field--full">
                  <label for="ubEnqQualification" class="ub-enquire-label">Current Qualification &amp; Query</label>
                  <input type="text" id="ubEnqQualification" class="ub-enquire-input" placeholder="e.g. Graduate 2025, looking for scholarship or hostel details..." />
                </div>
                <div class="ub-enquire-field ub-enquire-field--full" style="align-items:flex-start;">
                  <button type="submit" class="ub-enquire-submit">
                    <span>Submit Admission Enquiry</span>
                    <span aria-hidden="true">&#8594;</span>
                  </button>
                  <div id="ubEnqSuccessMsg" class="hidden" style="margin-top:0.4rem; font-size:0.86rem; color:var(--ub-red); font-weight:500;"></div>
                </div>
              </form>
            </section>

            <!-- Student Reviews Carousel -->
            <section class="ub-detail-card" id="ubUniReviews" aria-labelledby="ubReviewsHeading">
              <div class="ub-detail-card-head">
                <div>
                  <h2 class="ub-detail-section-title" id="ubReviewsHeading">Student &amp; Alumni Reviews</h2>
                  <div class="ub-detail-section-sub" id="ubReviewsSub">Verified feedback across academics, placements &amp; campus life</div>
                </div>

                <div class="ub-reviews-nav">
                  <button type="button" class="ub-reviews-arrow" id="ubRevPrevBtn" aria-label="Previous reviews">&#8592;</button>
                  <button type="button" class="ub-reviews-arrow" id="ubRevNextBtn" aria-label="Next reviews">&#8594;</button>
                </div>
              </div>

              <div class="ub-reviews-summary-bar">
                <div class="ub-reviews-score-box">
                  <span class="ub-reviews-big-score" id="ubRevOverallScore">4.7</span>
                  <span style="font-size:0.8rem; color:var(--ub-ink); font-weight:500; margin-top:0.2rem;">Out of 5.0</span>
                  <span style="font-size:0.74rem; color:var(--ub-muted);" id="ubRevTotalCount">Based on 650+ Reviews</span>
                </div>

                <div class="ub-reviews-bars" id="ubReviewMeters"></div>
              </div>

              <div class="ub-reviews-carousel-viewport" id="ubReviewsViewport">
                <div class="ub-reviews-carousel-track" id="ubReviewsGrid"></div>
              </div>
              <div class="ub-reviews-dots" id="ubReviewsDots" role="tablist" aria-label="Review carousel slides"></div>
            </section>

            <!-- Frequently Asked Questions (FAQs) -->
            <section class="ub-detail-card" id="ubUniFaqs" aria-labelledby="ubFaqsHeading">
              <div class="ub-detail-card-head">
                <div>
                  <h2 class="ub-detail-section-title" id="ubFaqsHeading">Frequently Asked Questions</h2>
                  <div class="ub-detail-section-sub">Common admission, fee, scholarship &amp; placement questions</div>
                </div>
              </div>

              <div class="ub-faq-list" id="ubFaqList"></div>
            </section>

            <!-- Location & Address Info -->
            <section class="ub-detail-card" id="ubUniLocation" aria-labelledby="ubLocationHeading">
              <div class="ub-detail-card-head">
                <div>
                  <h2 class="ub-detail-section-title" id="ubLocationHeading">Location &amp; Campus Address</h2>
                  <div class="ub-detail-section-sub">Address details, PIN code, and Google Maps link</div>
                </div>
                <a href="#" target="_blank" rel="noopener noreferrer" class="ub-courses-btn" id="ubMapsDirectionBtn">
                  <span>Open Google Maps</span>
                  <span class="ub-courses-btn-arrow" aria-hidden="true">&#8599;</span>
                </a>
              </div>

              <div class="ub-location-specs">
                <div class="ub-detail-fact-box">
                  <div class="ub-detail-fact-lbl">Country</div>
                  <div class="ub-detail-fact-val" id="ubLocCountry">India</div>
                </div>
                <div class="ub-detail-fact-box">
                  <div class="ub-detail-fact-lbl">State</div>
                  <div class="ub-detail-fact-val" id="ubLocState">-</div>
                </div>
                <div class="ub-detail-fact-box">
                  <div class="ub-detail-fact-lbl">District</div>
                  <div class="ub-detail-fact-val" id="ubLocDistrict">-</div>
                </div>
                <div class="ub-detail-fact-box">
                  <div class="ub-detail-fact-lbl">City</div>
                  <div class="ub-detail-fact-val" id="ubLocCity">-</div>
                </div>
                <div class="ub-detail-fact-box">
                  <div class="ub-detail-fact-lbl">PIN Code</div>
                  <div class="ub-detail-fact-val" id="ubLocPin">-</div>
                </div>
                <div class="ub-detail-fact-box">
                  <div class="ub-detail-fact-lbl">Campus Area</div>
                  <div class="ub-detail-fact-val" id="ubLocArea">-</div>
                </div>
                <div class="ub-detail-fact-box ub-location-spec--full">
                  <div class="ub-detail-fact-lbl">Complete Campus Address</div>
                  <div class="ub-detail-fact-val" id="ubLocAddress">-</div>
                </div>
              </div>
            </section>

            <!-- Similar Universities -->
            <section class="ub-detail-card" id="ubSimilarUnis" aria-labelledby="ubSimilarHeading">
              <div class="ub-detail-card-head">
                <div>
                  <h2 class="ub-detail-section-title" id="ubSimilarHeading">Similar Universities</h2>
                  <div class="ub-detail-section-sub" id="ubSimilarSub">Explore peer accredited institutions in the same stream</div>
                </div>
                <a href="./universities.php" class="ub-filter-reset-btn" id="ubSimilarAllLink" style="text-decoration:none;">View All &#8599;</a>
              </div>

              <div class="ub-uni-cards-grid" id="ubSimilarUnisGrid"></div>
            </section>

          </div>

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
      if (!allColleges.length) return;

      const params = new URLSearchParams(window.location.search);
      const idParam = parseInt(params.get('id'), 10);
      const slugParam = (params.get('slug') || '').trim().toLowerCase();
      const nameParam = (params.get('name') || '').trim().toLowerCase();

      const col =
        allColleges.find((c) => c.id === idParam) ||
        allColleges.find((c) => slugParam && c.slug === slugParam) ||
        allColleges.find((c) => nameParam && c.name.toLowerCase().includes(nameParam)) ||
        allColleges[0];

      const setText = (id, value) => {
        const el = document.getElementById(id);
        if (el) el.textContent = value;
      };
      const setHref = (id, href, text) => {
        const el = document.getElementById(id);
        if (el) {
          el.setAttribute('href', href);
          if (typeof text === 'string') el.textContent = text;
        }
      };

      // Document title & Breadcrumb
      document.title = `${col.name} — Programs, Compare, Reviews & Fees | College Idea`;
      setText('ubBreadcrumbStream', col.stream);
      setHref('ubBreadcrumbStream', `./universities.php?stream=${encodeURIComponent(col.stream)}`);
      setText('ubBreadcrumbName', col.initials);

      // Clean Minimal Hero Banner
      const coverEl = document.getElementById('ubHeroCoverBg');
      if (coverEl) {
        coverEl.src = col.image;
        coverEl.alt = `${col.name} campus`;
      }
      setText('ubHeroEyebrow', `${col.accreditation} · ${col.category} · Est. ${col.established}`);
      setText('ubUniNameHeading', col.name);
      setText('ubHeroLocationWrap', col.location);
      setText('ubHeroTypeWrap', col.institutionType);

      // Left Sticky Preview & Contact Card
      const sideImgEl = document.getElementById('ubSidebarImg');
      if (sideImgEl) {
        sideImgEl.src = col.image;
        sideImgEl.alt = `${col.name} campus thumbnail`;
      }
      setText('ubSidebarCrest', col.initials);
      setText('ubSidebarRating', `${col.ratingOutOf5} / 5 (${col.reviewCount} Reviews)`);
      setText('ubSidebarTitle', col.name);
      setText('ubSidebarSub', `${col.category} · ${col.location}`);
      const mapQuery = col.mapsUrl && col.mapsUrl.includes('?q=')
        ? col.mapsUrl.split('?q=')[1]
        : encodeURIComponent(`${col.name}, ${col.location}`);
      const mapEmbedUrl = `https://maps.google.com/maps?q=${mapQuery}&t=&z=14&ie=UTF8&iwloc=&output=embed`;
      const mapFrameEl = document.getElementById('ubSidebarMapFrame');
      if (mapFrameEl) {
        mapFrameEl.src = mapEmbedUrl;
        mapFrameEl.title = `${col.name} location on Google Maps`;
      }
      setHref('ubSidebarMapLink', col.mapsUrl || `https://maps.google.com/?q=${mapQuery}`);
      setText('ubSidebarMapAddress', col.address ? `${col.address}${col.pinCode ? ` · ${col.pinCode}` : ''}` : col.location);
      setHref('ubSidebarIconWeb', col.website);
      setHref('ubSidebarIconMail', `mailto:${col.email}`);
      setHref('ubSidebarIconCall', `tel:${col.phone.replace(/\s+/g, '')}`);
      setHref('ubSidebarMoreLink', `./universities.php?stream=${encodeURIComponent(col.stream)}`);

      // Right 6 KPI Cards
      setText('ubKpiCampus', col.campusArea);
      setText('ubKpiAccreditation', col.accreditation);
      setText('ubKpiStudents', col.totalStudents);
      setText('ubKpiFaculty', col.totalFaculty);
      setText('ubKpiAnnualFee', col.averageAnnualFee);
      setText('ubKpiPlacement', `${col.placementRate}%`);

      // About Institution + Read More Toggle
      const aboutTextEl = document.getElementById('ubAboutText');
      const aboutReadMoreBtn = document.getElementById('ubAboutReadMore');
      setText('ubAboutText', col.about);
      if (aboutReadMoreBtn && aboutTextEl) {
        aboutReadMoreBtn.addEventListener('click', () => {
          const isClamped = aboutTextEl.classList.toggle('ub-about-clamped');
          aboutReadMoreBtn.innerHTML = isClamped ? 'Read more &#8595;' : 'Read less &#8593;';
        });
      }
      setText('ubAboutAffiliationTag', `${col.affiliation} · ${col.accreditation}`);
      setText('ubFactType', col.institutionType);
      setText('ubFactCategory', col.category);
      setText('ubFactEst', `${col.established}`);
      setText('ubFactAffiliation', col.affiliation);

      // Programs Offered (UG, PG, Doctoral) rendered as Programs Studio Cards + Show More + Card Read More
      const coursesGridEl = document.getElementById('ubDetailCoursesGrid');
      const levelTabBtns = document.querySelectorAll('#ubCourseLevelTabs .ub-detail-level-tab');
      const coursesShowMoreBtn = document.getElementById('ubCoursesShowMoreBtn');
      const enqSelectEl = document.getElementById('ubEnqProgram');
      let currentCourseLvl = 'all';
      let coursesExpanded = false;

      function focusEnquireWithCourse(courseName) {
        if (enqSelectEl && courseName) enqSelectEl.value = courseName;
        const nameInput = document.getElementById('ubEnqName');
        const formSection = document.getElementById('ubUniEnquire');
        if (formSection) formSection.scrollIntoView({ behavior: 'smooth', block: 'center' });
        if (nameInput) setTimeout(() => nameInput.focus(), 240);
      }

      function renderUniversityPrograms(filterLvl) {
        if (!coursesGridEl || !Array.isArray(col.coursesOffered)) return;
        currentCourseLvl = filterLvl;
        const fullList =
          filterLvl === 'all'
            ? col.coursesOffered
            : col.coursesOffered.filter((c) => c.levelCategory === filterLvl);

        const shouldSlice = filterLvl === 'all' && fullList.length > 3 && !coursesExpanded;
        const visibleList = shouldSlice ? fullList.slice(0, 3) : fullList;

        if (coursesShowMoreBtn) {
          if (filterLvl === 'all' && fullList.length > 3) {
            coursesShowMoreBtn.classList.remove('hidden');
            coursesShowMoreBtn.textContent = coursesExpanded
              ? 'Show Fewer Programs'
              : `Read More Programs (+${fullList.length - 3} More)`;
          } else {
            coursesShowMoreBtn.classList.add('hidden');
          }
        }

        coursesGridEl.innerHTML = visibleList
          .map(
            (course) => `
            <a href="#ubUniEnquire" class="ub-course-card ub-uni-course-card" data-enq-course="${course.name}">
              <div class="ub-course-card-inner">
                <div class="ub-course-media">
                  <img src="${course.image}" alt="${course.name}" class="ub-course-img" loading="lazy" />
                  <span class="ub-uni-media-crest">${course.level}</span>
                </div>
                <div class="ub-course-body">
                  <div class="ub-course-pills">
                    <span class="ub-course-pill">
                      <span class="ub-course-pill-dot" aria-hidden="true"></span>
                      <span>${course.mode}</span>
                    </span>
                    <span class="ub-course-pill">
                      <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                        <circle cx="12" cy="12" r="9" />
                        <polyline points="12 7 12 12 15 14" />
                      </svg>
                      <span>${course.duration}</span>
                    </span>
                    <span class="ub-course-pill">
                      <span>${course.accreditation}</span>
                    </span>
                  </div>
                  <h3 class="ub-course-name">${course.name}</h3>
                  <div class="ub-course-subname">${course.subtitle}</div>
                  <p class="ub-course-desc ub-text-clamped-2">${course.desc}</p>
                  <button type="button" class="ub-card-readmore" aria-expanded="false">Read more</button>
                  <div class="ub-course-footer">
                    <span class="ub-course-fee-tag">Total <strong>${course.totalFee}</strong></span>
                    <span class="ub-course-cta">
                      <span>Enquire</span>
                      <span class="ub-course-cta-arrow" aria-hidden="true">&#8594;</span>
                    </span>
                  </div>
                </div>
              </div>
            </a>
          `
          )
          .join('');

        coursesGridEl.querySelectorAll('.ub-card-readmore').forEach((rmBtn) => {
          rmBtn.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            const descEl = rmBtn.previousElementSibling;
            if (!descEl) return;
            const stillClamped = descEl.classList.toggle('ub-text-clamped-2');
            rmBtn.textContent = stillClamped ? 'Read more' : 'Read less';
            rmBtn.setAttribute('aria-expanded', String(!stillClamped));
          });
        });

        coursesGridEl.querySelectorAll('[data-enq-course]').forEach((card) => {
          card.addEventListener('click', (e) => {
            if (e.target && e.target.closest('.ub-card-readmore')) return;
            e.preventDefault();
            focusEnquireWithCourse(card.getAttribute('data-enq-course'));
          });
        });
      }

      if (coursesShowMoreBtn) {
        coursesShowMoreBtn.addEventListener('click', () => {
          coursesExpanded = !coursesExpanded;
          renderUniversityPrograms(currentCourseLvl);
        });
      }

      levelTabBtns.forEach((btn) => {
        btn.addEventListener('click', () => {
          const lvl = btn.getAttribute('data-level') || 'all';
          coursesExpanded = false;
          levelTabBtns.forEach((b) => {
            const active = b === btn;
            b.classList.toggle('is-active', active);
            b.setAttribute('aria-selected', String(active));
          });
          renderUniversityPrograms(lvl);
        });
      });
      renderUniversityPrograms('all');

      // Populate Enquire Course Select
      if (enqSelectEl && Array.isArray(col.coursesOffered)) {
        enqSelectEl.innerHTML = col.coursesOffered
          .map((c) => `<option value="${c.name}">${c.name} (${c.level} · ${c.duration})</option>`)
          .join('');
      }

      // Placements & Career Outcomes (Image-Centric Showcase)
      const outBgEl = document.getElementById('ubOutcomesBgImg');
      if (outBgEl) {
        outBgEl.src = (Array.isArray(col.gallery) && col.gallery[1]) ? col.gallery[1] : col.image;
        outBgEl.alt = `${col.name} placement showcase`;
      }
      setText('ubOutPlacedRate', `${col.placementRate}%`);
      setText('ubOutAvgCtc', `₹ ${col.avgCtcLpa} LPA`);
      setText('ubOutHighCtc', `₹ ${col.highestCtcLpa} LPA`);
      setText('ubOutRoi', `${col.roiMultiple}x`);
      if (col.feeBreakdown) {
        setText('ubScholarshipPill', `Up to ${col.feeBreakdown.scholarshipMaxPct}% Merit Aid`);
      }

      // Compare Universities (Image-Centric Matchup Cards + Matrix)
      const peerList = allColleges.filter((c) => c.id !== col.id);
      const sameStreamPeers = peerList.filter((c) => c.stream === col.stream);
      const compareOptions = sameStreamPeers.length
        ? sameStreamPeers.concat(peerList.filter((c) => c.stream !== col.stream).slice(0, 8))
        : peerList.slice(0, 12);
      const compareSelectEl = document.getElementById('ubCompareSelect');
      const compareMatrixEl = document.getElementById('ubCompareMatrix');
      const cmpImgAEl = document.getElementById('ubCmpImgA');
      const cmpImgBEl = document.getElementById('ubCmpImgB');

      if (cmpImgAEl) {
        cmpImgAEl.src = col.image;
        cmpImgAEl.alt = `${col.name} campus`;
      }
      setText('ubCmpCrestA', col.initials);
      setText('ubCmpRatingA', `★ ${col.ratingOutOf5} / 5`);
      setText('ubCmpNameA', col.name);
      setText('ubCmpSubA', `${col.city} · ${col.category}`);

      if (compareSelectEl && compareOptions.length) {
        compareSelectEl.innerHTML = compareOptions
          .map((p) => `<option value="${p.id}">${p.name} (${p.city})</option>`)
          .join('');
      }

      const higherWins = (a, b) => (a > b ? true : b > a ? false : null);
      const lowerWins = (a, b) => (a > 0 && b > 0 ? (a < b ? true : b < a ? false : null) : null);

      function renderCompareMatrix(peerId) {
        const peer = allColleges.find((c) => c.id === Number(peerId)) || compareOptions[0];
        if (!peer || !compareMatrixEl) return;

        if (cmpImgBEl) {
          cmpImgBEl.src = peer.image;
          cmpImgBEl.alt = `${peer.name} campus`;
        }
        setText('ubCmpCrestB', peer.initials);
        setText('ubCmpSubB', `${peer.city} · ${peer.category} · ★ ${peer.ratingOutOf5} / 5`);
        setHref('ubCmpPeerLink', `./university.php?id=${peer.id}`);

        const rows = [
          { label: 'Accreditation', a: col.accreditation, b: peer.accreditation, winA: null },
          { label: 'Institution Type', a: col.institutionType, b: peer.institutionType, winA: null },
          { label: 'Established Year', a: col.established, b: peer.established, winA: null },
          { label: 'Campus Area', a: col.campusArea, b: peer.campusArea, winA: null },
          { label: 'Student : Faculty Ratio', a: col.studentFacultyRatio, b: peer.studentFacultyRatio, winA: null },
          { label: 'Placement Rate', a: `${col.placementRate}%`, b: `${peer.placementRate}%`, winA: higherWins(col.placementRate, peer.placementRate), badge: 'Higher' },
          { label: 'Average CTC', a: `₹ ${col.avgCtcLpa} LPA`, b: `₹ ${peer.avgCtcLpa} LPA`, winA: higherWins(col.avgCtcLpa, peer.avgCtcLpa), badge: 'Higher' },
          { label: 'Highest CTC', a: `₹ ${col.highestCtcLpa} LPA`, b: `₹ ${peer.highestCtcLpa} LPA`, winA: higherWins(col.highestCtcLpa, peer.highestCtcLpa), badge: 'Higher' },
          { label: 'Average Annual Fee', a: col.averageAnnualFee, b: peer.averageAnnualFee, winA: null },
          { label: 'Flagship Program Fee', a: col.fee, b: peer.fee, winA: lowerWins(col.feeLakhs, peer.feeLakhs), badge: 'Lower Fee' },
          { label: 'ROI Multiple', a: `${col.roiMultiple}x`, b: `${peer.roiMultiple}x`, winA: higherWins(col.roiMultiple, peer.roiMultiple), badge: 'Higher' }
        ];

        compareMatrixEl.innerHTML = rows
          .map(
            (r) => `
            <div class="ub-cmp-row">
              <div class="ub-cmp-metric">${r.label}</div>
              <div class="ub-cmp-cell${r.winA === true ? ' is-winner' : ''}">
                <span class="ub-cmp-cell-uni">${col.initials}</span>
                <span class="ub-cmp-cell-val">${r.a}</span>
                ${r.winA === true && r.badge ? `<span class="ub-cmp-lead-pill">${r.badge}</span>` : ''}
              </div>
              <div class="ub-cmp-cell${r.winA === false ? ' is-winner' : ''}">
                <span class="ub-cmp-cell-uni">${peer.initials}</span>
                <span class="ub-cmp-cell-val">${r.b}</span>
                ${r.winA === false && r.badge ? `<span class="ub-cmp-lead-pill">${r.badge}</span>` : ''}
              </div>
            </div>
          `
          )
          .join('');
      }

      if (compareSelectEl) {
        compareSelectEl.addEventListener('change', () => renderCompareMatrix(compareSelectEl.value));
        renderCompareMatrix(compareSelectEl.value);
      }

      // Campus Facilities & Gallery
      const facilitiesEl = document.getElementById('ubDetailFacilities');
      if (facilitiesEl && Array.isArray(col.facilities)) {
        facilitiesEl.innerHTML = col.facilities
          .map(
            (fac) => `
            <span class="ub-facility-pill">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <polyline points="20 6 9 17 4 12" />
              </svg>
              <span>${fac}</span>
            </span>
          `
          )
          .join('');
      }

      const galleryEl = document.getElementById('ubDetailGallery');
      const galleryNavEl = document.getElementById('ubGalleryCarouselNav');
      const galleryLabels = ['Campus View', 'Academic & Research Spaces', 'Student Learning Hub', 'Library & Infrastructure'];
      if (galleryEl && Array.isArray(col.gallery)) {
        galleryEl.innerHTML = col.gallery
          .map(
            (imgPath, i) => `
            <div class="ub-gallery-thumb${i === 0 ? ' is-featured' : ''}${i === 1 ? ' is-wide' : ''}">
              <img src="${imgPath}" alt="${col.name} ${galleryLabels[i] || `campus view ${i + 1}`}" loading="lazy" />
              <span class="ub-gallery-caption">${galleryLabels[i] || `Campus View ${i + 1}`}</span>
            </div>
          `
          )
          .join('');

        if (galleryNavEl && col.gallery.length > 1) {
          galleryNavEl.innerHTML = col.gallery
            .map(
              (_, i) => `<button type="button" class="ub-reviews-dot${i === 0 ? ' is-active' : ''}" data-gal-dot="${i}" aria-label="Campus photo ${i + 1}"></button>`
            )
            .join('');

          const galDots = galleryNavEl.querySelectorAll('.ub-reviews-dot');
          const galCards = galleryEl.querySelectorAll('.ub-gallery-thumb');

          galDots.forEach((dot) => {
            dot.addEventListener('click', () => {
              const idx = parseInt(dot.getAttribute('data-gal-dot'), 10);
              const target = galCards[idx];
              if (target) {
                galleryEl.scrollTo({ left: target.offsetLeft - galleryEl.offsetLeft, behavior: 'smooth' });
              }
            });
          });

          galleryEl.addEventListener(
            'scroll',
            () => {
              if (!galCards.length) return;
              const scrollLeft = galleryEl.scrollLeft;
              let closest = 0;
              let minDist = Infinity;
              galCards.forEach((card, i) => {
                const dist = Math.abs((card.offsetLeft - galleryEl.offsetLeft) - scrollLeft);
                if (dist < minDist) {
                  minDist = dist;
                  closest = i;
                }
              });
              galDots.forEach((d, i) => d.classList.toggle('is-active', i === closest));
            },
            { passive: true }
          );
        }
      }

      // Enquire Form Submission
      const enqFormEl = document.getElementById('ubUniEnquireForm');
      const enqSuccessEl = document.getElementById('ubEnqSuccessMsg');
      setText('ubEnquireSub', `Get official brochure, fee breakup & 2026 scholarship criteria for ${col.initials}`);
      if (enqFormEl && enqSuccessEl) {
        enqFormEl.addEventListener('submit', (e) => {
          e.preventDefault();
          const chosenCourse = enqSelectEl ? enqSelectEl.value : col.program;
          enqSuccessEl.textContent = `Enquiry received for ${col.name} (${chosenCourse}). Our advisor will reach out within 2 hours.`;
          enqSuccessEl.classList.remove('hidden');
          enqFormEl.reset();
        });
      }

      // Student Reviews
      setText('ubRevOverallScore', `${col.ratingOutOf5}`);
      setText('ubRevTotalCount', `Based on ${col.reviewCount}+ Verified Reviews`);
      const reviewMetersEl = document.getElementById('ubReviewMeters');
      if (reviewMetersEl) {
        const subMetrics = [
          { label: 'Academics & Faculty', score: +(Math.min(5, col.ratingOutOf5 + 0.1)).toFixed(1) },
          { label: 'Placements & Internships', score: col.ratingOutOf5 },
          { label: 'Infrastructure & Hostel', score: +(Math.max(4.0, col.ratingOutOf5 - 0.2)).toFixed(1) },
          { label: 'ROI & Fee Value', score: +(Math.min(5, col.ratingOutOf5 + 0.1)).toFixed(1) }
        ];
        reviewMetersEl.innerHTML = subMetrics
          .map(
            (m) => `
            <div class="ub-domain-bar-row">
              <div class="ub-domain-bar-head">
                <span class="ub-domain-bar-name" style="font-size:0.78rem;">${m.label}</span>
                <span class="ub-domain-bar-val" style="font-size:0.78rem;">${m.score}/5</span>
              </div>
              <div class="ub-domain-bar-track" style="height:7px;">
                <div class="ub-domain-bar-fill" style="width:${Math.round((m.score / 5) * 100)}%;"></div>
              </div>
            </div>
          `
          )
          .join('');
      }

      const reviewsGridEl = document.getElementById('ubReviewsGrid');
      const reviewsViewportEl = document.getElementById('ubReviewsViewport');
      const reviewsDotsEl = document.getElementById('ubReviewsDots');
      const revPrevBtn = document.getElementById('ubRevPrevBtn');
      const revNextBtn = document.getElementById('ubRevNextBtn');

      if (reviewsGridEl && Array.isArray(col.studentReviews)) {
        reviewsGridEl.innerHTML = col.studentReviews
          .map(
            (rev) => `
            <article class="ub-review-card">
              <div>
                <div class="ub-review-head" style="margin-bottom:0.7rem;">
                  <div class="ub-review-author">
                    <span class="ub-review-avatar" aria-hidden="true">${rev.initials}</span>
                    <div>
                      <div style="font-size:0.84rem; font-weight:500; color:var(--ub-ink);">${rev.author}</div>
                      <div style="font-size:0.72rem; color:var(--ub-muted);">${rev.batch}</div>
                    </div>
                  </div>
                  <span style="font-size:0.76rem; font-weight:500; color:var(--ub-red);">&#9733; ${rev.rating}/5</span>
                </div>
                <h3 class="ub-review-headline">${rev.headline}</h3>
                <p class="ub-review-quote ub-text-clamped-2">&ldquo;${rev.quote}&rdquo;</p>
                <button type="button" class="ub-card-readmore" aria-expanded="false">Read more</button>
              </div>
            </article>
          `
          )
          .join('');

        reviewsGridEl.querySelectorAll('.ub-card-readmore').forEach((rmBtn) => {
          rmBtn.addEventListener('click', () => {
            const quoteEl = rmBtn.previousElementSibling;
            if (!quoteEl) return;
            const stillClamped = quoteEl.classList.toggle('ub-text-clamped-2');
            rmBtn.textContent = stillClamped ? 'Read more' : 'Read less';
            rmBtn.setAttribute('aria-expanded', String(!stillClamped));
          });
        });

        let revIdx = 0;
        let revTimer = null;

        const getPerView = () => {
          const w = window.innerWidth || 1280;
          if (w <= 767) return 1;
          if (w <= 1200) return 2;
          return 3;
        };

        const renderReviewDots = () => {
          if (!reviewsDotsEl) return;
          const perView = getPerView();
          const maxIndex = Math.max(0, col.studentReviews.length - perView);
          const count = maxIndex + 1;
          reviewsDotsEl.innerHTML = Array.from({ length: count }, (_, i) => `
            <button type="button" class="ub-reviews-dot${i === revIdx ? ' is-active' : ''}" data-rev-dot="${i}" aria-label="Review slide ${i + 1}"></button>
          `).join('');
          reviewsDotsEl.querySelectorAll('.ub-reviews-dot').forEach((dot) => {
            dot.addEventListener('click', () => {
              const target = parseInt(dot.getAttribute('data-rev-dot'), 10);
              if (!Number.isNaN(target)) {
                updateReviewSlide(target);
                restartRevTimer();
              }
            });
          });
        };

        const updateReviewSlide = (nextIdx) => {
          const perView = getPerView();
          const maxIndex = Math.max(0, col.studentReviews.length - perView);
          if (nextIdx > maxIndex) revIdx = 0;
          else if (nextIdx < 0) revIdx = maxIndex;
          else revIdx = nextIdx;

          const cardPct = 100 / perView;
          const gapPx = (revIdx * 15.2) / perView;
          reviewsGridEl.style.transform = `translateX(calc(-${(revIdx * cardPct).toFixed(4)}% - ${gapPx.toFixed(1)}px))`;

          if (reviewsDotsEl) {
            reviewsDotsEl.querySelectorAll('.ub-reviews-dot').forEach((d, i) => {
              d.classList.toggle('is-active', i === revIdx);
            });
          }
        };

        const stopRevTimer = () => {
          if (revTimer) {
            clearInterval(revTimer);
            revTimer = null;
          }
        };

        const restartRevTimer = () => {
          if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
          stopRevTimer();
          revTimer = setInterval(() => updateReviewSlide(revIdx + 1), 5000);
        };

        if (revPrevBtn) {
          revPrevBtn.addEventListener('click', () => {
            updateReviewSlide(revIdx - 1);
            restartRevTimer();
          });
        }
        if (revNextBtn) {
          revNextBtn.addEventListener('click', () => {
            updateReviewSlide(revIdx + 1);
            restartRevTimer();
          });
        }
        if (reviewsViewportEl) {
          reviewsViewportEl.addEventListener('mouseenter', stopRevTimer);
          reviewsViewportEl.addEventListener('mouseleave', restartRevTimer);
        }

        window.addEventListener('resize', () => {
          renderReviewDots();
          updateReviewSlide(revIdx);
        });

        renderReviewDots();
        updateReviewSlide(0);
        restartRevTimer();
      }

      // FAQs Accordion
      const faqListEl = document.getElementById('ubFaqList');
      if (faqListEl && Array.isArray(col.faqs)) {
        faqListEl.innerHTML = col.faqs
          .map(
            (faq, idx) => `
            <div class="ub-faq-item${idx === 0 ? ' is-open' : ''}">
              <button type="button" class="ub-faq-trigger" aria-expanded="${idx === 0 ? 'true' : 'false'}">
                <span>${faq.q}</span>
                <span class="ub-faq-icon" aria-hidden="true">${idx === 0 ? '−' : '+'}</span>
              </button>
              <div class="ub-faq-answer${idx === 0 ? '' : ' hidden'}">${faq.a}</div>
            </div>
          `
          )
          .join('');

        faqListEl.querySelectorAll('.ub-faq-trigger').forEach((btn) => {
          btn.addEventListener('click', () => {
            const item = btn.closest('.ub-faq-item');
            const answer = item ? item.querySelector('.ub-faq-answer') : null;
            const icon = btn.querySelector('.ub-faq-icon');
            if (!item || !answer) return;
            const isOpen = item.classList.toggle('is-open');
            btn.setAttribute('aria-expanded', String(isOpen));
            answer.classList.toggle('hidden', !isOpen);
            if (icon) icon.textContent = isOpen ? '−' : '+';
          });
        });
      }

      // Location Info
      setText('ubLocCountry', col.country);
      setText('ubLocState', col.state);
      setText('ubLocDistrict', col.district);
      setText('ubLocCity', col.city);
      setText('ubLocPin', col.pinCode);
      setText('ubLocArea', col.campusArea);
      setText('ubLocAddress', col.address);
      setHref('ubMapsDirectionBtn', col.mapsUrl);

      // Similar Universities (3 cards from same stream)
      const similarGridEl = document.getElementById('ubSimilarUnisGrid');
      setText('ubSimilarSub', `Explore peer ${col.stream} universities with verified outcomes`);
      setHref('ubSimilarAllLink', `./universities.php?stream=${encodeURIComponent(col.stream)}`, `All ${col.stream} →`);
      if (similarGridEl && typeof window.renderUniversityStudioCard === 'function') {
        const similarList = sameStreamPeers.length >= 3
          ? sameStreamPeers.slice(0, 3)
          : sameStreamPeers.concat(peerList.filter((p) => p.stream !== col.stream)).slice(0, 3);
        similarGridEl.innerHTML = similarList
          .map((peer) => window.renderUniversityStudioCard(peer))
          .join('');
      }

      // Focus Embedded Enquire Form from Sidebar CTA button
      const sideApplyBtn = document.getElementById('ubSidebarCallbackBtn');
      if (sideApplyBtn) {
        sideApplyBtn.addEventListener('click', () => focusEnquireWithCourse(enqSelectEl ? enqSelectEl.value : ''));
      }
    });
  </script>
</body>
</html>