<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title id="ubProgDocTitle">Program Details | College Idea India</title>
  <link rel="icon" type="image/png" href="./images/favicon.png" />

  <!-- Tailwind CSS CDN -->
  <?php require __DIR__ . '/components/head-assets.php'; ?>
</head>
<body data-ub-page="program">

  <!-- Common Top Pill Navbar (rendered by shared components) -->
  <?php require __DIR__ . '/components/header-mount.php'; ?>

  <!-- Clean, Minimalist Container Hero Banner (40vh) + Breadcrumb Below -->
  <section class="ub-detail-hero-section" aria-labelledby="ubProgTitleHeading">
    <div class="w-full px-4 md:px-6 xl:px-12">
      <div class="mx-auto" style="max-width: 1320px;">

        <div class="ub-detail-hero-banner">
          <img src="./images/courses/mba.jpg" alt="" class="ub-detail-hero-bg" id="ubProgHeroBg" />
          <div class="ub-detail-hero-scrim" aria-hidden="true"></div>

          <div class="ub-detail-hero-copy">
            <span class="ub-detail-hero-eyebrow" id="ubProgHeroEyebrow">UGC-DEB · Online · 2 Years</span>
            <h1 class="ub-detail-title" id="ubProgTitleHeading">Program Name</h1>
            <p class="ub-detail-subline">
              <span id="ubProgHeroLevel">Postgraduate</span>
              <span aria-hidden="true">&middot;</span>
              <span id="ubProgHeroStream">Management</span>
              <span aria-hidden="true">&middot;</span>
              <span id="ubProgHeroColleges">38+ Universities</span>
            </p>
          </div>
        <nav class="ub-detail-breadcrumb ub-hero-breadcrumb" aria-label="Breadcrumb">
          <a href="./index.php">Home</a>
          <span aria-hidden="true">/</span>
          <a href="./programs.php">Programs</a>
          <span aria-hidden="true">/</span>
          <a href="./programs.php" id="ubProgBreadcrumbLevel">Postgraduate</a>
          <span aria-hidden="true">/</span>
          <span class="is-current" id="ubProgBreadcrumbName">Program Details</span>
        </nav>

        </div>

      </div>
    </div>
  </section>

  <!-- Main 2-Column Layout: Left Sticky Snapshot Card + Right Image-Centric Content -->
  <main class="ub-detail-body-section">
    <div class="w-full px-4 md:px-6 xl:px-12">
      <div class="mx-auto" style="max-width: 1320px;">
        <div class="ub-detail-layout">

          <!-- LEFT: Sticky Program Snapshot Card & University CTA -->
          <div class="ub-detail-sidebar-col">
          <aside class="ub-detail-sidebar" aria-label="Program Snapshot">
            <div class="ub-sidebar-preview-media">
              <img src="./images/courses/mba.jpg" alt="Program Preview" id="ubProgSideImg" />
              <span class="ub-sidebar-crest-pill" id="ubProgSideMode">Online</span>
              <span class="ub-sidebar-rating-pill">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true">
                  <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
                  <path d="M6 12v5c3 3 9 3 12 0v-5" />
                </svg>
                <span id="ubProgSideAccred">UGC-DEB</span>
              </span>
            </div>

            <h2 class="ub-sidebar-title" id="ubProgSideTitle">Program Name</h2>
            <p class="ub-sidebar-sub" id="ubProgSideSub">Subtitle &middot; Level</p>

            <div class="ub-sidebar-unis-card" aria-label="Top Campuses Offering This Program">
              <div class="ub-sidebar-map-head">
                <div class="ub-sidebar-map-title">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                    <path d="M3 21h18" />
                    <path d="M5 21V7l8-4v18" />
                    <path d="M19 21V11l-6-4" />
                  </svg>
                  <span>Top Campuses</span>
                </div>
                <a href="#prog-universities" class="ub-sidebar-map-link">
                  <span>View All</span>
                  <span aria-hidden="true">&#8599;</span>
                </a>
              </div>
              <div class="ub-sidebar-unis-grid" id="ubProgSideUnisGrid"></div>
              <p class="ub-sidebar-map-footer" id="ubProgSideUnisNote">Verified accredited institutions</p>
            </div>

            <div class="ub-sidebar-icon-bar" aria-label="Quick program actions">
              <button type="button" class="ub-icon-action ub-icon-action--primary" id="ubProgSideEnquireBtn" title="Enquire Now" aria-label="Enquire Now">
                <span class="ub-icon-circle">
                  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                  </svg>
                </span>
                <span class="ub-icon-lbl">Enquire</span>
              </button>

              <a href="#prog-universities" class="ub-icon-action" title="Universities" aria-label="Jump to Universities">
                <span class="ub-icon-circle">
                  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                    <path d="M3 21h18" />
                    <path d="M5 21V7l8-4v18" />
                    <path d="M19 21V11l-6-4" />
                  </svg>
                </span>
                <span class="ub-icon-lbl">Colleges</span>
              </a>

              <a href="#prog-compare" class="ub-icon-action" title="Compare Programs" aria-label="Compare Programs">
                <span class="ub-icon-circle">
                  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                    <polyline points="16 3 21 3 21 8" />
                    <line x1="4" y1="20" x2="21" y2="3" />
                    <polyline points="21 16 21 21 16 21" />
                    <line x1="15" y1="15" x2="21" y2="21" />
                  </svg>
                </span>
                <span class="ub-icon-lbl">Compare</span>
              </a>

              <a href="#prog-faqs" class="ub-icon-action" title="Program FAQs" aria-label="Jump to FAQs">
                <span class="ub-icon-circle">
                  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                    <circle cx="12" cy="12" r="10" />
                    <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
                    <line x1="12" y1="17" x2="12.01" y2="17" />
                  </svg>
                </span>
                <span class="ub-icon-lbl">FAQs</span>
              </a>

              <a href="./programs.php" class="ub-icon-action" title="All Programs" aria-label="Browse All Programs">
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
          <aside class="ub-prog-unis-cta" aria-label="Explore universities">
            <div>
              <span class="ub-prog-unis-cta-eyebrow">Find your next step</span>
              <h2>Compare universities offering <span id="ubProgOverviewCtaProgram">this program</span></h2>
              <p>Explore institutions, study formats, fees, and more in the university directory.</p>
            </div>
            <a href="./universities.php" class="ub-prog-unis-cta-link" id="ubProgOverviewUnisCta">Explore Universities <span aria-hidden="true">&#8599;</span></a>
          </aside>
          </div>

          <!-- RIGHT: Image-Centric Structured Sections -->
          <div class="ub-detail-main-col">

            <!-- 1. Overview -->
            <section class="ub-detail-card" id="prog-overview" aria-labelledby="ubProgOverviewHeading">
              <div class="ub-detail-card-head">
                <div>
                  <h2 class="ub-detail-section-title" id="ubProgOverviewHeading">Program Overview</h2>
                  <div class="ub-detail-section-sub" id="ubProgOverviewSub">Curriculum highlights, approvals &amp; key specifications</div>
                </div>
                <span class="ub-detail-section-sub" id="ubProgOverviewTag">UGC-DEB Approved</span>
              </div>

              <div class="ub-prog-overview-split">
                <div class="ub-prog-overview-media">
                  <img src="./images/courses/mba.jpg" alt="Program overview visual" id="ubProgOverviewImg" />
                  <span class="ub-gallery-caption" id="ubProgOverviewBadge">2026 Intake Open</span>
                </div>
                <div class="ub-prog-overview-copy">
                  <p class="ub-detail-about-text ub-about-clamped" id="ubProgOverviewText" style="margin-bottom:0;"></p>
                  <button type="button" class="ub-readmore-link" id="ubProgOverviewMoreBtn" aria-expanded="false" aria-controls="ubProgOverviewText">Read more <span aria-hidden="true">&#8595;</span></button>
                </div>
              </div>

              <div class="ub-detail-fact-grid" style="margin-top:1.15rem;">
                <div class="ub-detail-fact-box">
                  <div class="ub-detail-fact-lbl">Program Level</div>
                  <div class="ub-detail-fact-val" id="ubProgFactLevel">-</div>
                </div>
                <div class="ub-detail-fact-box">
                  <div class="ub-detail-fact-lbl">Study Mode</div>
                  <div class="ub-detail-fact-val" id="ubProgFactMode">-</div>
                </div>
                <div class="ub-detail-fact-box">
                  <div class="ub-detail-fact-lbl">Duration</div>
                  <div class="ub-detail-fact-val" id="ubProgFactDuration">-</div>
                </div>
                <div class="ub-detail-fact-box">
                  <div class="ub-detail-fact-lbl">Weekly Effort</div>
                  <div class="ub-detail-fact-val" id="ubProgFactHours">-</div>
                </div>
              </div>
            </section>

            <!-- 2. Career Roles (Image-Centric Cards) -->
            <section class="ub-detail-card" id="prog-roles" aria-labelledby="ubProgRolesHeading">
              <div class="ub-detail-card-head">
                <div>
                  <h2 class="ub-detail-section-title" id="ubProgRolesHeading">Top Career Roles</h2>
                  <div class="ub-detail-section-sub">High-demand job profiles and verified compensation bands</div>
                </div>
              </div>

              <div class="ub-prog-visual-grid" id="ubProgRolesGrid"></div>
            </section>

            <!-- 3. Career Scope (Image-Backed Visual Showcase) -->
            <section class="ub-detail-card ub-outcomes-visual-card" id="prog-scope" aria-labelledby="ubProgScopeHeading">
              <img src="./images/loc/delhi.webp" alt="" class="ub-outcomes-bg-img" id="ubProgScopeBg" />
              <div class="ub-outcomes-scrim" aria-hidden="true"></div>

              <div class="ub-outcomes-visual-content">
                <div class="ub-detail-card-head">
                  <div>
                    <h2 class="ub-detail-section-title" id="ubProgScopeHeading">Career Scope &amp; Industry Outlook</h2>
                    <div class="ub-detail-section-sub" id="ubProgScopeOutlook">+24% YoY hiring momentum</div>
                  </div>
                  <span class="ub-outcomes-aid-pill" id="ubProgScopeSalaryPill">Avg ₹ 12.8 LPA</span>
                </div>

                <p class="ub-prog-scope-desc" id="ubProgScopeSummary"></p>

                <div class="ub-prog-scope-cols">
                  <div class="ub-outcomes-stat-card">
                    <div class="ub-outcomes-stat-lbl">Key Hiring Sectors</div>
                    <div class="ub-prog-scope-tags" id="ubProgScopeSectors"></div>
                  </div>
                  <div class="ub-outcomes-stat-card">
                    <div class="ub-outcomes-stat-lbl">Top Recruiting Partners</div>
                    <div class="ub-prog-scope-tags" id="ubProgScopePartners"></div>
                  </div>
                </div>
              </div>
            </section>

            <!-- 4. Specializations (Image-Centric Cards) -->
            <section class="ub-detail-card" id="prog-specializations" aria-labelledby="ubProgSpecHeading">
              <div class="ub-detail-card-head">
                <div>
                  <h2 class="ub-detail-section-title" id="ubProgSpecHeading">Popular Specializations</h2>
                  <div class="ub-detail-section-sub">Choose an industry-aligned concentration track</div>
                </div>
              </div>

              <div class="ub-prog-visual-grid" id="ubProgSpecGrid"></div>
            </section>

            <!-- 5. Syllabus & Curriculum -->
            <section class="ub-detail-card" id="prog-syllabus" aria-labelledby="ubProgSyllabusHeading">
              <div class="ub-detail-card-head">
                <div>
                  <h2 class="ub-detail-section-title" id="ubProgSyllabusHeading">Syllabus &amp; Curriculum</h2>
                  <div class="ub-detail-section-sub">Term-by-term academic structure, core modules &amp; capstone</div>
                </div>
              </div>

              <div class="ub-prog-syllabus-grid" id="ubProgSyllabusGrid"></div>
            </section>

            <!-- 6. Eligibility & Admission Criteria -->
            <section class="ub-detail-card" id="prog-eligibility" aria-labelledby="ubProgEligHeading">
              <div class="ub-detail-card-head">
                <div>
                  <h2 class="ub-detail-section-title" id="ubProgEligHeading">Eligibility &amp; Admission Criteria</h2>
                  <div class="ub-detail-section-sub">Academic prerequisites, score thresholds &amp; selection process</div>
                </div>
              </div>

              <div class="ub-prog-elig-grid">
                <div class="ub-detail-fact-box">
                  <div class="ub-detail-fact-lbl">Academic Qualification</div>
                  <div class="ub-detail-fact-val" id="ubProgEligQual">-</div>
                </div>
                <div class="ub-detail-fact-box">
                  <div class="ub-detail-fact-lbl">Minimum Score</div>
                  <div class="ub-detail-fact-val" id="ubProgEligScore">-</div>
                </div>
                <div class="ub-detail-fact-box">
                  <div class="ub-detail-fact-lbl">Entrance / Selection</div>
                  <div class="ub-detail-fact-val" id="ubProgEligEntrance">-</div>
                </div>
                <div class="ub-detail-fact-box">
                  <div class="ub-detail-fact-lbl">Work Experience</div>
                  <div class="ub-detail-fact-val" id="ubProgEligExp">-</div>
                </div>
              </div>
            </section>

            <!-- 7. Universities Offering This Program -->
            <section class="ub-detail-card" id="prog-universities" aria-labelledby="ubProgUnisHeading">
              <div class="ub-detail-card-head">
                <div>
                  <h2 class="ub-detail-section-title" id="ubProgUnisHeading">Top Universities Offering This Program</h2>
                  <div class="ub-detail-section-sub" id="ubProgUnisSub">Accredited institutions with transparent fees &amp; placement outcomes</div>
                </div>
                <a href="./universities.php" class="ub-filter-reset-btn" id="ubProgUnisViewAll" style="text-decoration:none;">View Directory &#8599;</a>
              </div>

              <div class="ub-uni-cards-grid" id="ubProgUnisGrid"></div>
              <div class="ub-courses-more-wrap">
                <button type="button" class="ub-readmore-pill hidden" id="ubProgUnisMoreBtn">Show More Universities</button>
              </div>
            </section>

            <!-- 8. Compare Programs (Image-Centric VS Matchup) -->
            <section class="ub-detail-card" id="prog-compare" aria-labelledby="ubProgCompareHeading">
              <div class="ub-detail-card-head">
                <div>
                  <h2 class="ub-detail-section-title" id="ubProgCompareHeading">Compare Programs</h2>
                  <div class="ub-detail-section-sub">Side-by-side comparison on fees, duration, mode &amp; salary outcomes</div>
                </div>
              </div>

              <div class="ub-cmp-matchup">
                <div class="ub-cmp-party-card is-current">
                  <div class="ub-cmp-party-media">
                    <img src="./images/courses/mba.jpg" alt="Current program visual" id="ubProgCmpImgA" />
                    <div class="ub-cmp-media-scrim" aria-hidden="true"></div>
                    <div class="ub-cmp-media-top">
                      <span class="ub-cmp-badge is-current">Viewing Now</span>
                      <span class="ub-cmp-rating" id="ubProgCmpFeeA">₹ 1.15 L</span>
                    </div>
                    <span class="ub-cmp-media-crest" id="ubProgCmpModeA">Online</span>
                  </div>
                  <div class="ub-cmp-party-body">
                    <div class="ub-cmp-party-name" id="ubProgCmpNameA">Program Name</div>
                    <div class="ub-cmp-party-sub" id="ubProgCmpSubA">Level · Duration</div>
                  </div>
                </div>

                <div class="ub-cmp-vs" aria-hidden="true">VS</div>

                <div class="ub-cmp-party-card is-peer">
                  <div class="ub-cmp-party-media">
                    <img src="./images/courses/pgdm.jpg" alt="Peer program visual" id="ubProgCmpImgB" />
                    <div class="ub-cmp-media-scrim" aria-hidden="true"></div>
                    <div class="ub-cmp-media-top">
                      <span class="ub-cmp-badge">Compare With</span>
                      <a href="#" class="ub-cmp-peer-link" id="ubProgCmpPeerLink">Open Program &#8599;</a>
                    </div>
                    <span class="ub-cmp-media-crest" id="ubProgCmpModeB">Executive</span>
                  </div>
                  <div class="ub-cmp-party-body">
                    <select id="ubProgCompareSelect" class="ub-cmp-select" aria-label="Select peer program to compare"></select>
                    <div class="ub-cmp-party-sub" id="ubProgCmpSubB">Level · Duration</div>
                  </div>
                </div>
              </div>

              <div class="ub-cmp-matrix" id="ubProgCompareMatrix" role="region" aria-label="Program benchmark comparison"></div>
            </section>

            <!-- 9. Recommended Programs (Image-Centric Cards) -->
            <section class="ub-detail-card" id="prog-recommended" aria-labelledby="ubProgRecHeading">
              <div class="ub-detail-card-head">
                <div>
                  <h2 class="ub-detail-section-title" id="ubProgRecHeading">Recommended Programs</h2>
                  <div class="ub-detail-section-sub" id="ubProgRecSub">Related accredited tracks students compare alongside this degree</div>
                </div>
                <a href="./programs.php" class="ub-filter-reset-btn" style="text-decoration:none;">All Programs &#8599;</a>
              </div>

              <div class="ub-detail-courses-grid" id="ubProgRecommendedGrid"></div>
            </section>

            <!-- 10. Frequently Asked Questions (FAQs) -->
            <section class="ub-detail-card" id="prog-faqs" aria-labelledby="ubProgFaqsHeading">
              <div class="ub-detail-card-head">
                <div>
                  <h2 class="ub-detail-section-title" id="ubProgFaqsHeading">Frequently Asked Questions</h2>
                  <div class="ub-detail-section-sub">Admissions, approvals, fee EMI &amp; career outcome answers</div>
                </div>
              </div>

              <div class="ub-faq-list" id="ubProgFaqList"></div>
            </section>

            <!-- 11. Enquire Now -->
            <section class="ub-detail-card ub-enquire-card" id="prog-enquire" aria-labelledby="ubProgEnquireHeading">
              <div class="ub-detail-card-head">
                <div>
                  <h2 class="ub-detail-section-title" id="ubProgEnquireHeading">Get Free Program Counselling</h2>
                  <div class="ub-detail-section-sub" id="ubProgEnquireSub">Receive university shortlists, syllabus PDF &amp; 2026 scholarship guidance</div>
                </div>
              </div>

              <form id="ubProgEnquireForm" class="ub-enquire-grid">
                <div class="ub-enquire-field">
                  <label for="ubProgEnqName" class="ub-enquire-label">Full Name *</label>
                  <input type="text" id="ubProgEnqName" class="ub-enquire-input" placeholder="Enter your full name" required />
                </div>
                <div class="ub-enquire-field">
                  <label for="ubProgEnqPhone" class="ub-enquire-label">Mobile Number (+91) *</label>
                  <input type="tel" id="ubProgEnqPhone" class="ub-enquire-input" placeholder="+91 98765 43210" required />
                </div>
                <div class="ub-enquire-field">
                  <label for="ubProgEnqEmail" class="ub-enquire-label">Email Address *</label>
                  <input type="email" id="ubProgEnqEmail" class="ub-enquire-input" placeholder="you@example.com" required />
                </div>
                <div class="ub-enquire-field">
                  <label for="ubProgEnqSpec" class="ub-enquire-label">Preferred Specialization</label>
                  <select id="ubProgEnqSpec" class="ub-enquire-input"></select>
                </div>
                <div class="ub-enquire-field ub-enquire-field--full" style="align-items:flex-start;">
                  <button type="submit" class="ub-enquire-submit">
                    <span>Request Free Shortlist</span>
                    <span aria-hidden="true">&#8594;</span>
                  </button>
                  <div id="ubProgEnqSuccess" class="hidden" style="margin-top:0.4rem; font-size:0.86rem; color:var(--ub-red); font-weight:500;"></div>
                </div>
              </form>
            </section>

          </div>
        </div>
      </div>
    </div>
  </main>

  <!-- Common Pre-Footer CTA, Footer, Search Overlay, Bottom Dock & FAB (rendered by shared components) -->
  <?php require __DIR__ . '/components/footer-mount.php'; ?>

  <script src="./assets/js/data/colleges-data.js?v=1"></script>
  <script src="./assets/js/data/programs-data.js?v=1"></script>
  <script src="./components/header.js?v=10"></script>
  <script src="./components/footer.js?v=5"></script>
  <script src="./assets/js/layout-interactions.js?v=2"></script>
  <script>
    document.addEventListener('DOMContentLoaded', () => {
      const allPrograms = Array.isArray(window.UB_ALL_PROGRAMS) ? window.UB_ALL_PROGRAMS : [];
      const allColleges = Array.isArray(window.UB_ALL_COLLEGES) ? window.UB_ALL_COLLEGES : [];
      if (!allPrograms.length) return;

      const params = new URLSearchParams(window.location.search);
      const idParam = (params.get('id') || '').trim().toLowerCase();
      const titleParam = (params.get('title') || '').trim().toLowerCase();

      const prog =
        allPrograms.find((p) => idParam && p.id.toLowerCase() === idParam) ||
        allPrograms.find((p) => titleParam && p.title.toLowerCase().includes(titleParam)) ||
        allPrograms[0];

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
      const enableAutoScroll = (track, cardSelector) => {
        if (!track || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
        const cards = Array.from(track.querySelectorAll(cardSelector));
        if (cards.length < 2) return;
        if (track.dataset.autoScrollReady === 'true') return;
        track.dataset.autoScrollReady = 'true';
        track.classList.add('ub-prog-auto-track');
        let timer;
        const stop = () => window.clearInterval(timer);
        const start = () => {
          stop();
          timer = window.setInterval(() => {
            const firstCard = track.querySelector(cardSelector);
            if (!firstCard) return;
            const styles = window.getComputedStyle(track);
            const gap = parseFloat(styles.columnGap || styles.gap) || 0;
            const step = firstCard.getBoundingClientRect().width + gap;
            const atEnd = track.scrollLeft + track.clientWidth >= track.scrollWidth - 8;
            track.scrollTo({ left: atEnd ? 0 : track.scrollLeft + step, behavior: 'smooth' });
          }, 2800);
        };
        track.addEventListener('mouseenter', stop);
        track.addEventListener('focusin', stop);
        track.addEventListener('touchstart', stop, { passive: true });
        track.addEventListener('mouseleave', start);
        track.addEventListener('focusout', (event) => {
          if (!track.contains(event.relatedTarget)) start();
        });
        track.addEventListener('touchend', start, { passive: true });
        start();
      };

      // Document Title & Hero
      document.title = `${prog.title} (${prog.subtitle}) — Syllabus, Eligibility, Colleges & Fees | College Idea`;
      const heroBg = document.getElementById('ubProgHeroBg');
      if (heroBg) {
        heroBg.src = prog.image;
        heroBg.alt = prog.alt || prog.title;
      }
      setText('ubProgHeroEyebrow', `${prog.accreditation} · ${prog.mode} · ${prog.duration}`);
      setText('ubProgTitleHeading', `${prog.title} — ${prog.subtitle}`);
      setText('ubProgHeroLevel', prog.levelLabel);
      setText('ubProgHeroStream', prog.streamTarget);
      setText('ubProgHeroColleges', prog.collegesCount);
      setText('ubProgBreadcrumbLevel', prog.levelLabel);
      setHref('ubProgBreadcrumbLevel', `./programs.php?level=${encodeURIComponent(prog.category)}`);
      setText('ubProgBreadcrumbName', prog.title);
      setText('ubProgOverviewCtaProgram', prog.title);
      setHref('ubProgOverviewUnisCta', `./universities.php?stream=${encodeURIComponent(prog.streamTarget)}`);

      // Left Sticky Snapshot Card
      const sideImg = document.getElementById('ubProgSideImg');
      if (sideImg) {
        sideImg.src = prog.image;
        sideImg.alt = `${prog.title} visual`;
      }
      setText('ubProgSideMode', prog.mode);
      setText('ubProgSideAccred', prog.accreditation);
      setText('ubProgSideTitle', prog.title);
      setText('ubProgSideSub', `${prog.subtitle} · ${prog.levelLabel}`);
      const matchingUnis = allColleges.filter((c) => c.stream === prog.streamTarget);
      const sideUnisGrid = document.getElementById('ubProgSideUnisGrid');
      const sideCampusList = (matchingUnis.length ? matchingUnis : allColleges).slice(0, 3);
      if (sideUnisGrid && sideCampusList.length) {
        sideUnisGrid.innerHTML = sideCampusList
          .map(
            (u) => `
            <a href="./university.php?id=${u.id}" class="ub-sidebar-uni-thumb" title="${u.name}">
              <img src="${u.image}" alt="${u.name}" loading="lazy" />
              <span class="ub-sidebar-uni-scrim" aria-hidden="true"></span>
              <span class="ub-sidebar-uni-code">${u.initials}</span>
            </a>
          `
          )
          .join('');
      }
      setText('ubProgSideUnisNote', `${prog.collegesCount} · ${prog.streamTarget} Stream`);

      // 1. Overview
      const overviewImg = document.getElementById('ubProgOverviewImg');
      if (overviewImg) {
        overviewImg.src = prog.image;
        overviewImg.alt = `${prog.title} classroom & curriculum`;
      }
      setText('ubProgOverviewTag', `${prog.accreditation} Verified`);
      setText('ubProgOverviewBadge', `${prog.mode} · ${prog.duration}`);
      setText('ubProgOverviewText', prog.overview);
      const overviewMoreBtn = document.getElementById('ubProgOverviewMoreBtn');
      const overviewText = document.getElementById('ubProgOverviewText');
      if (overviewMoreBtn && overviewText) {
        const needsOverviewToggle = overviewText.scrollHeight > overviewText.clientHeight + 2;
        if (!needsOverviewToggle) overviewMoreBtn.hidden = true;
        overviewMoreBtn.addEventListener('click', () => {
          const expanded = overviewMoreBtn.getAttribute('aria-expanded') === 'true';
          overviewMoreBtn.setAttribute('aria-expanded', String(!expanded));
          overviewText.classList.toggle('ub-about-clamped', expanded);
          overviewMoreBtn.innerHTML = expanded ? 'Read more <span aria-hidden="true">&#8595;</span>' : 'Read less <span aria-hidden="true">&#8593;</span>';
        });
      }
      setText('ubProgFactLevel', prog.levelLabel);
      setText('ubProgFactMode', prog.mode);
      setText('ubProgFactDuration', prog.duration);
      setText('ubProgFactHours', prog.weeklyHours);

      // 2. Career Roles (Image-Centric)
      const rolesGrid = document.getElementById('ubProgRolesGrid');
      if (rolesGrid && Array.isArray(prog.careerRoles)) {
        rolesGrid.innerHTML = prog.careerRoles
          .map(
            (role) => `
            <article class="ub-prog-visual-card">
              <div class="ub-prog-visual-media">
                <img src="${role.image}" alt="${role.title}" loading="lazy" />
                <div class="ub-cmp-media-scrim" aria-hidden="true"></div>
                <span class="ub-prog-visual-pill">${role.demand}</span>
              </div>
              <div class="ub-prog-visual-body">
                <h3 class="ub-prog-visual-title">${role.title}</h3>
                <div class="ub-prog-visual-meta">Avg Package: <strong>${role.salary}</strong></div>
              </div>
            </article>
          `
          )
          .join('');
        enableAutoScroll(rolesGrid, '.ub-prog-visual-card');
      }

      // 3. Career Scope (Image-Backed Showcase)
      const scopeBg = document.getElementById('ubProgScopeBg');
      if (scopeBg) {
        scopeBg.src = (matchingUnis[0] && matchingUnis[0].image) || prog.image;
        scopeBg.alt = `${prog.title} career scope`;
      }
      if (prog.careerScope) {
        setText('ubProgScopeOutlook', prog.careerScope.growthOutlook);
        setText('ubProgScopeSalaryPill', `Avg ${prog.avgSalary}`);
        setText('ubProgScopeSummary', prog.careerScope.summary);
        const sectorsEl = document.getElementById('ubProgScopeSectors');
        const partnersEl = document.getElementById('ubProgScopePartners');
        if (sectorsEl) {
          sectorsEl.innerHTML = prog.careerScope.topSectors
            .map((s) => `<span class="ub-prog-scope-tag">${s}</span>`)
            .join('');
        }
        if (partnersEl) {
          partnersEl.innerHTML = prog.careerScope.hiringPartners
            .map((p) => `<span class="ub-prog-scope-tag">${p}</span>`)
            .join('');
        }
      }

      // 4. Specializations (Image-Centric)
      const specGrid = document.getElementById('ubProgSpecGrid');
      if (specGrid && Array.isArray(prog.specializations)) {
        specGrid.innerHTML = prog.specializations
          .map(
            (sp) => `
            <article class="ub-prog-visual-card">
              <div class="ub-prog-visual-media">
                <img src="${sp.image}" alt="${sp.name}" loading="lazy" />
                <div class="ub-cmp-media-scrim" aria-hidden="true"></div>
                <span class="ub-prog-visual-pill">${prog.streamTarget}</span>
              </div>
              <div class="ub-prog-visual-body">
                <h3 class="ub-prog-visual-title">${sp.name}</h3>
                <p class="ub-prog-visual-desc">${sp.focus}</p>
              </div>
            </article>
          `
          )
          .join('');
        enableAutoScroll(specGrid, '.ub-prog-visual-card');
      }

      // 5. Syllabus
      const syllabusGrid = document.getElementById('ubProgSyllabusGrid');
      if (syllabusGrid && Array.isArray(prog.syllabus)) {
        syllabusGrid.innerHTML = prog.syllabus
          .map(
            (mod) => `
            <div class="ub-prog-syllabus-card">
              <div class="ub-prog-syllabus-head">
                <span class="ub-prog-term-pill">${mod.term}</span>
                <h3 class="ub-prog-syllabus-title">${mod.title}</h3>
              </div>
              <ul class="ub-prog-syllabus-list">
                ${mod.subjects.map((sub) => `<li>${sub}</li>`).join('')}
              </ul>
            </div>
          `
          )
          .join('');
      }

      // 6. Eligibility
      if (prog.eligibility) {
        setText('ubProgEligQual', prog.eligibility.qualification);
        setText('ubProgEligScore', prog.eligibility.minScore);
        setText('ubProgEligEntrance', prog.eligibility.entrance);
        setText('ubProgEligExp', prog.eligibility.workExp);
      }

      // 7. Universities Offering This Program
      const unisGrid = document.getElementById('ubProgUnisGrid');
      const unisMoreBtn = document.getElementById('ubProgUnisMoreBtn');
      const uniCount = matchingUnis.length;
      setText('ubProgUnisHeading', `Universities Offering ${prog.title} (${uniCount})`);
      setHref('ubProgUnisViewAll', `./universities.php?stream=${encodeURIComponent(prog.streamTarget)}`, `All ${prog.streamTarget} ↗`);

      let unisExpanded = false;
      function renderProgramUniversities() {
        if (!unisGrid || typeof window.renderUniversityStudioCard !== 'function') return;
        const list = matchingUnis.length ? matchingUnis : allColleges.slice(0, 6);
        const visible = unisExpanded || list.length <= 6 ? list : list.slice(0, 6);
        unisGrid.innerHTML = visible.map((u) => window.renderUniversityStudioCard(u)).join('');

        if (unisMoreBtn) {
          if (list.length > 6) {
            unisMoreBtn.classList.remove('hidden');
            unisMoreBtn.textContent = unisExpanded ? 'Show Fewer Universities' : `Show All ${list.length} Universities`;
          } else {
            unisMoreBtn.classList.add('hidden');
          }
        }
        enableAutoScroll(unisGrid, '.ub-uni-course-card');
      }
      if (unisMoreBtn) {
        unisMoreBtn.addEventListener('click', () => {
          unisExpanded = !unisExpanded;
          renderProgramUniversities();
        });
      }
      renderProgramUniversities();

      // 8. Compare Programs (Image-Centric VS Matchup)
      const peerPrograms = allPrograms.filter((p) => p.id !== prog.id);
      const sameStreamProgs = peerPrograms.filter((p) => p.streamTarget === prog.streamTarget);
      const compareOpts = sameStreamProgs.concat(peerPrograms.filter((p) => p.streamTarget !== prog.streamTarget));
      const cmpSelect = document.getElementById('ubProgCompareSelect');
      const cmpMatrix = document.getElementById('ubProgCompareMatrix');
      const cmpImgA = document.getElementById('ubProgCmpImgA');
      const cmpImgB = document.getElementById('ubProgCmpImgB');

      if (cmpImgA) {
        cmpImgA.src = prog.image;
        cmpImgA.alt = prog.title;
      }
      setText('ubProgCmpFeeA', prog.fee);
      setText('ubProgCmpModeA', prog.mode);
      setText('ubProgCmpNameA', `${prog.title} (${prog.subtitle})`);
      setText('ubProgCmpSubA', `${prog.levelLabel} · ${prog.duration}`);

      if (cmpSelect && compareOpts.length) {
        cmpSelect.innerHTML = compareOpts
          .map((p) => `<option value="${p.id}">${p.title} — ${p.subtitle} (${p.mode})</option>`)
          .join('');
      }

      const lowerFeeWins = (a, b) => (a > 0 && b > 0 ? (a < b ? true : b < a ? false : null) : null);

      function renderProgramCompare(peerId) {
        const peer = allPrograms.find((p) => p.id === peerId) || compareOpts[0];
        if (!peer || !cmpMatrix) return;

        if (cmpImgB) {
          cmpImgB.src = peer.image;
          cmpImgB.alt = peer.title;
        }
        setText('ubProgCmpModeB', peer.mode);
        setText('ubProgCmpSubB', `${peer.levelLabel} · ${peer.duration} · Starting ${peer.fee}`);
        setHref('ubProgCmpPeerLink', `./program.php?id=${encodeURIComponent(peer.id)}`);

        const rows = [
          { label: 'Program Level', a: prog.levelLabel, b: peer.levelLabel, winA: null },
          { label: 'Study Mode', a: prog.mode, b: peer.mode, winA: null },
          { label: 'Duration', a: prog.duration, b: peer.duration, winA: null },
          { label: 'Accreditation', a: prog.accreditation, b: peer.accreditation, winA: null },
          { label: 'Starting Fee', a: prog.fee, b: peer.fee, winA: lowerFeeWins(prog.feeLakhs, peer.feeLakhs), badge: 'Lower Fee' },
          { label: 'EMI Starting From', a: prog.emiStarting, b: peer.emiStarting, winA: null },
          { label: 'Average Salary', a: prog.avgSalary, b: peer.avgSalary, winA: null },
          { label: 'Participating Colleges', a: prog.collegesCount, b: peer.collegesCount, winA: null }
        ];

        cmpMatrix.innerHTML = rows
          .map(
            (r) => `
            <div class="ub-cmp-row">
              <div class="ub-cmp-metric">${r.label}</div>
              <div class="ub-cmp-cell${r.winA === true ? ' is-winner' : ''}">
                <span class="ub-cmp-cell-uni">${prog.title}</span>
                <span class="ub-cmp-cell-val">${r.a}</span>
                ${r.winA === true && r.badge ? `<span class="ub-cmp-lead-pill">${r.badge}</span>` : ''}
              </div>
              <div class="ub-cmp-cell${r.winA === false ? ' is-winner' : ''}">
                <span class="ub-cmp-cell-uni">${peer.title}</span>
                <span class="ub-cmp-cell-val">${r.b}</span>
                ${r.winA === false && r.badge ? `<span class="ub-cmp-lead-pill">${r.badge}</span>` : ''}
              </div>
            </div>
          `
          )
          .join('');
      }

      if (cmpSelect) {
        cmpSelect.addEventListener('change', () => renderProgramCompare(cmpSelect.value));
        renderProgramCompare(cmpSelect.value);
      }

      // 9. Recommended Programs (Image-Centric Studio Cards)
      const recGrid = document.getElementById('ubProgRecommendedGrid');
      if (recGrid && typeof window.renderProgramStudioCard === 'function') {
        const sameCategory = peerPrograms.filter((p) => p.category === prog.category);
        const recList = (sameStreamProgs.length >= 3
          ? sameStreamProgs
          : sameStreamProgs.concat(sameCategory.filter((p) => p.streamTarget !== prog.streamTarget), peerPrograms)
        )
          .filter((item, index, self) => self.findIndex((x) => x.id === item.id) === index)
          .slice(0, 3);

        recGrid.innerHTML = recList
          .map((item) => window.renderProgramStudioCard(item, `./program.php?id=${encodeURIComponent(item.id)}`, 'ub-uni-course-card'))
          .join('');
      }

      // 10. FAQs Accordion
      const faqListEl = document.getElementById('ubProgFaqList');
      if (faqListEl && Array.isArray(prog.faqs)) {
        faqListEl.innerHTML = prog.faqs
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

      // 11. Enquire Form
      const enqSpecSelect = document.getElementById('ubProgEnqSpec');
      if (enqSpecSelect && Array.isArray(prog.specializations)) {
        enqSpecSelect.innerHTML = prog.specializations
          .map((s) => `<option value="${s.name}">${s.name}</option>`)
          .join('');
      }
      setText('ubProgEnquireSub', `Get university shortlists, syllabus PDF & 2026 fee breakup for ${prog.title}`);
      const enqForm = document.getElementById('ubProgEnquireForm');
      const enqSuccess = document.getElementById('ubProgEnqSuccess');
      if (enqForm && enqSuccess) {
        enqForm.addEventListener('submit', (e) => {
          e.preventDefault();
          const chosenSpec = enqSpecSelect ? enqSpecSelect.value : prog.subtitle;
          enqSuccess.textContent = `Request received for ${prog.title} (${chosenSpec}). An academic advisor will call you within 2 hours.`;
          enqSuccess.classList.remove('hidden');
          enqForm.reset();
        });
      }

      const sideEnqBtn = document.getElementById('ubProgSideEnquireBtn');
      if (sideEnqBtn) {
        sideEnqBtn.addEventListener('click', () => {
          const formEl = document.getElementById('prog-enquire');
          const nameInput = document.getElementById('ubProgEnqName');
          if (formEl) formEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
          if (nameInput) setTimeout(() => nameInput.focus(), 240);
        });
      }

    });
  </script>
</body>
</html>