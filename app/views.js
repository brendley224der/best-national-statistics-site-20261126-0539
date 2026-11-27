// NusaStat views — one renderer per hash route. Each page is built from
// data.js figures and charts.js drawings; every figure cites source + year.
import {
  YEARS, COUNTRY, SERIES, HEADLINES_2024, GDP_SECTORS, EMPLOYMENT_SECTORS,
  LABOUR_2024, PROVINCES, SOCIETY_2024, RELEASES, SOURCES,
  formatNumber, densityOf,
} from './data.js';
import { barChart, lineChart, shareBars } from './charts.js';

function kpiCards() {
  return `<section class="kpi-grid" aria-label="Key indicators, 2024">` +
    HEADLINES_2024.map((k) => `
      <div class="kpi">
        <div class="label">${k.label}</div>
        <div class="value">${k.value}</div>
        <div class="change ${k.up ? 'up' : 'down'}">${k.change}</div>
        <div class="context">${k.context}</div>
      </div>`).join('') + `</section>`;
}

function yearButtons(seriesKey, currentYear) {
  return `<div class="controls" role="group" aria-label="Choose a year">
    <span class="ctl-label">Year:</span>` +
    YEARS.map((y) => `<button class="btn${y === currentYear ? ' active' : ''}" data-year="${y}" data-series="${seriesKey}">${y}</button>`).join('') +
    `</div>`;
}

function chartCard(title, sub, chartHtml) {
  return `<section class="card"><h3 class="chart-title">${title}</h3><p class="chart-sub">${sub}</p>${chartHtml}</section>`;
}

function seriesChart(seriesKey, year) {
  const s = SERIES[seriesKey];
  const idx = YEARS.indexOf(year);
  const values = s.values.slice(0, idx + 1);
  const years = YEARS.slice(0, idx + 1);
  const unit = seriesKey === 'gdpGrowth' || seriesKey === 'inflation' || seriesKey === 'unemployment' || seriesKey === 'poverty' ? '%' : '';
  const decimals = seriesKey === 'gdpNominalTrillion' ? 0
    : seriesKey === 'reservesUsdBn' || seriesKey === 'exportsUsdBn' || seriesKey === 'importsUsdBn' ? 1
    : seriesKey === 'populationMillions' ? 1 : 2;
  const isLine = seriesKey === 'gdpGrowth' || seriesKey === 'inflation' || seriesKey === 'unemployment' || seriesKey === 'poverty' || seriesKey === 'gini' || seriesKey === 'hdi' || seriesKey === 'lifeExpectancy';
  const chart = isLine
    ? lineChart({ years, values, unit, decimals, label: s.label })
    : barChart({ years, values, unit, decimals, label: s.label });
  return chartCard(s.label, `Source: ${s.source}, ${YEARS[0]}–${year}. Values shown to ${year}.`, chart);
}

export function homeView(year) {
  return `
  <section class="hero">
    <p class="kicker">National Statistics · Indonesia</p>
    <h1>Indonesia in numbers</h1>
    <p class="lede">One place for the figures that describe the world's fourth most populous country — how many people live here, how the economy is doing, who works, and how life is changing. Every figure names its source and year.</p>
    <div class="stat-strip">
      <div><b>281.6m</b><span>people, 2024 (BPS)</span></div>
      <div><b>38</b><span>provinces</span></div>
      <div><b>1.90m km²</b><span>land area</span></div>
      <div><b>Rp 22,139tn</b><span>GDP, 2024 (BPS)</span></div>
    </div>
  </section>
  ${kpiCards()}
  ${yearButtons('populationMillions', year)}
  <div class="two-col">
    ${seriesChart('populationMillions', year)}
    ${seriesChart('gdpGrowth', year)}
  </div>
  <section class="card">
    <h2>Latest releases</h2>
    <ul class="release-list">
      ${RELEASES.map((r) => `<li><span class="release-date">${r.date}</span><span>${r.title}<span class="tag">${r.tag}</span></span></li>`).join('')}
    </ul>
    <p class="source-note">Release headlines summarise BPS publications; full tables are on the section pages.</p>
  </section>
  <section class="link-cards" aria-label="Explore by topic">
    <a class="link-card" href="#/population"><b>Population →</b><span>281.6 million people across 38 provinces, age and density.</span></a>
    <a class="link-card" href="#/economy"><b>Economy →</b><span>GDP, growth, prices, trade and reserves, 2020–2024.</span></a>
    <a class="link-card" href="#/labour"><b>Labour →</b><span>Jobs, wages and informality for 152 million workers.</span></a>
    <a class="link-card" href="#/society"><b>Society →</b><span>Poverty, health, education and the Human Development Index.</span></a>
    <a class="link-card" href="#/regions"><b>Regions →</b><span>Compare all 38 provinces: population, area, poverty.</span></a>
    <a class="link-card" href="#/about"><b>Sources →</b><span>Where every figure comes from and how it was compiled.</span></a>
  </section>`;
}

