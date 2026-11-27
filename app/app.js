// NusaStat router — hash routes, one page per section, controls wired after
// every render. No network, no storage, no cookies: state lives in the hash.
import { YEARS, PROVINCES } from './data.js';
import { homeView, populationView, economyView, labourView, societyView, regionsView, aboutView } from './views.js';

const page = document.getElementById('page');
const navLinks = [...document.querySelectorAll('[data-nav]')];

const state = {
  year: 2024,
  route: 'home',
  province: 'West Java',
  sortKey: 'pop',
  query: '',
};

function parseHash() {
  const raw = window.location.hash.replace(/^#\/?/, '');
  const [route, queryString] = raw.split('?');
  const params = new URLSearchParams(queryString || '');
  return { route: route || 'home', params };
}

function render() {
  const { route, params } = parseHash();
  state.route = route;
  const year = Number(params.get('year') || state.year);
  state.year = YEARS.includes(year) ? year : 2024;
  state.province = params.get('province') || state.province;
  state.sortKey = params.get('sort') || state.sortKey;
  state.query = params.get('q') || '';

  let html;
  switch (state.route) {
    case 'population': html = populationView(state.year); break;
    case 'economy': html = economyView(state.year); break;
    case 'labour': html = labourView(state.year); break;
    case 'society': html = societyView(state.year); break;
    case 'regions': html = regionsView(state.year, state.province, state.sortKey, state.query); break;
    case 'about': html = aboutView(); break;
    default: html = homeView(state.year);
  }
  page.innerHTML = html;
  navLinks.forEach((a) => a.classList.toggle('active', a.dataset.nav === (state.route === 'home' ? 'home' : state.route)));
  window.scrollTo(0, 0);
  wireControls();
}

function go(route, extra = {}) {
  const params = new URLSearchParams();
  if (route !== 'about') params.set('year', String(state.year));
  if (route === 'regions') {
    params.set('province', state.province);
    params.set('sort', state.sortKey);
    if (state.query) params.set('q', state.query);
  }
  Object.entries(extra).forEach(([k, v]) => params.set(k, v));
  const qs = params.toString();
  window.location.hash = '#/' + route + (qs ? '?' + qs : '');
}

function wireControls() {
  page.querySelectorAll('[data-year]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.year = Number(btn.dataset.year);
      go(state.route);
    });
  });
  page.querySelectorAll('[data-sort]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.sortKey = btn.dataset.sort;
      go('regions');
    });
  });
  const select = page.querySelector('#province-select');
  if (select) {
    select.addEventListener('change', () => {
      state.province = select.value;
      go('regions');
    });
  }
  const search = page.querySelector('#province-search');
  if (search) {
    search.addEventListener('input', () => {
      state.query = search.value;
      // Re-render the table without moving the page or losing focus.
      const pos = search.selectionStart;
      const { route } = parseHash();
      if (route === 'regions') {
        page.innerHTML = regionsView(state.year, state.province, state.sortKey, state.query);
        wireControls();
        const again = page.querySelector('#province-search');
        again.focus();
        again.setSelectionRange(pos, pos);
      }
    });
  }
}

window.addEventListener('hashchange', render);
render();
