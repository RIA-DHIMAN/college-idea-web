/* Shared Navbar, Pre-Footer CTA, Footer & Global Interactive Docks */
(function () {
  const pageType = (document.body && document.body.getAttribute('data-ub-page')) || 'home';
  const isHome = pageType === 'home';
  const homePrefix = isHome ? '' : './index.php';
  const headerMount = document.getElementById('ubSharedHeader');

  if (headerMount) {
    const navInnerHtml = `
      <nav class="ub-pill-nav" aria-label="Primary Navigation">
            <a href="${isHome ? '#' : './index.php'}" class="ub-nav-brand" aria-label="College Idea Home">
              <img src="./images/logo.png" alt="College Idea" class="ub-nav-logo-img" />
            </a>

            <div class="ub-nav-cells">
              <a href="./about.php" class="ub-nav-cell${pageType === 'about' ? ' is-active' : ''}">About</a>
              <div class="ub-nav-dropdown ub-nav-discover${['universities', 'programs', 'departments', 'search', 'locations', 'specializations'].includes(pageType) ? ' is-active' : ''}">
                <button type="button" class="ub-nav-cell ub-nav-dropdown-trigger" id="ubDiscoverToggle" aria-expanded="false" aria-controls="ubDiscoverMenu">
                  <span>Discover</span><span class="ub-nav-caret" aria-hidden="true"></span>
                </button>
                <div class="ub-dropdown-panel ub-discover-panel" id="ubDiscoverMenu" aria-label="Discover study options">
                  <div class="ub-discover-categories" role="tablist" aria-label="Discover categories">
                    <button type="button" class="ub-discover-category is-selected" role="tab" aria-selected="true" data-discover-category="study">Study options <span aria-hidden="true">&#8594;</span></button>
                    <button type="button" class="ub-discover-category" role="tab" aria-selected="false" data-discover-category="compare">Compare &amp; choose <span aria-hidden="true">&#8594;</span></button>
                    <button type="button" class="ub-discover-category" role="tab" aria-selected="false" data-discover-category="guidance">Guidance &amp; support <span aria-hidden="true">&#8594;</span></button>
                  </div>
                  <div class="ub-discover-link-panels">
                    <div class="ub-discover-links is-selected" role="tabpanel" data-discover-links="study">
                      <span class="ub-discover-group-label">Find your path</span>
                      <a href="./universities.php"${pageType === 'universities' ? ' class="is-current"' : ''}><strong>Universities</strong><small>Browse the college directory</small><span class="ub-discover-link-arrow">&#8599;</span></a>
                      <a href="./university.php?id=1"${pageType === 'university' ? ' class="is-current"' : ''}><strong>University profile</strong><small>See a detailed institution page</small><span class="ub-discover-link-arrow">&#8599;</span></a>
                      <a href="./programs.php"${pageType === 'programs' ? ' class="is-current"' : ''}><strong>Programs</strong><small>Find a degree that fits</small><span class="ub-discover-link-arrow">&#8599;</span></a>
                      <a href="./program.php?id=online-mba"${pageType === 'program' ? ' class="is-current"' : ''}><strong>Program details</strong><small>See a program in depth</small><span class="ub-discover-link-arrow">&#8599;</span></a>
                      <a href="./departments.php"${pageType === 'departments' ? ' class="is-current"' : ''}><strong>Departments</strong><small>Browse by subject area</small><span class="ub-discover-link-arrow">&#8599;</span></a>
                      <a href="./specializations.php"${pageType === 'specializations' ? ' class="is-current"' : ''}><strong>Specializations</strong><small>Choose a focused study path</small><span class="ub-discover-link-arrow">&#8599;</span></a>
                    </div>
                    <div class="ub-discover-links" role="tabpanel" data-discover-links="compare" hidden>
                      <span class="ub-discover-group-label">Make a confident choice</span>
                      <a href="./compare.php"${pageType === 'compare' ? ' class="is-current"' : ''}><strong>Compare options</strong><small>Colleges or programs, side by side</small><span class="ub-discover-link-arrow">&#8599;</span></a>
                      <a href="./rankings.php"${pageType === 'rankings' ? ' class="is-current"' : ''}><strong>College rankings</strong><small>Explore institutions by rank</small><span class="ub-discover-link-arrow">&#8599;</span></a>
                      <a href="./search.php"${pageType === 'search' ? ' class="is-current"' : ''}><strong>Search</strong><small>Find colleges and courses</small><span class="ub-discover-link-arrow">&#8599;</span></a>
                      <a href="./locations.php"${pageType === 'locations' ? ' class="is-current"' : ''}><strong>Study locations</strong><small>Explore popular student cities</small><span class="ub-discover-link-arrow">&#8599;</span></a>
                      <a href="${isHome ? '#' : './index.php'}"><strong>Home</strong><small>Return to the main page</small><span class="ub-discover-link-arrow">&#8599;</span></a>
                    </div>
                    <div class="ub-discover-links" role="tabpanel" data-discover-links="guidance" hidden>
                      <span class="ub-discover-group-label">We can help you move forward</span>
                      <a href="./about.php"${pageType === 'about' ? ' class="is-current"' : ''}><strong>About College Idea</strong><small>How we help students explore</small><span class="ub-discover-link-arrow">&#8599;</span></a>
                      <a href="./contact.php#ubContactEnquiryForm"><strong>Talk to an advisor</strong><small>Get help with your next step</small><span class="ub-discover-link-arrow">&#8599;</span></a>
                      <a href="./contact.php"${pageType === 'contact' ? ' class="is-current"' : ''}><strong>Contact</strong><small>Email, phone, and enquiry form</small><span class="ub-discover-link-arrow">&#8599;</span></a>
                      <a href="./login.php"${pageType === 'login' ? ' class="is-current"' : ''}><strong>Student Login</strong><small>Access saved shortlists &amp; comparisons</small><span class="ub-discover-link-arrow">&#8599;</span></a>
                      <a href="./signup.php"${pageType === 'signup' ? ' class="is-current"' : ''}><strong>Create Account</strong><small>Free signup for 2026 admission alerts</small><span class="ub-discover-link-arrow">&#8599;</span></a>
                      <a href="./privacy.php"${pageType === 'privacy' ? ' class="is-current"' : ''}><strong>Privacy Policy</strong><small>How submitted information is handled</small><span class="ub-discover-link-arrow">&#8599;</span></a>
                      <a href="./terms.php"${pageType === 'terms' ? ' class="is-current"' : ''}><strong>Terms and Conditions</strong><small>Terms for using the website</small><span class="ub-discover-link-arrow">&#8599;</span></a>
                    </div>
                  </div>
                  <a href="./contact.php#ubContactEnquiryForm" class="ub-discover-feature">
                    <img src="./images/loc/ahemdabad.webp" alt="University campus" loading="lazy" />
                    <span class="ub-discover-feature-shade" aria-hidden="true"></span>
                    <span class="ub-discover-feature-copy"><small>Need a starting point?</small><strong>Let’s find the right next step.</strong><span>Talk with our team <b aria-hidden="true">&#8599;</b></span></span>
                  </a>
                </div>
              </div>
              <a href="./compare.php" class="ub-nav-cell${pageType === 'compare' ? ' is-active' : ''}">Compare</a>
              <a href="./rankings.php" class="ub-nav-cell${pageType === 'rankings' ? ' is-active' : ''}">Rankings</a>
              <a href="./contact.php" class="ub-nav-cell${pageType === 'contact' ? ' is-active' : ''}">Contact</a>
            </div>

            <div class="ub-nav-utility">
              <a href="./search.php" class="ub-search-btn" id="ubNavSearchBtn" aria-label="Open search page" title="Search Colleges &amp; Courses">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
                  <circle cx="11" cy="11" r="7" />
                  <line x1="21" y1="21" x2="16.65" y2="16.65" />
                </svg>
              </a>
            </div>

            <button type="button" class="ub-mobile-toggle" id="ubMenuToggle" aria-expanded="false" aria-label="Toggle Menu">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
                <line x1="4" y1="7" x2="20" y2="7" />
                <line x1="4" y1="12" x2="20" y2="12" />
                <line x1="4" y1="17" x2="20" y2="17" />
              </svg>
            </button>

            <a href="./login.php" class="ub-nav-cta">
              <span>Sign up / Login</span>
              <span class="ub-nav-cta-arrow" aria-hidden="true">&#8594;</span>
            </a>
          </nav>

          <div class="ub-mobile-drawer" id="ubMobileDrawer">
            <a href="./login.php"${pageType === 'login' ? ' class="is-active"' : ''}>Login</a>
            <a href="./signup.php"${pageType === 'signup' ? ' class="is-active"' : ''}>Sign Up</a>
            <a href="./about.php"${pageType === 'about' ? ' class="is-active"' : ''}>About</a>
            <a href="./search.php"${pageType === 'search' ? ' class="is-active"' : ''}>Search</a>
            <a href="./universities.php"${pageType === 'universities' ? ' class="is-active"' : ''}>Universities</a>
            <a href="./university.php?id=1"${pageType === 'university' ? ' class="is-active"' : ''}>University profile</a>
            <a href="./programs.php"${pageType === 'programs' ? ' class="is-active"' : ''}>Programs (MBA, BBA, MCA)</a>
            <a href="./program.php?id=online-mba"${pageType === 'program' ? ' class="is-active"' : ''}>Program details</a>
            <a href="./specializations.php"${pageType === 'specializations' ? ' class="is-active"' : ''}>Specializations</a>
            <a href="./compare.php"${pageType === 'compare' ? ' class="is-active"' : ''}>Compare colleges &amp; programs</a>
            <a href="./departments.php"${pageType === 'departments' ? ' class="is-active"' : ''}>Departments</a>
            <a href="./rankings.php"${pageType === 'rankings' ? ' class="is-active"' : ''}>Rankings</a>
            <a href="./locations.php"${pageType === 'locations' ? ' class="is-active"' : ''}>Study Locations</a>
            <a href="./contact.php"${pageType === 'contact' ? ' class="is-active"' : ''}>Contact Us</a>
            <a href="./privacy.php"${pageType === 'privacy' ? ' class="is-active"' : ''}>Privacy Policy</a>
            <a href="./terms.php"${pageType === 'terms' ? ' class="is-active"' : ''}>Terms and Conditions</a>
          </div>
    `;

    headerMount.innerHTML = headerMount.hasAttribute('data-nav-only')
      ? navInnerHtml
      : `<div class="ub-hero-top ub-page-header-top"><div class="w-full px-4 md:px-6 xl:px-12">${navInnerHtml}</div></div>`;

    const discoverToggle = headerMount.querySelector('#ubDiscoverToggle');
    const discoverDropdown = headerMount.querySelector('.ub-nav-discover');
    if (discoverToggle && discoverDropdown) {
      const closeDiscover = () => {
        discoverDropdown.classList.remove('is-open');
        discoverToggle.setAttribute('aria-expanded', 'false');
      };
      discoverToggle.addEventListener('click', () => {
        const open = discoverDropdown.classList.toggle('is-open');
        discoverToggle.setAttribute('aria-expanded', String(open));
      });
      discoverDropdown.querySelectorAll('.ub-discover-panel a').forEach((link) => link.addEventListener('click', closeDiscover));
      const categoryButtons = discoverDropdown.querySelectorAll('[data-discover-category]');
      const linkPanels = discoverDropdown.querySelectorAll('[data-discover-links]');
      categoryButtons.forEach((button) => {
        const activateCategory = () => {
          categoryButtons.forEach((item) => {
            const active = item === button;
            item.classList.toggle('is-selected', active);
            item.setAttribute('aria-selected', String(active));
          });
          linkPanels.forEach((panel) => {
            const active = panel.dataset.discoverLinks === button.dataset.discoverCategory;
            panel.classList.toggle('is-selected', active);
            panel.hidden = !active;
          });
        };
        button.addEventListener('mouseenter', activateCategory);
        button.addEventListener('focus', activateCategory);
        button.addEventListener('click', activateCategory);
      });
      document.addEventListener('click', (event) => {
        if (!discoverDropdown.contains(event.target)) closeDiscover();
      });
      window.addEventListener('scroll', closeDiscover, { passive: true });
      document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape') {
          closeDiscover();
          discoverToggle.focus();
        }
      });
    }
  }
})();