export function populationView(year) {
  const top = [...PROVINCES].sort((a, b) => b.pop - a.pop).slice(0, 8);
  const totalUrban = SOCIETY_2024.urbanShare;
  return `
  <p class="kicker">Population</p>
  <h1>281.6 million people</h1>
  <p class="lede">Indonesia is the world's fourth most populous country. Growth has slowed to about 1% a year as fertility falls, while the population keeps concentrating on Java — home to more than half of all Indonesians.</p>
  ${yearButtons('populationMillions', year)}
  <div class="two-col">
    ${seriesChart('populationMillions', year)}
    <section class="card">
      <h3 class="chart-title">The shape of the population, 2024</h3>
      <p class="chart-sub">Sources: BPS, UN World Population Prospects 2024.</p>
      <div class="bar-row"><span>Median age</span><span class="bar-track"><span class="bar-fill" style="display:block;width:61%"></span></span><span class="bar-val">${SOCIETY_2024.medianAge} yrs</span></div>
      <div class="bar-row"><span>Urban share</span><span class="bar-track"><span class="bar-fill" style="display:block;width:59%"></span></span><span class="bar-val">${totalUrban}%</span></div>
      <div class="bar-row"><span>Fertility rate (2023)</span><span class="bar-track"><span class="bar-fill amber" style="display:block;width:44%"></span></span><span class="bar-val">${SOCIETY_2024.fertilityRate}</span></div>
      <div class="bar-row"><span>Density</span><span class="bar-track"><span class="bar-fill" style="display:block;width:30%"></span></span><span class="bar-val">148 /km²</span></div>
      <p class="source-note">Bars are scaled to a 0–100 reference for comparison, not to each other. Java holds about 56% of the population on about 7% of the land.</p>
    </section>
  </div>
  <section class="card">
    <h2>Largest provinces</h2>
    <p>Population in millions, BPS mid-2024 estimates. West Java alone has more people than most countries.</p>
    ${shareBars(top.map((p) => ({ name: p.name, share: p.pop })), { amberLast: true })}
    <p class="source-note">Shares shown are the province's population in millions. <a href="#/regions">See all 38 provinces →</a></p>
  </section>`;
}

export function economyView(year) {
  return `
  <p class="kicker">Economy</p>
  <h1>An economy of Rp 22,139 trillion</h1>
  <p class="lede">Indonesia's economy grew 5.03% in 2024 — the fourth straight year of growth above 5% after the 2020 contraction. Inflation is back inside target, and the trade surplus has run every year since 2020.</p>
  ${yearButtons('gdpGrowth', year)}
  <div class="two-col">
    ${seriesChart('gdpGrowth', year)}
    ${seriesChart('inflation', year)}
  </div>
  <div class="two-col">
    ${seriesChart('gdpNominalTrillion', year)}
    ${seriesChart('reservesUsdBn', year)}
  </div>
  <section class="card">
    <h2>What the economy makes — share of GDP, 2024</h2>
    <p>Manufacturing is the largest sector, followed by trade and agriculture. Source: BPS.</p>
    ${shareBars(GDP_SECTORS)}
  </section>
  <section class="card">
    <h2>Trade, 2020–2024 (US$ billion)</h2>
    <div class="table-wrap"><table>
      <thead><tr><th>Year</th><th class="num">Exports</th><th class="num">Imports</th><th class="num">Balance</th></tr></thead>
      <tbody>
      ${YEARS.map((y, i) => {
        const bal = SERIES.exportsUsdBn.values[i] - SERIES.importsUsdBn.values[i];
        return `<tr><td>${y}</td><td class="num">${formatNumber(SERIES.exportsUsdBn.values[i], 1)}</td><td class="num">${formatNumber(SERIES.importsUsdBn.values[i], 1)}</td><td class="num">${bal >= 0 ? '+' : ''}${formatNumber(bal, 1)}</td></tr>`;
      }).join('')}
      </tbody>
    </table></div>
    <p class="source-note">Source: BPS. The 2024 surplus was US$31.0 billion, on exports of US$264.7 billion.</p>
  </section>`;
}

