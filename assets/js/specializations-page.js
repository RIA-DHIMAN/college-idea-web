(function () {
  const programs = Array.isArray(window.UB_ALL_PROGRAMS) ? window.UB_ALL_PROGRAMS : [];
  const $ = (id) => document.getElementById(id);
  const grid = $('ubSpecializationGrid');
  const heroSearch = $('ubSpecializationSearch');
  const sidebarSearch = $('ubSpecializationSidebarSearch');
  const searchForm = $('ubSpecializationSearchForm');
  const count = $('ubSpecializationCount');
  const summary = $('ubSpecializationResultsSummary');
  const empty = $('ubSpecializationEmpty');
  const filters = $('ubSpecializationFilters');
  const levels = $('ubSpecializationLevels');
  const sort = $('ubSpecializationSort');
  const chips = $('ubSpecializationActiveChips');
  const filterBadge = $('ubSpecializationFilterCount');
  const sidebar = $('ubSpecializationFiltersSidebar');
  if (!grid || !heroSearch || !count || !empty || !filters) return;

  const safe = (value) => String(value ?? '').replace(/[&<>"']/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);
  const normalize = (value) => String(value ?? '').toLowerCase().trim();
  const specializations = [];
  const seen = new Set();

  programs.forEach((program) => {
    (program.specializations || []).forEach((specialization) => {
      const key = `${normalize(program.streamTarget)}|${normalize(specialization.name)}`;
      if (seen.has(key)) return;
      seen.add(key);
      specializations.push({
        ...specialization,
        discipline: program.streamTarget || 'Other',
        programTitle: program.title,
        programId: program.id,
        level: program.levelLabel || 'Other',
        mode: program.mode || 'Online',
        image: specialization.image || program.image || './images/courses/mba.jpg'
      });
    });
  });

  const disciplines = [...new Set(specializations.map((item) => item.discipline))].sort((a, b) => a.localeCompare(b));
  const selectedDisciplines = new Set();
  let activeLevel = 'all';
  filters.innerHTML = disciplines.map((discipline) => {
    const total = specializations.filter((item) => item.discipline === discipline).length;
    return `<label class="ub-filter-option"><span class="ub-filter-option-left"><input type="checkbox" value="${safe(discipline)}"><span>${safe(discipline)}</span></span><span class="ub-filter-option-count">${total}</span></label>`;
  }).join('');

  function getQuery() { return normalize(heroSearch.value); }
  function render() {
    const query = getQuery();
    let matching = specializations.filter((item) => {
      const disciplineMatch = selectedDisciplines.size === 0 || selectedDisciplines.has(item.discipline);
      const levelMatch = activeLevel === 'all' || normalize(item.level) === normalize(activeLevel);
      const text = normalize(`${item.name} ${item.focus} ${item.discipline} ${item.programTitle} ${item.mode} ${item.level}`);
      return disciplineMatch && levelMatch && (!query || text.includes(query));
    });
    if (sort?.value === 'name-asc') matching = matching.slice().sort((a, b) => a.name.localeCompare(b.name));

    const totalText = `${matching.length} ${matching.length === 1 ? 'specialization' : 'specializations'}`;
    count.textContent = `${totalText} to explore`;
    if (summary) summary.innerHTML = `Showing <strong>${matching.length}</strong> ${matching.length === 1 ? 'specialization' : 'specializations'}`;
    empty.classList.toggle('hidden', matching.length > 0);
    grid.innerHTML = matching.map((item) => `
      <article class="ub-specialization-card">
        <div class="ub-specialization-card-media"><img src="${safe(item.image)}" alt="${safe(item.name)}" loading="lazy"><span>${safe(item.discipline)}</span></div>
        <div class="ub-specialization-card-body">
          <div class="ub-specialization-card-meta">${safe(item.level)} · ${safe(item.mode)}</div>
          <h3>${safe(item.name)}</h3>
          <p>${safe(item.focus || `Explore ${item.name} through ${item.programTitle}.`)}</p>
          <a href="./program.php?id=${encodeURIComponent(item.programId)}">Explore ${safe(item.programTitle)} <span aria-hidden="true">&#8599;</span></a>
        </div>
      </article>`).join('');

    const activeCount = selectedDisciplines.size + (activeLevel !== 'all' ? 1 : 0) + (query ? 1 : 0);
    if (filterBadge) {
      filterBadge.textContent = String(activeCount);
      filterBadge.classList.toggle('hidden', activeCount === 0);
    }
    renderChips(query);
  }

  function renderChips(query) {
    if (!chips) return;
    const items = [];
    selectedDisciplines.forEach((discipline) => items.push({ label: discipline, type: 'discipline', value: discipline }));
    if (activeLevel !== 'all') items.push({ label: activeLevel, type: 'level' });
    if (query) items.push({ label: `Search: ${heroSearch.value.trim()}`, type: 'search' });
    chips.innerHTML = items.map((item) => `<button type="button" class="ub-active-chip" data-chip-type="${item.type}"${item.value ? ` data-chip-value="${safe(item.value)}"` : ''}>${safe(item.label)} <span aria-hidden="true">&times;</span></button>`).join('');
    chips.classList.toggle('hidden', items.length === 0);
  }

  function setSearch(value, source) {
    if (source !== heroSearch) heroSearch.value = value;
    if (sidebarSearch && source !== sidebarSearch) sidebarSearch.value = value;
    render();
  }
  heroSearch.addEventListener('input', () => setSearch(heroSearch.value, heroSearch));
  sidebarSearch?.addEventListener('input', () => setSearch(sidebarSearch.value, sidebarSearch));
  searchForm?.addEventListener('submit', (event) => {
    event.preventDefault();
    setSearch(heroSearch.value, heroSearch);
    $('ubSpecializationGridTitle')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
  filters.addEventListener('change', (event) => {
    const input = event.target.closest('input[type="checkbox"]');
    if (!input) return;
    input.checked ? selectedDisciplines.add(input.value) : selectedDisciplines.delete(input.value);
    render();
  });
  levels?.addEventListener('click', (event) => {
    const button = event.target.closest('[data-level]');
    if (!button) return;
    activeLevel = button.dataset.level;
    levels.querySelectorAll('[data-level]').forEach((item) => item.classList.toggle('is-active', item === button));
    render();
  });
  sort?.addEventListener('change', render);
  chips?.addEventListener('click', (event) => {
    const chip = event.target.closest('[data-chip-type]');
    if (!chip) return;
    if (chip.dataset.chipType === 'discipline') {
      selectedDisciplines.delete(chip.dataset.chipValue);
      const input = [...filters.querySelectorAll('input')].find((item) => item.value === chip.dataset.chipValue);
      if (input) input.checked = false;
    } else if (chip.dataset.chipType === 'level') {
      activeLevel = 'all';
      levels?.querySelectorAll('[data-level]').forEach((item) => item.classList.toggle('is-active', item.dataset.level === 'all'));
    } else {
      heroSearch.value = '';
      if (sidebarSearch) sidebarSearch.value = '';
    }
    render();
  });
  $('ubSpecializationReset')?.addEventListener('click', () => {
    selectedDisciplines.clear();
    filters.querySelectorAll('input').forEach((input) => { input.checked = false; });
    activeLevel = 'all';
    levels?.querySelectorAll('[data-level]').forEach((item) => item.classList.toggle('is-active', item.dataset.level === 'all'));
    heroSearch.value = '';
    if (sidebarSearch) sidebarSearch.value = '';
    if (sort) sort.value = 'featured';
    render();
  });

  const filterToggle = $('ubSpecializationFilterToggle');
  const closeFilters = $('ubSpecializationFilterClose');
  filterToggle?.addEventListener('click', () => {
    const isOpen = sidebar?.classList.toggle('is-open');
    filterToggle.setAttribute('aria-expanded', String(Boolean(isOpen)));
  });
  closeFilters?.addEventListener('click', () => {
    sidebar?.classList.remove('is-open');
    filterToggle?.setAttribute('aria-expanded', 'false');
  });

  const hero = $('ubSpecializationHero');
  const slides = [...(hero?.querySelectorAll('.ub-uni-hero-slide') || [])];
  const dots = [...(hero?.querySelectorAll('[data-slide]') || [])];
  const caption = $('ubSpecializationHeroCaption');
  let activeSlide = 0;
  let carouselTimer;
  function showSlide(index) {
    if (!slides.length) return;
    activeSlide = (index + slides.length) % slides.length;
    slides.forEach((slide, i) => slide.classList.toggle('is-active', i === activeSlide));
    dots.forEach((dot, i) => {
      dot.classList.toggle('is-active', i === activeSlide);
      dot.setAttribute('aria-selected', String(i === activeSlide));
    });
    if (caption) caption.textContent = slides[activeSlide].dataset.caption || '';
  }
  function startCarousel() {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || slides.length < 2) return;
    clearInterval(carouselTimer);
    carouselTimer = setInterval(() => showSlide(activeSlide + 1), 4800);
  }
  dots.forEach((dot) => dot.addEventListener('click', () => { showSlide(Number(dot.dataset.slide) || 0); startCarousel(); }));
  hero?.addEventListener('mouseenter', () => clearInterval(carouselTimer));
  hero?.addEventListener('mouseleave', startCarousel);
  showSlide(0);
  startCarousel();
  render();
})();
