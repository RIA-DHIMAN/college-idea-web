<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Departments | College Idea</title>
  <meta name="description" content="Explore academic departments and discover degree programs by subject at College Idea." />
  <link rel="icon" type="image/png" href="./images/favicon.png" />
  <?php require __DIR__ . '/components/head-assets.php'; ?>
</head>
<body data-ub-page="departments">
  <?php require __DIR__ . '/components/header-mount.php'; ?>

  <main class="ub-departments-page">
    <section class="ub-uni-hero-section" aria-labelledby="ubDepartmentsTitle">
      <div class="w-full px-4 md:px-6 xl:px-12"><div class="mx-auto" style="max-width:1320px;">
        <div class="ub-uni-hero-banner ub-dept-hero">
          <img src="./images/courses/datascience.jpg" alt="Students exploring academic subjects" class="ub-dept-hero-image" />
          <div class="ub-uni-hero-scrim" aria-hidden="true"></div>
          <div class="ub-uni-hero-copy">
            <span class="ub-uni-hero-eyebrow">Find your field of study</span>
            <h1 class="ub-uni-hero-title" id="ubDepartmentsTitle">Explore Departments</h1>
            <p class="ub-uni-hero-desc">Browse subjects, compare the programs within each field, and find a direction that fits your goals.</p>
            <form class="ub-uni-hero-search-form" id="ubDepartmentSearchForm" role="search">
              <span class="ub-uni-hero-search-icon" aria-hidden="true">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="7" /><line x1="21" y1="21" x2="16.65" y2="16.65" /></svg>
              </span>
              <input type="search" id="ubDepartmentSearch" class="ub-uni-hero-search-input" placeholder="Search departments or subjects..." aria-label="Search departments" />
              <button type="submit" class="ub-uni-hero-search-btn"><span>Search</span><span aria-hidden="true">&#8594;</span></button>
            </form>
          </div>
        <nav class="ub-detail-breadcrumb ub-hero-breadcrumb" aria-label="Breadcrumb"><a href="./index.php">Home</a><span aria-hidden="true">/</span><span class="is-current">Departments</span></nav>
        </div>
      </div></div>
    </section>

    <section class="ub-department-directory" id="ubDepartmentDirectory" aria-labelledby="ubDepartmentDirectoryTitle">
      <div class="w-full px-4 md:px-6 xl:px-12"><div class="mx-auto ub-department-container">
        <div class="ub-department-heading">
          <div><span class="ub-about-kicker">Browse by subject</span><h2 class="ub-about-section-title" id="ubDepartmentDirectoryTitle">Choose a department to explore.</h2></div>
          <p id="ubDepartmentCount" aria-live="polite"></p>
        </div>
        <div class="ub-department-grid" id="ubDepartmentGrid" data-load-more-grid></div>
        <div class="ub-department-empty hidden" id="ubDepartmentEmpty" role="status">No departments match that search. Try another subject.</div>
      </div></div>
    </section>

  </main>

  <?php require __DIR__ . '/components/footer-mount.php'; ?>
  <script src="./assets/js/data/programs-data.js?v=1"></script>
  <script src="./components/header.js?v=10"></script>
  <script src="./components/footer.js?v=5"></script>
  <script src="./assets/js/layout-interactions.js?v=2"></script>
  <script>
    document.addEventListener('DOMContentLoaded', () => {
      const programs = Array.isArray(window.UB_ALL_PROGRAMS) ? window.UB_ALL_PROGRAMS : [];
      const departmentDefinitions = [
        { name: 'Management', description: 'Build skills in leadership, business strategy, finance, and marketing.', stream: 'Management' },
        { name: 'Business Administration', description: 'Explore the foundations of business operations and organizational leadership.', query: 'business' },
        { name: 'Finance', description: 'Study financial planning, corporate finance, and investment fundamentals.', query: 'finance' },
        { name: 'Marketing', description: 'Explore market research, brand strategy, and digital growth.', query: 'marketing' },
        { name: 'Computer Applications', description: 'Explore software, computing, data, cloud, and applied technology.', stream: 'Computer Applications' },
        { name: 'Data Science & AI', description: 'Build skills in analytics, artificial intelligence, and data-led problem solving.', query: 'data' },
        { name: 'Engineering', description: 'Discover engineering disciplines, technical design, and applied systems.', stream: 'Engineering' },
        { name: 'Software & Cloud Computing', description: 'Explore application development, cloud platforms, and computing systems.', query: 'cloud' },
        { name: 'Commerce', description: 'Study commerce, business, economics, and related fields.', stream: 'Commerce' },
        { name: 'Accounting & Taxation', description: 'Explore accounting principles, taxation, and financial reporting.', query: 'tax' },
        { name: 'Science', description: 'Explore scientific study across foundational and applied subjects.', stream: 'Science' },
        { name: 'Pharmacy', description: 'Learn about pharmaceutical sciences, medicines, and healthcare practice.', stream: 'Pharmacy' },
        { name: 'Arts & Humanities', description: 'Study humanities, social sciences, communication, and creative disciplines.', stream: 'Arts' },
        { name: 'Medicine & Health Sciences', description: 'Explore medical education and healthcare pathways.', stream: 'Medical' },
        { name: 'Education', description: 'Prepare for teaching, learning design, and educational leadership.', stream: 'Education' },
        { name: 'Leadership Studies', description: 'Develop leadership, strategic thinking, and executive decision-making.', query: 'leadership' }
      ];
      const searchCorpus = (program) => `${program.title} ${program.subtitle} ${program.desc} ${program.mode} ${program.accreditation} ${program.streamTarget}`.toLowerCase();
      const departments = departmentDefinitions.map((department) => {
        const items = department.stream
          ? programs.filter((program) => program.streamTarget === department.stream)
          : programs.filter((program) => searchCorpus(program).includes(department.query));
        return { ...department, items };
      }).filter((department) => department.items.length > 0);
      const departmentGridPath = Array.from({ length: 9 }, (_, index) => {
        const line = (index + 1) * 10;
        return `M${line} 0V100M0 ${line}H100`;
      }).join('');
      const departmentArt = `<span class="ub-department-card-art" aria-hidden="true"><svg class="ub-department-card-grid ub-department-card-grid-top" viewBox="0 0 100 100" preserveAspectRatio="none"><path d="${departmentGridPath}"/></svg><svg class="ub-department-card-grid ub-department-card-grid-bottom" viewBox="0 0 100 100" preserveAspectRatio="none"><path d="${departmentGridPath}"/></svg></span>`;

      const search = document.getElementById('ubDepartmentSearch');
      const form = document.getElementById('ubDepartmentSearchForm');
      const grid = document.getElementById('ubDepartmentGrid');
      const count = document.getElementById('ubDepartmentCount');
      const empty = document.getElementById('ubDepartmentEmpty');
      const render = () => {
        const query = (search?.value || '').trim().toLowerCase();
        const filtered = departments.filter((department) => `${department.name} ${department.description} ${department.items.map((item) => `${item.title} ${item.subtitle}`).join(' ')}`.toLowerCase().includes(query));
        if (count) count.textContent = `${filtered.length} ${filtered.length === 1 ? 'department' : 'departments'}`;
        if (empty) empty.classList.toggle('hidden', filtered.length > 0);
        if (!grid) return;
        grid.innerHTML = filtered.map((department, index) => {
          const { name, description, items, stream, query: filterQuery } = department;
          const examplePrograms = items.slice(0, 3).map((item) => item.title).join(' · ');
          const href = stream
            ? `./programs.php?stream=${encodeURIComponent(stream)}`
            : `./programs.php?q=${encodeURIComponent(filterQuery)}`;
          return `
            <a class="ub-department-card" href="${href}">
              ${departmentArt}
              <span class="ub-department-card-count">${items.length} ${items.length === 1 ? 'program' : 'programs'}</span>
              <h3>${name}</h3>
              <p>${description}</p>
              <div class="ub-department-card-examples">${examplePrograms}</div>
              <span class="ub-department-card-link">Explore programs <span aria-hidden="true">&#8594;</span></span>
            </a>
          `;
        }).join('');
      };

      search?.addEventListener('input', render);
      form?.addEventListener('submit', (event) => {
        event.preventDefault();
        render();
        document.getElementById('ubDepartmentDirectory')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
      render();
    });
  </script>
  <script src="./assets/js/load-more-cards.js?v=1"></script>
</body>
</html>