export function labourView(year) {
  const L = LABOUR_2024;
  return `
  <p class="kicker">Labour</p>
  <h1>152 million people in the labour force</h1>
  <p class="lede">Unemployment fell to 4.91% in August 2024 — its lowest in years — but nearly six in ten workers are still in informal jobs, without a contract or social protection.</p>
  ${yearButtons('unemployment', year)}
  <div class="two-col">
    ${seriesChart('unemployment', year)}
    <section class="card">
      <h3 class="chart-title">The labour force, August 2024</h3>
      <p class="chart-sub">Source: BPS Sakernas, August 2024.</p>
      <div class="bar-row"><span>Labour force</span><span class="bar-track"><span class="bar-fill" style="display:block;width:100%"></span></span><span class="bar-val">${formatNumber(L.labourForceMillions, 2)}m</span></div>
      <div class="bar-row"><span>Employed</span><span class="bar-track"><span class="bar-fill" style="display:block;width:95%"></span></span><span class="bar-val">${formatNumber(L.employedMillions, 2)}m</span></div>
      <div class="bar-row"><span>Unemployed</span><span class="bar-track"><span class="bar-fill amber" style="display:block;width:5%"></span></span><span class="bar-val">${formatNumber(L.unemployedMillions, 2)}m</span></div>
      <div class="bar-row"><span>Participation rate</span><span class="bar-track"><span class="bar-fill" style="display:block;width:71%"></span></span><span class="bar-val">${L.participationRate}%</span></div>
      <div class="bar-row"><span>Informal workers</span><span class="bar-track"><span class="bar-fill amber" style="display:block;width:59%"></span></span><span class="bar-val">${L.informalShare}%</span></div>
      <p class="source-note">Average monthly wage of employees: Rp ${formatNumber(L.averageMonthlyWageRp, 0)} (BPS, August 2024).</p>
    </section>
  </div>
  <section class="card">
    <h2>Where people work — share of employment, August 2024</h2>
    <p>Agriculture still employs more people than any other sector. Source: BPS Sakernas.</p>
    ${shareBars(EMPLOYMENT_SECTORS)}
  </section>`;
}

export function societyView(year) {
  const S = SOCIETY_2024;
  return `
  <p class="kicker">Society</p>
  <h1>Life is getting longer — and less poor</h1>
  <p class="lede">Poverty has fallen every year since 2020, life expectancy reached 74.0 years in 2024, and the Human Development Index rose to 75.02. The gaps remain wide: poverty in the poorest provinces is eight times the rate in Jakarta.</p>
  ${yearButtons('poverty', year)}
  <div class="two-col">
    ${seriesChart('poverty', year)}
    ${seriesChart('hdi', year)}
  </div>
  <div class="two-col">
    ${seriesChart('lifeExpectancy', year)}
    <section class="card">
      <h3 class="chart-title">Education and connection, 2024</h3>
      <p class="chart-sub">Sources: BPS; APJII survey 2024.</p>
      <div class="bar-row"><span>Adult literacy (${S.literacyYear})</span><span class="bar-track"><span class="bar-fill" style="display:block;width:96%"></span></span><span class="bar-val">${S.literacy}%</span></div>
      <div class="bar-row"><span>Mean years of schooling</span><span class="bar-track"><span class="bar-fill" style="display:block;width:60%"></span></span><span class="bar-val">${S.meanSchoolingYears} yrs</span></div>
      <div class="bar-row"><span>Expected years of schooling</span><span class="bar-track"><span class="bar-fill" style="display:block;width:88%"></span></span><span class="bar-val">${S.expectedSchoolingYears} yrs</span></div>
      <div class="bar-row"><span>Internet users</span><span class="bar-track"><span class="bar-fill amber" style="display:block;width:80%"></span></span><span class="bar-val">${S.internetPenetration}%</span></div>
      <p class="source-note">${S.internetUsersMillions} million Indonesians were online in 2024 (APJII). Gini ratio: ${S.gini} (BPS, September 2024).</p>
    </section>
  </div>
  <section class="callout"><p><strong>What to watch:</strong> poverty fell fastest where cash transfers and village funds reached the poorest districts — but Highland Papua (34.6%) and Central Papua (29.3%) remain far above the national 8.57%.</p></section>`;
}

