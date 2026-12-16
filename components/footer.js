/* Shared Navbar, Pre-Footer CTA, Footer & Global Interactive Docks */
(function () {
  const pageType = (document.body && document.body.getAttribute('data-ub-page')) || 'home';
  const isHome = pageType === 'home';
  const homePrefix = isHome ? '' : './index.php';

  const footerMount = document.getElementById('ubSharedFooter');
  const dockConfigs = {
    home: {
      links: [
        { label: 'Streams', href: '#explore' },
        { label: 'Programs', href: '#programs' },
        { label: 'Top Colleges', href: '#top-colleges' },
        { label: 'Locations', href: '#locations' }
      ],
      cta: { label: 'Callback', href: '#footer-cta' }
    },
    universities: {
      links: [
        { label: 'Home', href: './index.php' },
        { label: 'Directory', href: '#ubUniDirectory' },
        { label: 'Filters', href: '#ubUniFiltersSidebar' },
        { label: 'Programs', href: './programs.php' }
      ],
      cta: { label: 'Callback', href: '#footer-cta' }
    },
    programs: {
      links: [
        { label: 'Home', href: './index.php' },
        { label: 'Programs', href: '#ubProgDirectory' },
        { label: 'Filters', href: '#ubUniFiltersSidebar' },
        { label: 'Universities', href: './universities.php' }
      ],
      cta: { label: 'Callback', href: '#footer-cta' }
    },
    departments: {
      links: [
        { label: 'Home', href: './index.php' },
        { label: 'Departments', href: '#ubDepartmentDirectory' },
        { label: 'Programs', href: './programs.php' },
        { label: 'Universities', href: './universities.php' }
      ],
      cta: { label: 'Callback', href: '#footer-cta' }
    },
    university: {
      links: [
        { label: 'Programs', href: '#ubUniCourses' },
        { label: 'Placements', href: '#ubOutcomesSection' },
        { label: 'Compare', href: '#ubUniCompare' },
        { label: 'Campus', href: '#ubUniFacilities' },
        { label: 'Reviews', href: '#ubUniReviews' }
      ],
      cta: { label: 'Enquire', href: '#ubUniEnquire' }
    },
    program: {
      links: [
        { label: 'Overview', href: '#prog-overview' },
        { label: 'Roles', href: '#prog-roles' },
        { label: 'Syllabus', href: '#prog-syllabus' },
        { label: 'Universities', href: '#prog-universities' },
        { label: 'Recommended', href: '#prog-recommended' },
        { label: 'FAQs', href: '#prog-faqs' }
      ],
      cta: { label: 'Enquire', href: '#prog-enquire' }
    },
    contact: {
      links: [
        { label: 'Home', href: './index.php' },
        { label: 'Universities', href: './universities.php' },
        { label: 'Programs', href: './programs.php' },
        { label: 'About', href: './about.php' }
      ],
      cta: { label: 'Email Us', href: 'mailto:hello@collegeidea.in' }
    },
    privacy: {
      links: [
        { label: 'Home', href: './index.php' },
        { label: 'Universities', href: './universities.php' },
        { label: 'Programs', href: './programs.php' },
        { label: 'Contact', href: './contact.php' }
      ],
      cta: { label: 'Email Us', href: 'mailto:hello@collegeidea.in' }
    },
    terms: {
      links: [
        { label: 'Home', href: './index.php' },
        { label: 'Universities', href: './universities.php' },
        { label: 'Programs', href: './programs.php' },
        { label: 'Contact', href: './contact.php' }
      ],
      cta: { label: 'Email Us', href: 'mailto:hello@collegeidea.in' }
    },
    compare: {
      links: [
        { label: 'Home', href: './index.php' },
        { label: 'Universities', href: './universities.php' },
        { label: 'Programs', href: './programs.php' },
        { label: 'Compare', href: './compare.php' }
      ],
      cta: { label: 'Email Us', href: 'mailto:hello@collegeidea.in' }
    },
    search: {
      links: [
        { label: 'Home', href: './index.php' },
        { label: 'Universities', href: './universities.php' },
        { label: 'Programs', href: './programs.php' },
        { label: 'Compare', href: './compare.php' }
      ],
      cta: { label: 'Email Us', href: 'mailto:hello@collegeidea.in' }
    },
    login: {
      links: [
        { label: 'Home', href: './index.php' },
        { label: 'Sign Up', href: './signup.php' },
        { label: 'Universities', href: './universities.php' },
        { label: 'Programs', href: './programs.php' }
      ],
      cta: { label: 'Sign Up', href: './signup.php' }
    },
    signup: {
      links: [
        { label: 'Home', href: './index.php' },
        { label: 'Login', href: './login.php' },
        { label: 'Universities', href: './universities.php' },
        { label: 'Programs', href: './programs.php' }
      ],
      cta: { label: 'Login', href: './login.php' }
    }
  };
  const activeDockConfig = dockConfigs[pageType] || dockConfigs.home;
  if (footerMount) {
    footerMount.innerHTML = `
      <section class="ub-footer-wrapper" id="footer-cta">
        <div class="w-full px-4 md:px-6 xl:px-12">
          <div class="mx-auto" style="max-width: 1320px;">
            <!-- High-Contrast Crimson Pre-Footer CTA Stage -->
          <div class="ub-prefooter-cta">
            <div class="grid grid-cols-12 gap-6 items-center justify-between">
              <div class="col-span-12 lg:col-span-7">
                <span class="ub-prefooter-eyebrow">Free 1-on-1 Admission Guidance</span>
                <h2 class="ub-prefooter-title">Not sure which college fits your budget &amp; career goals?</h2>
                <p class="ub-prefooter-desc">
                  Speak directly with a senior College Idea academic advisor to compare UGC-entitled online &amp; campus programs with zero hidden charges.
                </p>

                <div class="ub-cta-group">
                  <button type="button" class="ub-btn-solid" id="ubCtaCallbackFocusBtn">
                    <span>Book Free 1-on-1 Call</span>
                    <span class="ub-btn-icon" aria-hidden="true">&#8599;</span>
                  </button>
                  <a href="${pageType === 'universities' ? '#ubUniDirectory' : './universities.php'}" class="ub-btn-outline">
                    <span>Compare All Colleges</span>
                    <span class="ub-btn-icon" aria-hidden="true">&#8594;</span>
                  </a>
                </div>

                <div class="ub-prefooter-trust">
                  <span class="ub-trust-item">
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                    <span>100% Free Counselling</span>
                  </span>
                  <span class="ub-trust-item">
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                    <span>UGC-DEB &amp; NAAC Verified</span>
                  </span>
                  <span class="ub-trust-item">
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                    <span>No-Cost EMI Assistance</span>
                  </span>
                </div>
              </div>

              <!-- Right Quick Callback Card -->
              <div class="col-span-12 lg:col-start-9 lg:col-span-4">
                <div class="ub-callback-box">
                  <h3 class="ub-callback-heading">Request a 15-Min Callback</h3>
                  <p class="ub-callback-sub">Receive personalized fee &amp; scholarship details today.</p>
                  <form id="ubQuickCallbackForm" class="flex flex-col gap-2">
                    <input type="text" class="ub-cta-input" id="ubCallbackNameInput" placeholder="Your Full Name" required aria-label="Your Full Name" />
                    <input type="tel" class="ub-cta-input" placeholder="Mobile Number (+91)" required aria-label="Mobile Number" />
                    <button type="submit" class="ub-cta-submit">
                      <span>Get Free Guidance</span>
                      <span aria-hidden="true">&#8594;</span>
                    </button>
                  </form>
                  <div id="ubQuickCallbackSuccess" class="hidden mt-2 text-center" style="font-size:0.84rem; color:#ffffff;">
                    Request received! An advisor will call you within 2 hours.
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- Main Balanced Footer -->
          <div class="ub-footer-main">
            <div class="ub-footer-grid">
              <div class="ub-footer-brand-col">
                <a href="${isHome ? '#' : './index.php'}" class="ub-nav-brand pl-0" aria-label="College Idea Home">
                  <img src="./images/logo.png" alt="College Idea" class="ub-footer-logo-img" />
                </a>

                <p class="ub-footer-tagline">
                  India&rsquo;s transparent college discovery &amp; comparison platform helping students evaluate fees, accreditations, and placement ROI.
                </p>

                <a href="mailto:hello@collegeidea.in" class="ub-loc-all-btn">
                  <span>hello@collegeidea.in</span>
                  <span aria-hidden="true">&#8599;</span>
                </a>
              </div>

              <div class="ub-footer-nav-col">
                <div class="ub-footer-col-title">Discover</div>
                <ul class="ub-footer-links">
                  <li><a href="./universities.php">Partner Universities</a></li>
                  <li><a href="./programs.php">Programs Directory</a></li>
                  <li><a href="./specializations.php">Specializations</a></li>
                  <li><a href="./departments.php">Departments</a></li>
                  <li><a href="./rankings.php">Rankings 2026</a></li>
                </ul>
              </div>

              <div class="ub-footer-nav-col">
                <div class="ub-footer-col-title">Tools &amp; Info</div>
                <ul class="ub-footer-links">
                  <li><a href="./compare.php">Compare Colleges</a></li>
                  <li><a href="./search.php">Search All Options</a></li>
                  <li><a href="${homePrefix}#explore">Streams &amp; Exams</a></li>
                  <li><a href="./about.php">About College Idea</a></li>
                  <li><a href="./contact.php">Contact Us</a></li>
                </ul>
              </div>

              <div class="ub-footer-nav-col ub-footer-hubs-col">
                <div class="ub-footer-col-title">Study Hubs</div>
                <ul class="ub-footer-links">
                  <li><a href="./universities.php?city=Delhi">Delhi NCR</a></li>
                  <li><a href="./universities.php?city=Bangalore">Bangalore</a></li>
                  <li><a href="./universities.php?city=Mumbai">Mumbai &amp; Pune</a></li>
                  <li><a href="./universities.php?city=Hyderabad">Hyderabad</a></li>
                  <li><a href="./locations.php">All Locations</a></li>
                </ul>
              </div>

              <div class="ub-footer-alerts-col">
                <div class="ub-footer-alerts-card">
                  <div class="ub-footer-col-title" style="margin-bottom:0.45rem;">2026 Admission Alerts</div>
                  <p class="ub-footer-alerts-desc">
                    Get entrance exam dates, scholarship deadlines, and cutoff updates.
                  </p>
                  <form class="ub-newsletter-form" id="ubNewsletterForm">
                    <input type="email" class="ub-newsletter-input" placeholder="Enter your email" required aria-label="Email address" />
                    <button type="submit" class="ub-newsletter-btn">Join</button>
                  </form>
                  <div id="ubNewsletterMsg" class="hidden mt-2" style="font-size:0.8rem; color:#9f1c33; font-weight:500;">
                    Subscribed to 2026 admission alerts.
                  </div>
                  <p class="ub-footer-alerts-note">Weekly updates &middot; Unsubscribe anytime</p>
                </div>
              </div>
            </div>
          </div>

          <!-- Bottom Copyright Strip -->
          <div class="ub-footer-bottom">
            <span>&copy; 2026 College Idea Education. All rights reserved.</span>
            <div class="ub-footer-legal">
              <a href="./universities.php">UGC-DEB Verified</a>
              <a href="${homePrefix}#analytics">Placement Methodology</a>
              <a href="./privacy.php">Privacy Policy</a>
              <a href="./terms.php">Terms and Conditions</a>
            </div>
          </div>
          </div>
        </div>
      </section>

      <!-- Full-Screen Blur Backdrop on Nav Hover -->
      <div class="ub-nav-blur-backdrop" id="ubNavBackdrop" aria-hidden="true"></div>

      <!-- Full-Screen Search Overlay (Appears in Top 40% with Blurred Background) -->
      <div class="ub-search-overlay" id="ubSearchOverlay" role="dialog" aria-modal="true" aria-label="Search Universities and Courses" aria-hidden="true">
        <div class="ub-search-modal" id="ubSearchModal">
          <div class="ub-search-bar-box">
            <svg class="ub-search-bar-icon" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <circle cx="11" cy="11" r="7" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
            <input
              type="search"
              class="ub-search-overlay-input"
              id="ubOverlaySearchInput"
              placeholder="Search universities, Online MBA, BBA, MCA, locations..."
              aria-label="Search universities and courses"
            />
            <button type="button" class="ub-search-close-btn" id="ubSearchCloseBtn" aria-label="Close search">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>
          </div>
          <div class="ub-search-chips">
            <span class="ub-search-chips-lbl">Popular:</span>
            <a href="./universities.php" class="ub-search-chip">All Universities</a>
            <a href="./universities.php?stream=Management" class="ub-search-chip">Online MBA</a>
            <a href="./universities.php?stream=Engineering" class="ub-search-chip">Engineering &amp; Tech</a>
            <a href="./locations.php" class="ub-search-chip">Study Locations</a>
          </div>
        </div>
      </div>

      <!-- Floating Bottom Sticky Nav Dock -->
      <nav class="ub-bottom-dock" id="ubBottomDock" aria-label="Quick Navigation">
        <a href="#" class="ub-dock-brand" id="ubDockTopBtn" aria-label="Back to top">
          <span class="ub-dock-circle" aria-hidden="true">
            <svg width="13" height="13" viewBox="0 0 16 16" fill="none">
              <polygon points="12,2 4,8 12,14" fill="#ffffff" />
            </svg>
          </span>
        </a>
        <div class="ub-dock-links">
          ${activeDockConfig.links
            .map((item) => `<a href="${item.href}" class="ub-dock-link">${item.label}</a>`)
            .join('')}
        </div>
        <a href="${activeDockConfig.cta.href}" class="ub-dock-cta">
          <span>${activeDockConfig.cta.label}</span>
          <span aria-hidden="true">&#8594;</span>
        </a>
      </nav>

      <!-- Sticky Right-Side Circular Expandable Action Capsule -->
      <div class="ub-fab-dock" id="ubFabDock">
        <div class="ub-fab-menu" id="ubFabMenu" aria-hidden="true">
          <button type="button" class="ub-fab-item" id="ubFabSearch" data-label="Search" aria-label="Search Colleges">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">
              <circle cx="11" cy="11" r="7" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
          </button>

          <a href="./universities.php" class="ub-fab-item" data-label="Universities" aria-label="Browse All Universities">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
              <polyline points="14 2 14 8 20 8" />
              <line x1="9" y1="15" x2="15" y2="15" />
              <line x1="12" y1="12" x2="12" y2="18" />
            </svg>
          </a>

          <a href="tel:+911800123456" class="ub-fab-item" data-label="Call Us" aria-label="Call Us">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">
              <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
            </svg>
          </a>

          <a href="mailto:hello@collegeidea.in" class="ub-fab-item" data-label="Counselling" aria-label="1-on-1 Counselling">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">
              <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
            </svg>
          </a>

          <a href="./signup.php" class="ub-fab-item" data-label="Sign up" aria-label="Sign up">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">
              <circle cx="12" cy="8" r="4" />
              <path d="M5 21a7 7 0 0 1 14 0" />
            </svg>
          </a>

          <a href="./login.php" class="ub-fab-item" data-label="Login" aria-label="Login">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">
              <path d="M10 17l5-5-5-5" />
              <path d="M15 12H3" />
              <path d="M12 3h6a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-6" />
            </svg>
          </a>
        </div>

        <button type="button" class="ub-fab-toggle" id="ubFabToggle" aria-expanded="false" aria-label="Quick Actions">
          <svg class="ub-fab-icon-open" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
            <line x1="12" y1="5" x2="12" y2="19" />
            <line x1="5" y1="12" x2="19" y2="12" />
          </svg>
          <svg class="ub-fab-icon-close" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </button>
      </div>
    `;
  }
})();
