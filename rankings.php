<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>University Rankings | College Idea</title>
  <meta name="description" content="Explore university rankings by category and compare scores, accreditation, median CTC, and fees." />
  <link rel="icon" type="image/png" href="./images/favicon.png" />
  <?php require __DIR__ . '/components/head-assets.php'; ?>
</head>
<body data-ub-page="rankings">
  <?php require __DIR__ . '/components/header-mount.php'; ?>
  <main class="ub-rankings-page">
    <section class="ub-uni-hero-section" aria-labelledby="ubRankingsTitle">
      <div class="w-full px-4 md:px-6 xl:px-12"><div class="mx-auto" style="max-width:1320px;">
        <div class="ub-uni-hero-banner ub-dept-hero">
          <img src="./images/loc/ahemdabad.webp" alt="University landmark in Ahmedabad" class="ub-dept-hero-image" />
          <div class="ub-uni-hero-scrim" aria-hidden="true"></div>
          <div class="ub-uni-hero-copy">
            <span class="ub-uni-hero-eyebrow">Compare by category and outcomes</span>
            <h1 class="ub-uni-hero-title" id="ubRankingsTitle">University Rankings</h1>
            <p class="ub-uni-hero-desc">Explore leading universities by ranking, accreditation, score, median CTC, and fees.</p>
            <form class="ub-uni-hero-search-form" id="ubRankingsSearchForm" role="search">
              <span class="ub-uni-hero-search-icon" aria-hidden="true">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="7" /><line x1="21" y1="21" x2="16.65" y2="16.65" /></svg>
              </span>
              <input type="search" id="ubRankingsSearch" class="ub-uni-hero-search-input" placeholder="Search universities or cities..." aria-label="Search rankings" />
              <button type="submit" class="ub-uni-hero-search-btn"><span>Search</span><span aria-hidden="true">&#8594;</span></button>
            </form>
          </div>
        <nav class="ub-detail-breadcrumb ub-hero-breadcrumb" aria-label="Breadcrumb"><a href="./index.php">Home</a><span aria-hidden="true">/</span><span class="is-current">Rankings</span></nav>
        </div>
      </div></div>
    </section>

    <section class="ub-department-directory" id="ubRankingsDirectory" aria-labelledby="ubRankingsDirectoryTitle">
      <div class="w-full px-4 md:px-6 xl:px-12"><div class="mx-auto ub-department-container">
        <div class="ub-department-heading ub-rankings-heading">
          <div><span class="ub-about-kicker">NIRF &amp; NAAC benchmarks</span><h2 class="ub-about-section-title" id="ubRankingsDirectoryTitle">Compare universities by ranking.</h2></div>
          <p id="ubRankingsCount" aria-live="polite"></p>
        </div>
        <div class="ub-rankings-filters">
          <div class="ub-ranking-category-filters" role="group" aria-label="Filter universities by ranking category">
            <button type="button" class="ub-ranking-filter active" data-ranking-category-filter="all" aria-pressed="true">All</button>
            <button type="button" class="ub-ranking-filter" data-ranking-category-filter="Overall" aria-pressed="false">NIRF Overall</button>
            <button type="button" class="ub-ranking-filter" data-ranking-category-filter="Engineering" aria-pressed="false">Engineering</button>
            <button type="button" class="ub-ranking-filter" data-ranking-category-filter="Management" aria-pressed="false">Management</button>
            <button type="button" class="ub-ranking-filter" data-ranking-category-filter="Rising" aria-pressed="false">Rising</button>
          </div>
          <label class="ub-ranking-accreditation-filter" for="ubRankingsAccreditationFilter">
            <span>Accreditation</span>
            <select id="ubRankingsAccreditationFilter"><option value="">All accreditations</option></select>
          </label>
        </div>
        <div class="ub-rankings-card-grid" id="ubRankingsCards" data-load-more-grid role="list" aria-label="Universities and their category rankings"></div>
        <div class="ub-department-empty hidden" id="ubRankingsEmpty" role="status">No universities match these filters. Adjust the filters or search for another name or city.</div>
      </div></div>
    </section>
  </main>
  <?php require __DIR__ . '/components/footer-mount.php'; ?>
  <script src="./assets/js/data/colleges-data.js?v=1"></script>
  <script src="./assets/js/data/rankings-data.js?v=1"></script>
  <script src="./components/header.js?v=10"></script>
  <script src="./components/footer.js?v=5"></script>
  <script src="./assets/js/layout-interactions.js?v=2"></script>
  <script>
    document.addEventListener('DOMContentLoaded', () => {
      const rankings = window.UB_RANKED_UNIVERSITIES || {};
      const collegeDetails = window.UB_ALL_COLLEGES || [];
      const search = document.getElementById('ubRankingsSearch');
      const form = document.getElementById('ubRankingsSearchForm');
      const cards = document.getElementById('ubRankingsCards');
      const count = document.getElementById('ubRankingsCount');
      const empty = document.getElementById('ubRankingsEmpty');
      const accreditationFilter = document.getElementById('ubRankingsAccreditationFilter');
      const categoryFilterButtons = Array.from(document.querySelectorAll('[data-ranking-category-filter]'));
      let selectedCategory = 'all';
      const categories = ['Overall', 'Engineering', 'Management', 'Rising'];
      const accreditationAssets = [
        { name: 'NIRF', pattern: /\bNIRF\b/i, src: './images/acc/nirf.png' },
        { name: 'NAAC', pattern: /\bNAAC\b/i, src: './images/acc/nacc.png' },
        { name: 'UGC', pattern: /\bUGC\b/i, src: './images/acc/ugc.png' },
        { name: 'AICTE', pattern: /\bAICTE\b/i, src: './images/acc/AICTE.jpeg' },
        { name: 'NBA', pattern: /\bNBA\b/i, src: './images/acc/nba.webp' },
        { name: 'BCI', pattern: /\bBCI\b/i, src: './images/acc/bci.jpg' },
        { name: 'ICAR', pattern: /\bICAR\b/i, src: './images/acc/ICAR.jpg' },
        { name: 'INC', pattern: /\bINC\b/i, src: './images/acc/inc.png' },
        { name: 'NCTE', pattern: /\bNCTE\b/i, src: './images/acc/NCTE.jpg' },
        { name: 'NMC', pattern: /\bNMC\b/i, src: './images/acc/nmc.webp' },
        { name: 'PCI', pattern: /\bPCI\b/i, src: './images/acc/pci.jpg' },
        { name: 'MCC', pattern: /\bMCC\b/i, src: './images/acc/mcc.jpg' },
        { name: 'QS', pattern: /\bQS\b/i, src: './images/acc/qs.png' }
      ];
      const normalize = (value) => String(value || '').toLowerCase().replace(/[^a-z0-9]/g, '');
      const findCollegeDetails = (entry) => collegeDetails.find((college) => normalize(college.initials) === normalize(entry.code))
        || collegeDetails.find((college) => normalize(college.name) === normalize(entry.name));
      const gridPath = Array.from({ length: 9 }, (_, index) => {
        const line = (index + 1) * 10;
        return `M${line} 0V100M0 ${line}H100`;
      }).join('');
      const institutions = new Map();
      categories.forEach((category) => {
        (Array.isArray(rankings[category]) ? rankings[category] : []).forEach((entry) => {
          const key = entry.code || entry.name;
          const details = findCollegeDetails(entry);
          const institution = institutions.get(key) || { code: entry.code || '', name: entry.name, city: entry.city, categories: {}, accreditation: details?.accreditation || '', affiliation: details?.affiliation || '' };
          if (category === 'Overall' || !institution.name) {
            institution.name = entry.name;
            institution.city = entry.city;
          }
          institution.categories[category] = entry;
          institutions.set(key, institution);
        });
      });
      const allInstitutions = Array.from(institutions.values()).sort((a, b) => {
        const aRank = Number(a.categories.Overall?.rank) || Number.MAX_SAFE_INTEGER;
        const bRank = Number(b.categories.Overall?.rank) || Number.MAX_SAFE_INTEGER;
        return aRank - bRank || a.name.localeCompare(b.name);
      });
      const recognitionText = (university) => `${university.accreditation} ${university.affiliation} ${Object.values(university.categories).map((entry) => entry.grade).join(' ')} ${university.categories.Overall ? 'NIRF' : ''}`;
      const accreditationFilters = [...accreditationAssets.map((asset) => asset.name), 'AACSB'];
      accreditationFilters.forEach((name) => {
        if (!allInstitutions.some((university) => new RegExp(`\\b${name}\\b`, 'i').test(recognitionText(university)))) return;
        const option = document.createElement('option');
        option.value = name;
        option.textContent = name;
        accreditationFilter?.append(option);
      });

      const render = () => {
        const query = (search?.value || '').trim().toLowerCase();
        const selectedAccreditation = accreditationFilter?.value || '';
        const filtered = allInstitutions.filter((university) => {
          const categoryText = Object.values(university.categories).map((entry) => `${entry.rank} ${entry.grade} ${entry.score}`).join(' ');
          const matchesCategory = selectedCategory === 'all' || Boolean(university.categories[selectedCategory]);
          const matchesAccreditation = !selectedAccreditation || new RegExp(`\\b${selectedAccreditation}\\b`, 'i').test(recognitionText(university));
          return matchesCategory && matchesAccreditation && `${university.name} ${university.city} ${university.code} ${categoryText} ${recognitionText(university)}`.toLowerCase().includes(query);
        });
        const rankingCount = filtered.reduce((total, university) => total + Object.keys(university.categories).length, 0);
        if (count) count.textContent = `${filtered.length} universities · ${rankingCount} category rankings`;
        if (empty) empty.classList.toggle('hidden', filtered.length > 0);
        if (!cards) return;
        cards.innerHTML = filtered.map((university) => {
          const rankedEntries = categories.map((category) => ({ category, entry: university.categories[category] })).filter((item) => item.entry);
          const best = rankedEntries.slice().sort((a, b) => Number(a.entry.rank) - Number(b.entry.rank))[0];
          const overallRank = university.categories.Overall?.rank;
          const logoText = `${overallRank ? 'NIRF ' : ''}${university.accreditation} ${university.affiliation} ${rankedEntries.map(({ entry }) => entry.grade).join(' ')}`;
          const logos = accreditationAssets.filter((asset) => asset.pattern.test(logoText));
          return `
            <article class="ub-ranking-card" role="listitem">
              <span class="ub-department-card-art" aria-hidden="true"><svg class="ub-department-card-grid ub-department-card-grid-top" viewBox="0 0 100 100" preserveAspectRatio="none"><path d="${gridPath}"/></svg><svg class="ub-department-card-grid ub-department-card-grid-bottom" viewBox="0 0 100 100" preserveAspectRatio="none"><path d="${gridPath}"/></svg></span>
              <span class="ub-department-card-count ub-ranking-nirf-pill">NIRF Overall Rank ${overallRank ? `#${overallRank}` : '—'}</span>
              <div class="ub-ranking-card-top">
                <div class="ub-ranking-identity">
                  <span class="ub-rankings-monogram">${university.code}</span>
                  <div><h3>${university.name}</h3><p>${university.city}</p></div>
                </div>
              </div>
              <div class="ub-ranking-metrics">
                ${categories.map((category) => {
                  const entry = university.categories[category];
                  return `<div class="ub-ranking-metric${entry ? '' : ' is-unlisted'}"><span>${category}</span><strong>${entry ? `#${entry.rank}` : '—'}</strong><small>${entry ? `${entry.score}/100` : 'Not ranked'}</small></div>`;
                }).join('')}
              </div>
              <div class="ub-ranking-accreditations"><span class="ub-ranking-accreditations-label">Accreditations</span><div class="ub-ranking-logos">${logos.length ? logos.map((logo) => `<img src="${logo.src}" alt="${logo.name}" title="${logo.name}" loading="lazy" />`).join('') : `<span class="ub-ranking-accreditation-text">${best.entry.grade}</span>`}</div></div>
              <div class="ub-ranking-card-footer">
                <span>${rankedEntries.length} ${rankedEntries.length === 1 ? 'category' : 'categories'}</span>
                <a href="./universities.php">View university <span aria-hidden="true">&#8594;</span></a>
              </div>
            </article>
          `;
        }).join('');
      };

      categoryFilterButtons.forEach((button) => button.addEventListener('click', () => {
        selectedCategory = button.dataset.rankingCategoryFilter || 'all';
        categoryFilterButtons.forEach((filterButton) => {
          const isActive = filterButton === button;
          filterButton.classList.toggle('active', isActive);
          filterButton.setAttribute('aria-pressed', String(isActive));
        });
        render();
      }));
      accreditationFilter?.addEventListener('change', render);
      search?.addEventListener('input', render);
      form?.addEventListener('submit', (event) => {
        event.preventDefault();
        render();
        document.getElementById('ubRankingsDirectory')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
      render();
    });
  </script>
  <script src="./assets/js/load-more-cards.js?v=1"></script>
</body>
</html>