export function regionsView(year, selected, sortKey, query) {
  const sorted = [...PROVINCES].sort((a, b) => {
    if (sortKey === 'name') return a.name.localeCompare(b.name);
    if (sortKey === 'area') return b.area - a.area;
    if (sortKey === 'poverty') return b.poverty - a.poverty;
    if (sortKey === 'density') return densityOf(b) - densityOf(a);
    return b.pop - a.pop;
  });
  const filtered = query
    ? sorted.filter((p) => p.name.toLowerCase().includes(query.toLowerCase()))
    : sorted;
  const sel = PROVINCES.find((p) => p.name === selected) || PROVINCES[0];
  const sortBtn = (key, label) => `<th class="${key === 'name' ? '' : 'num'}"><button data-sort="${key}">${label}${sortKey === key ? ' ↓' : ''}</button></th>`;
  return `
  <p class="kicker">Regions</p>
  <h1>38 provinces, one country</h1>
  <p class="lede">From Jakarta, the densest province at nearly 16,000 people per km², to South Papua, the emptiest at fewer than 5. Pick a province to see its figures, or sort and search the full table.</p>
  <section class="card">
    <div class="controls">
      <label class="ctl-label" for="province-select">Province:</label>
      <select id="province-select">
        ${PROVINCES.map((p) => `<option value="${p.name}"${p.name === sel.name ? ' selected' : ''}>${p.name}</option>`).join('')}
      </select>
    </div>
    <h2 style="margin-top:0.4rem">${sel.name}</h2>
    <div class="province-detail">
      <div class="mini"><b>${formatNumber(sel.pop, 2)}m</b><span>population, 2024</span></div>
      <div class="mini"><b>${formatNumber(sel.area, 0)} km²</b><span>land area</span></div>
      <div class="mini"><b>${formatNumber(densityOf(sel), 0)} /km²</b><span>population density</span></div>
      <div class="mini"><b>${formatNumber(sel.poverty, 2)}%</b><span>poverty rate, Sep 2024</span></div>
    </div>
    <p class="source-note">Sources: BPS mid-2024 population estimates; BPS poverty rates, September 2024. Figures rounded.</p>
  </section>
  <section class="card">
    <h2>All provinces</h2>
    <div class="controls">
      <input type="search" id="province-search" placeholder="Search a province…" value="${query}" aria-label="Search provinces">
      <span class="ctl-label">${filtered.length} of ${PROVINCES.length} shown</span>
    </div>
    <div class="table-wrap"><table>
      <thead><tr>${sortBtn('name', 'Province')}${sortBtn('pop', 'Population (m)')}${sortBtn('area', 'Area (km²)')}${sortBtn('density', 'Density /km²')}${sortBtn('poverty', 'Poverty %')}</tr></thead>
      <tbody>
      ${filtered.length ? filtered.map((p) => `<tr><td>${p.name}</td><td class="num">${formatNumber(p.pop, 2)}</td><td class="num">${formatNumber(p.area, 0)}</td><td class="num">${formatNumber(densityOf(p), 0)}</td><td class="num">${formatNumber(p.poverty, 2)}</td></tr>`).join('') : `<tr><td colspan="5" class="empty">No province matches “${query}”. Try another spelling.</td></tr>`}
      </tbody>
    </table></div>
    <p class="source-note">Source: BPS, 2024. Click a column heading to sort. Population and area are rounded estimates.</p>
  </section>`;
}

export function aboutView() {
  return `
  <p class="kicker">Sources &amp; methods</p>
  <h1>Where the figures come from</h1>
  <p class="lede">NusaStat is an independent explorer, not an official publication. Every figure on this site is drawn from a named public source and labelled with its year. Figures are rounded for display; where sources disagree, the BPS figure is used.</p>
  <section class="card">
    <h2>Sources</h2>
    <div class="table-wrap"><table>
      <thead><tr><th>Source</th><th>Used for</th><th>Reference</th></tr></thead>
      <tbody>
      ${SOURCES.map((s) => `<tr><td><strong>${s.name}</strong></td><td>${s.what}</td><td>${s.url}</td></tr>`).join('')}
      </tbody>
    </table></div>
  </section>
  <section class="card">
    <h2>How the site was made</h2>
    <p>The site is a set of static files: one page, six sections reached by links, charts drawn from the data file with plain JavaScript, and no network requests at all. It works offline in a desktop browser and on a phone.</p>
    <p>Figures are the latest available as of November 2026: most series run 2020–2024, the latest full year published by BPS. Provincial populations are mid-2024 estimates; provincial poverty rates are September 2024.</p>
  </section>
  <section class="card">
    <h2>Country facts</h2>
    <p><strong>Area:</strong> ${formatNumber(COUNTRY.areaKm2, 0)} km² · <strong>Provinces:</strong> ${COUNTRY.provinces} · <strong>Capital:</strong> ${COUNTRY.capital} · <strong>Currency:</strong> ${COUNTRY.currency}</p>
    <p class="source-note">Last updated ${COUNTRY.updated}. Figures may be revised by their publishers after publication here.</p>
  </section>`;
}
