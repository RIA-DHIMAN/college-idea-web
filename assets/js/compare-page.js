(function () {
  const allColleges = Array.isArray(window.UB_ALL_COLLEGES) ? window.UB_ALL_COLLEGES : [];
  const allPrograms = Array.isArray(window.UB_ALL_PROGRAMS) ? window.UB_ALL_PROGRAMS : [];
  const selects = ['A', 'B', 'C'].map((suffix) => document.getElementById(`ubCompareSelect${suffix}`));
  const [selectA, selectB, selectC] = selects;
  const cards = document.getElementById('ubCompareCards');
  const matrix = document.getElementById('ubCompareMatrix');
  const rotateButton = document.getElementById('ubCompareSwap');
  const modeButtons = document.querySelectorAll('[data-compare-mode]');

  if (selects.some((select) => !select) || !cards || !matrix) return;

  const query = new URLSearchParams(window.location.search);
  let mode = query.get('type') === 'program' ? 'program' : 'college';

  const escapeHtml = (value) => String(value ?? 'Not listed').replace(/[&<>"']/g, (char) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  })[char]);

  const getItems = () => mode === 'college' ? allColleges : allPrograms;
  const getId = (item) => mode === 'college' ? String(item.id) : item.id;
  const getName = (item) => mode === 'college' ? item.name : item.title;
  const findItem = (id) => getItems().find((item) => getId(item) === String(id));
  const numeric = (value) => {
    if (typeof value === 'number') return Number.isFinite(value) ? value : null;
    const parsed = Number.parseFloat(String(value ?? '').replace(/,/g, '').match(/-?\d+(?:\.\d+)?/)?.[0]);
    return Number.isFinite(parsed) ? parsed : null;
  };
  const metricRow = (label, values, scores = null, direction = 'high') => ({ label, values, scores, direction });

  function fillSelects(preferredIds = []) {
    const items = getItems();
    const options = items.map((item) => `<option value="${escapeHtml(getId(item))}">${escapeHtml(getName(item))}</option>`).join('');
    selects.forEach((select) => {
      select.innerHTML = options;
      select.disabled = items.length < 3;
    });

    if (items.length < 3) {
      cards.innerHTML = '<p class="ub-compare-empty">At least three options are needed to compare.</p>';
      matrix.innerHTML = '';
      return;
    }

    const used = new Set();
    selects.forEach((select, index) => {
      const preferred = preferredIds[index];
      const preferredExists = items.some((item) => getId(item) === String(preferred));
      const item = preferredExists && !used.has(String(preferred))
        ? items.find((candidate) => getId(candidate) === String(preferred))
        : items.find((candidate) => !used.has(getId(candidate)));
      select.value = getId(item);
      used.add(getId(item));
    });
    renderComparison();
  }

  function getRows(items) {
    const [a, b, c] = items;
    if (mode === 'college') {
      return [
        metricRow('Location', [a.location, b.location, c.location]),
        metricRow('Institution type', [a.institutionType, b.institutionType, c.institutionType]),
        metricRow('Category', [a.category, b.category, c.category]),
        metricRow('Accreditation', [a.accreditation, b.accreditation, c.accreditation]),
        metricRow('Established', [a.established, b.established, c.established]),
        metricRow('Programs listed', [`${(a.coursesOffered || []).length} programs`, `${(b.coursesOffered || []).length} programs`, `${(c.coursesOffered || []).length} programs`]),
        metricRow('Placement rate', [a.placementRate != null ? `${a.placementRate}%` : null, b.placementRate != null ? `${b.placementRate}%` : null, c.placementRate != null ? `${c.placementRate}%` : null], [numeric(a.placementRate), numeric(b.placementRate), numeric(c.placementRate)]),
        metricRow('Average CTC', [a.avgCtcLpa != null ? `₹ ${a.avgCtcLpa} LPA` : null, b.avgCtcLpa != null ? `₹ ${b.avgCtcLpa} LPA` : null, c.avgCtcLpa != null ? `₹ ${c.avgCtcLpa} LPA` : null], [numeric(a.avgCtcLpa), numeric(b.avgCtcLpa), numeric(c.avgCtcLpa)]),
        metricRow('Highest CTC', [a.highestCtcLpa != null ? `₹ ${a.highestCtcLpa} LPA` : null, b.highestCtcLpa != null ? `₹ ${b.highestCtcLpa} LPA` : null, c.highestCtcLpa != null ? `₹ ${c.highestCtcLpa} LPA` : null], [numeric(a.highestCtcLpa), numeric(b.highestCtcLpa), numeric(c.highestCtcLpa)]),
        metricRow('Average annual fee', [a.averageAnnualFee, b.averageAnnualFee, c.averageAnnualFee], [numeric(a.averageAnnualFee), numeric(b.averageAnnualFee), numeric(c.averageAnnualFee)], 'low'),
        metricRow('Flagship program fee', [a.fee, b.fee, c.fee], [numeric(a.feeLakhs), numeric(b.feeLakhs), numeric(c.feeLakhs)], 'low'),
        metricRow('Flagship program', [a.program, b.program, c.program])
      ];
    }

    return [
      metricRow('Program level', [a.levelLabel, b.levelLabel, c.levelLabel]),
      metricRow('Study mode', [a.mode, b.mode, c.mode]),
      metricRow('Duration', [a.duration, b.duration, c.duration]),
      metricRow('Accreditation', [a.accreditation, b.accreditation, c.accreditation]),
      metricRow('Starting fee', [a.fee, b.fee, c.fee], [numeric(a.feeLakhs), numeric(b.feeLakhs), numeric(c.feeLakhs)], 'low'),
      metricRow('Average salary', [a.avgSalary, b.avgSalary, c.avgSalary], [numeric(a.avgSalary), numeric(b.avgSalary), numeric(c.avgSalary)]),
      metricRow('Salary growth', [a.salaryGrowth, b.salaryGrowth, c.salaryGrowth], [numeric(a.salaryGrowth), numeric(b.salaryGrowth), numeric(c.salaryGrowth)]),
      metricRow('Weekly study hours', [a.weeklyHours, b.weeklyHours, c.weeklyHours]),
      metricRow('Universities offering', [a.collegesCount, b.collegesCount, c.collegesCount])
    ];
  }

  function renderCard(item, index) {
    const name = getName(item);
    const isCollege = mode === 'college';
    const image = item.image || (isCollege ? './images/loc/delhi.webp' : './images/courses/mba.jpg');
    const subline = isCollege
      ? `${item.category || item.stream || 'Institution'} · ${item.location || 'Location not listed'}`
      : `${item.levelLabel || 'Program'} · ${item.mode || 'Study mode not listed'} · ${item.duration || 'Duration not listed'}`;
    const crest = isCollege ? item.initials : item.accreditation;
    const label = `Option ${index + 1}`;
    return `<article class="ub-cmp-party-card ${index === 0 ? 'is-current' : 'is-peer'}">
      <div class="ub-cmp-party-media">
        <img src="${escapeHtml(image)}" alt="${escapeHtml(name)}" loading="lazy" />
        <div class="ub-cmp-media-scrim" aria-hidden="true"></div>
        <div class="ub-cmp-media-top"><span class="ub-cmp-badge ${index === 0 ? 'is-current' : ''}">${label}</span></div>
        <span class="ub-cmp-media-crest">${escapeHtml(crest || 'Option')}</span>
      </div>
      <div class="ub-cmp-party-body"><div class="ub-cmp-party-name">${escapeHtml(name)}</div><div class="ub-cmp-party-sub">${escapeHtml(subline)}</div></div>
    </article>`;
  }

  function renderComparison() {
    const items = selects.map((select) => findItem(select.value));
    if (items.some((item) => !item)) return;

    cards.innerHTML = items.map((item, index) => renderCard(item, index)).join('');
    const rows = getRows(items);
    matrix.innerHTML = `<div class="ub-cmp-row ub-compare-matrix-head"><div class="ub-cmp-metric">Details</div>${items.map((item) => `<div class="ub-cmp-cell">${escapeHtml(getName(item))}</div>`).join('')}</div>` + rows.map((row) => {
      const comparable = row.scores?.map((score, index) => ({ score, index })).filter((entry) => entry.score !== null && Number.isFinite(entry.score)) || [];
      const bestScore = comparable.length
        ? (row.direction === 'low' ? Math.min(...comparable.map((entry) => entry.score)) : Math.max(...comparable.map((entry) => entry.score)))
        : null;
      const badges = row.scores && bestScore !== null
        ? row.scores.map((score) => score === bestScore ? (row.direction === 'low' ? 'Lowest' : 'Highest') : '')
        : [];
      return `<div class="ub-cmp-row"><div class="ub-cmp-metric">${escapeHtml(row.label)}</div>
        ${row.values.map((value, index) => `<div class="ub-cmp-cell${badges[index] ? ' is-winner' : ''}"><span class="ub-cmp-cell-val">${escapeHtml(value)}</span>${badges[index] ? `<span class="ub-cmp-lead-pill">${badges[index]}</span>` : ''}</div>`).join('')}
      </div>`;
    }).join('');
  }

  function keepSelectionsUnique(changedSelect) {
    if (new Set(selects.map((select) => select.value)).size === selects.length) return;
    const usedByOthers = new Set(selects.filter((select) => select !== changedSelect).map((select) => select.value));
    const replacement = Array.from(changedSelect.options).find((option) => !usedByOthers.has(option.value));
    if (replacement) changedSelect.value = replacement.value;
  }

  modeButtons.forEach((button) => button.addEventListener('click', () => {
    mode = button.dataset.compareMode;
    modeButtons.forEach((item) => {
      const active = item === button;
      item.classList.toggle('is-active', active);
      item.setAttribute('aria-selected', String(active));
    });
    document.getElementById('ubCompareWorkspace').setAttribute('aria-labelledby', button.id);
    fillSelects();
    const url = new URL(window.location.href);
    url.searchParams.set('type', mode);
    ['a', 'b', 'c'].forEach((key) => url.searchParams.delete(key));
    history.replaceState({}, '', url);
  }));

  selects.forEach((select) => select.addEventListener('change', () => {
    keepSelectionsUnique(select);
    renderComparison();
  }));

  if (rotateButton) rotateButton.addEventListener('click', () => {
    const values = selects.map((select) => select.value);
    selects[0].value = values[2];
    selects[1].value = values[0];
    selects[2].value = values[1];
    renderComparison();
  });

  modeButtons.forEach((button) => {
    const active = button.dataset.compareMode === mode;
    button.classList.toggle('is-active', active);
    button.setAttribute('aria-selected', String(active));
  });
  document.getElementById('ubCompareWorkspace').setAttribute('aria-labelledby', mode === 'program' ? 'ubCompareProgramTab' : 'ubCompareCollegeTab');
  fillSelects([query.get('a'), query.get('b'), query.get('c')]);
})();
