(function () {
  const colleges = Array.isArray(window.UB_ALL_COLLEGES) ? window.UB_ALL_COLLEGES : [];
  const programs = Array.isArray(window.UB_ALL_PROGRAMS) ? window.UB_ALL_PROGRAMS : [];
  const departments = [
    { name: 'Management', description: 'Business strategy, leadership, finance, and marketing.', stream: 'Management' },
    { name: 'Business Administration', description: 'Business operations and organizational leadership.', query: 'business' },
    { name: 'Finance', description: 'Financial planning, corporate finance, and investment.', query: 'finance' },
    { name: 'Marketing', description: 'Market research, brand strategy, and digital growth.', query: 'marketing' },
    { name: 'Computer Applications', description: 'Software, computing, data, and applied technology.', stream: 'Computer Applications' },
    { name: 'Data Science & AI', description: 'Analytics, artificial intelligence, and data-led problem solving.', query: 'data' },
    { name: 'Engineering', description: 'Engineering disciplines, technical design, and applied systems.', stream: 'Engineering' },
    { name: 'Commerce', description: 'Commerce, business, economics, and related fields.', stream: 'Commerce' },
    { name: 'Accounting & Taxation', description: 'Accounting principles, taxation, and financial reporting.', query: 'tax' },
    { name: 'Science', description: 'Foundational and applied scientific study.', stream: 'Science' },
    { name: 'Pharmacy', description: 'Pharmaceutical sciences, medicines, and healthcare practice.', stream: 'Pharmacy' },
    { name: 'Arts & Humanities', description: 'Humanities, social sciences, communication, and creative disciplines.', stream: 'Arts' },
    { name: 'Medicine & Health Sciences', description: 'Medical education and healthcare pathways.', stream: 'Medical' },
    { name: 'Education', description: 'Teaching, learning design, and educational leadership.', stream: 'Education' },
    { name: 'Leadership Studies', description: 'Leadership, strategic thinking, and executive decision-making.', query: 'leadership' }
  ];
  const input = document.getElementById('ubSearchPageInput');
  const form = document.getElementById('ubSearchPageForm');
  const results = document.getElementById('ubSearchResults');
  const count = document.getElementById('ubSearchResultCount');
  const empty = document.getElementById('ubSearchEmpty');
  const moreButton = document.getElementById('ubSearchMore');
  const filterButtons = Array.from(document.querySelectorAll('[data-search-type]'));
  const pageSize = 18;
  let activeType = new URLSearchParams(window.location.search).get('type') || 'all';
  let visibleCount = pageSize;

  if (!input || !results || !count) return;

  const params = new URLSearchParams(window.location.search);
  input.value = params.get('q') || '';
  if (!filterButtons.some((button) => button.dataset.searchType === activeType)) activeType = 'all';

  const normalize = (value) => String(value ?? '').toLocaleLowerCase().trim();
  const matches = (record, query) => normalize(record.searchText).includes(query);

  function getResults(query) {
    const items = [];
    if (activeType === 'all' || activeType === 'college') {
      colleges.forEach((college) => items.push({
        type: 'college',
        data: college,
        searchText: `${college.name} ${college.stream} ${college.category} ${college.location} ${college.city} ${college.state} ${college.program} ${college.accreditation}`
      }));
    }
    if (activeType === 'all' || activeType === 'program') {
      programs.forEach((program) => items.push({
        type: 'program',
        data: program,
        searchText: `${program.title} ${program.subtitle} ${program.desc} ${program.mode} ${program.accreditation} ${program.streamTarget} ${program.levelLabel}`
      }));
    }
    if (activeType === 'all' || activeType === 'department') {
      departments.forEach((department) => items.push({
        type: 'department',
        data: department,
        searchText: `${department.name} ${department.description} ${department.stream || ''} ${department.query || ''}`
      }));
    }
    return items.filter((item) => matches(item, query));
  }

  function renderDepartment(department) {
    const target = department.stream
      ? `./programs.php?stream=${encodeURIComponent(department.stream)}`
      : `./programs.php?q=${encodeURIComponent(department.query || department.name)}`;
    const image = (programs.find((program) => program.streamTarget === department.stream) || {}).image || './images/courses/datascience.jpg';
    return `<a class="ub-search-department-card" href="${target}">
      <img src="${image}" alt="" loading="lazy" />
      <span class="ub-search-department-content"><span class="ub-search-department-label">Department</span><strong>${department.name}</strong><span>${department.description}</span><em>Explore programs &#8599;</em></span>
    </a>`;
  }

  function renderResult(item) {
    if (item.type === 'college' && typeof window.renderUniversityStudioCard === 'function') {
      return window.renderUniversityStudioCard(item.data, './universities.php');
    }
    if (item.type === 'program' && typeof window.renderProgramStudioCard === 'function') {
      return window.renderProgramStudioCard(item.data, `./program.php?id=${encodeURIComponent(item.data.id)}`, 'ub-search-program-card');
    }
    return renderDepartment(item.data);
  }

  function updateUrl(query) {
    const url = new URL(window.location.href);
    if (query) url.searchParams.set('q', query);
    else url.searchParams.delete('q');
    if (activeType === 'all') url.searchParams.delete('type');
    else url.searchParams.set('type', activeType);
    history.replaceState({}, '', url);
  }

  function render() {
    const query = normalize(input.value);
    visibleCount = pageSize;
    updateUrl(input.value.trim());
    if (query.length < 2) {
      results.innerHTML = '';
      count.textContent = 'Enter at least two characters to search.';
      empty.textContent = 'Start with a program, university, subject, or city.';
      empty.classList.remove('hidden');
      moreButton?.classList.add('hidden');
      return;
    }

    const filtered = getResults(query);
    count.textContent = `${filtered.length} ${filtered.length === 1 ? 'match' : 'matches'}`;
    empty.classList.toggle('hidden', filtered.length > 0);
    if (!filtered.length) {
      empty.textContent = 'No matches yet. Try a different subject, university, or city.';
      results.innerHTML = '';
      moreButton?.classList.add('hidden');
      return;
    }

    results.innerHTML = filtered.slice(0, visibleCount).map(renderResult).join('');
    moreButton?.classList.toggle('hidden', filtered.length <= visibleCount);
  }

  input.addEventListener('input', render);
  form?.addEventListener('submit', (event) => {
    event.preventDefault();
    render();
    document.getElementById('ubSearchResultsTitle').scrollIntoView({ behavior: 'smooth', block: 'start' });
  });

  filterButtons.forEach((button) => button.addEventListener('click', () => {
    activeType = button.dataset.searchType;
    filterButtons.forEach((item) => {
      const active = item === button;
      item.classList.toggle('is-active', active);
      item.setAttribute('aria-selected', String(active));
    });
    render();
  }));

  document.querySelectorAll('[data-search-suggestion]').forEach((button) => button.addEventListener('click', () => {
    input.value = button.dataset.searchSuggestion;
    render();
    input.focus();
  }));

  moreButton?.addEventListener('click', () => {
    visibleCount += pageSize;
    const filtered = getResults(normalize(input.value));
    results.innerHTML = filtered.slice(0, visibleCount).map(renderResult).join('');
    moreButton.classList.toggle('hidden', filtered.length <= visibleCount);
  });

  filterButtons.forEach((button) => {
    const active = button.dataset.searchType === activeType;
    button.classList.toggle('is-active', active);
    button.setAttribute('aria-selected', String(active));
  });
  render();
})();
