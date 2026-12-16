(function () {
  const allColleges = Array.isArray(window.UB_ALL_COLLEGES) ? window.UB_ALL_COLLEGES : [];
  const grid = document.getElementById('ubLocationCityGrid');
  const search = document.getElementById('ubLocationsSearch');
  const searchForm = document.getElementById('ubLocationsSearchForm');
  const count = document.getElementById('ubLocationCount');
  const empty = document.getElementById('ubLocationEmpty');
  const regionButtons = Array.from(document.querySelectorAll('[data-location-region]'));
  if (!grid || !search || !count || !empty) return;

  const locations = [
    { city: 'Delhi NCR', query: 'Delhi', state: 'Delhi NCR', region: 'north', image: './images/loc/delhi.webp', note: 'A capital of opportunity', featured: 'IIT Delhi · FMS · SRCC' },
    { city: 'Bangalore', query: 'Bangalore', state: 'Karnataka', region: 'south', image: './images/loc/banglore.webp', note: 'Where ideas find momentum', featured: 'IIM Bangalore · IISc · Christ' },
    { city: 'Mumbai', query: 'Mumbai', state: 'Maharashtra', region: 'west', image: './images/loc/mumbai.webp', note: 'Learn at the heart of business', featured: 'IIT Bombay · NMIMS · SPJIMR' },
    { city: 'Pune', query: 'Pune', state: 'Maharashtra', region: 'west', image: './images/loc/pune.webp', note: 'A city built around student life', featured: 'Symbiosis · COEP · MIT-WPU' },
    { city: 'Dehradun', query: 'Dehradun', state: 'Uttarakhand', region: 'north', image: './images/loc/dehradoon.webp', note: 'A quieter campus rhythm', featured: 'UPES · Graphic Era · DIT' },
    { city: 'Hyderabad', query: 'Hyderabad', state: 'Telangana', region: 'south', image: './images/loc/hyderabad.webp', note: 'Tradition meets technology', featured: 'ISB · IIT Hyderabad · Osmania' },
    { city: 'Chennai', query: 'Chennai', state: 'Tamil Nadu', region: 'south', image: './images/loc/chennai.webp', note: 'A deep-rooted learning culture', featured: 'IIT Madras · Anna University · SRM' },
    { city: 'Kolkata', query: 'Kolkata', state: 'West Bengal', region: 'east', image: './images/loc/kolcutta.webp', note: 'A historic city of ideas', featured: 'IIM Calcutta · Jadavpur · St. Xavier’s' },
    { city: 'Chandigarh', query: 'Chandigarh', state: 'Chandigarh', region: 'north', image: './images/loc/chandigarh.webp', note: 'A campus city with room to grow', featured: 'Panjab University · PGIMER · CU' },
    { city: 'Jaipur', query: 'Jaipur', state: 'Rajasthan', region: 'north', image: './images/loc/jaipur.webp', note: 'A new chapter in the Pink City', featured: 'MNIT · Manipal University Jaipur' },
    { city: 'Ahmedabad', query: 'Ahmedabad', state: 'Gujarat', region: 'west', image: './images/loc/ahemdabad.webp', note: 'Design, enterprise, and ambition', featured: 'IIM Ahmedabad · NID · CEPT' },
    { city: 'Lucknow', query: 'Lucknow', state: 'Uttar Pradesh', region: 'north', image: './images/loc/luckhnow.webp', note: 'A growing hub for higher education', featured: 'IIM Lucknow · KGMU · BBAU' }
  ];

  let activeRegion = 'all';
  const safe = (value) => String(value ?? '').replace(/[&<>"']/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);
  const normalize = (value) => String(value ?? '').toLowerCase().trim();

  function getCollegeCount(location) {
    const query = normalize(location.query);
    return allColleges.filter((college) => normalize(`${college.city || ''} ${college.state || ''} ${college.location || ''}`).includes(query)).length;
  }

  function render() {
    const query = normalize(search.value);
    const filtered = locations.filter((location) => {
      const matchesRegion = activeRegion === 'all' || location.region === activeRegion;
      const matchesQuery = !query || normalize(`${location.city} ${location.state} ${location.note} ${location.featured}`).includes(query);
      return matchesRegion && matchesQuery;
    });

    count.textContent = `${filtered.length} ${filtered.length === 1 ? 'location' : 'locations'} to explore`;
    empty.classList.toggle('hidden', filtered.length > 0);
    grid.innerHTML = filtered.map((location) => {
      const collegeCount = getCollegeCount(location);
      return `<a class="ub-location-city-card" href="./universities.php?city=${encodeURIComponent(location.query)}" style="--ub-location-image:url('${safe(location.image)}')">
        <span class="ub-location-card-image" aria-hidden="true"></span>
        <span class="ub-location-card-shade" aria-hidden="true"></span>
        <span class="ub-location-card-content">
          <span class="ub-location-card-region">${safe(location.state)} · ${safe(location.region)} India</span>
          <strong>${safe(location.city)}</strong>
          <span class="ub-location-card-note">${safe(location.note)}</span>
          <span class="ub-location-card-schools">${collegeCount ? `${collegeCount} listed institutions` : 'Explore institutions'} <span aria-hidden="true">&#8599;</span></span>
        </span>
      </a>`;
    }).join('');
  }

  search.addEventListener('input', render);
  searchForm?.addEventListener('submit', (event) => {
    event.preventDefault();
    render();
    document.getElementById('ubLocationGridTitle').scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
  regionButtons.forEach((button) => button.addEventListener('click', () => {
    activeRegion = button.dataset.locationRegion;
    regionButtons.forEach((item) => {
      const active = item === button;
      item.classList.toggle('is-active', active);
      item.setAttribute('aria-pressed', String(active));
    });
    render();
  }));

  render();
})();
