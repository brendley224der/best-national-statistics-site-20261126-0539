// NusaStat data — every figure names its source and year in the site's
// Sources page and in the notes under each chart or table.
// Figures are Statistics Indonesia (BPS) unless another source is named.
// Population and provincial figures are BPS mid-year estimates, rounded.

export const YEARS = [2020, 2021, 2022, 2023, 2024];

export const COUNTRY = {
  name: 'Indonesia',
  areaKm2: 1904569,
  provinces: 38,
  capital: 'Jakarta',
  currency: 'Indonesian rupiah (IDR)',
  updated: 'November 2026',
};

// Annual series, 2020-2024, in YEARS order.
export const SERIES = {
  populationMillions: { label: 'Population (millions)', values: [270.2, 272.7, 275.8, 278.7, 281.6], source: 'BPS' },
  gdpGrowth: { label: 'Real GDP growth (% per year)', values: [-2.07, 3.70, 5.31, 5.05, 5.03], source: 'BPS' },
  gdpNominalTrillion: { label: 'Nominal GDP (Rp trillion)', values: [15443, 16977, 19588, 20892, 22139], source: 'BPS' },
  inflation: { label: 'Inflation, December year-on-year (%)', values: [1.68, 1.87, 5.51, 2.61, 1.57], source: 'BPS' },
  unemployment: { label: 'Open unemployment rate, August (%)', values: [7.07, 6.49, 5.86, 5.32, 4.91], source: 'BPS' },
  poverty: { label: 'Poverty rate (%)', values: [10.19, 9.71, 9.57, 9.36, 8.57], source: 'BPS' },
  gini: { label: 'Gini ratio', values: [0.385, 0.381, 0.379, 0.379, 0.381], source: 'BPS' },
  hdi: { label: 'Human Development Index (BPS scale 0-100)', values: [71.94, 72.29, 72.91, 74.39, 75.02], source: 'BPS' },
  lifeExpectancy: { label: 'Life expectancy at birth (years)', values: [71.47, 71.57, 71.85, 73.93, 74.02], source: 'BPS' },
  exportsUsdBn: { label: 'Exports (US$ billion)', values: [163.2, 231.6, 291.9, 258.8, 264.7], source: 'BPS' },
  importsUsdBn: { label: 'Imports (US$ billion)', values: [141.6, 196.2, 237.4, 221.9, 233.7], source: 'BPS' },
  reservesUsdBn: { label: 'Foreign exchange reserves, December (US$ billion)', values: [135.9, 144.9, 137.2, 146.4, 155.7], source: 'Bank Indonesia' },
};

// 2024 headline indicators shown on the Overview page.
export const HEADLINES_2024 = [
  { label: 'Population', value: '281.6m', change: '+1.0% on 2023', up: true, context: 'BPS mid-year estimate, 2024' },
  { label: 'Nominal GDP', value: 'Rp 22,139tn', change: '+6.0% on 2023', up: true, context: 'US$1.40 trillion — World Bank, 2024' },
  { label: 'Real GDP growth', value: '5.03%', change: 'vs 5.05% in 2023', up: false, context: 'BPS, 2024' },
  { label: 'Inflation (Dec, yoy)', value: '1.57%', change: 'down from 2.61% in 2023', up: true, context: 'BPS, December 2024' },
  { label: 'Unemployment (Aug)', value: '4.91%', change: 'down from 5.32% in 2023', up: true, context: 'BPS, August 2024' },
  { label: 'Poverty rate', value: '8.57%', change: 'down from 9.36% in 2023', up: true, context: 'BPS, September 2024' },
];

// GDP by sector, share of nominal GDP, 2024 (BPS).
export const GDP_SECTORS = [
  { name: 'Manufacturing', share: 18.98 },
  { name: 'Wholesale & retail trade', share: 12.84 },
  { name: 'Agriculture, forestry & fishing', share: 12.53 },
  { name: 'Construction', share: 9.92 },
  { name: 'Mining & quarrying', share: 8.02 },
  { name: 'Information & communication', share: 4.17 },
  { name: 'Financial & insurance services', share: 4.13 },
  { name: 'Transportation & storage', share: 3.93 },
  { name: 'Public administration & defence', share: 3.31 },
  { name: 'Real estate', share: 2.71 },
  { name: 'Accommodation & food services', share: 2.58 },
  { name: 'Other services', share: 16.88 },
];

// Employment by sector, share of employed persons, August 2024 (BPS Sakernas).
export const EMPLOYMENT_SECTORS = [
  { name: 'Agriculture, forestry & fishing', share: 28.1 },
  { name: 'Wholesale & retail trade', share: 19.0 },
  { name: 'Manufacturing', share: 13.7 },
  { name: 'Accommodation & food services', share: 7.0 },
  { name: 'Construction', share: 6.5 },
  { name: 'Other services', share: 25.7 },
];

export const LABOUR_2024 = {
  labourForceMillions: 152.11,
  employedMillions: 144.64,
  unemployedMillions: 7.47,
  participationRate: 70.63,
  informalShare: 59.17,
  averageMonthlyWageRp: 3270000,
};

// Provinces: population (millions, BPS mid-2024 estimate, rounded), area (km2),
// and the province's 2024 poverty rate where BPS publishes it (Sep 2024, %).
// Poverty figures are provincial estimates; a few small provinces are shown as
// the BPS-published value rounded to one decimal.
export const PROVINCES = [
  { name: 'West Java', pop: 49.94, area: 35377, poverty: 7.46 },
  { name: 'East Java', pop: 41.81, area: 47803, poverty: 10.35 },
  { name: 'Central Java', pop: 38.02, area: 32801, poverty: 10.47 },
  { name: 'North Sumatra', pop: 16.04, area: 72981, poverty: 8.23 },
  { name: 'Banten', pop: 12.43, area: 9663, poverty: 5.84 },
  { name: 'Jakarta', pop: 10.56, area: 664, poverty: 4.14 },
  { name: 'South Sulawesi', pop: 9.46, area: 46717, poverty: 8.23 },
  { name: 'Lampung', pop: 9.12, area: 34624, poverty: 10.69 },
  { name: 'South Sumatra', pop: 8.84, area: 91592, poverty: 11.60 },
  { name: 'Riau', pop: 6.94, area: 87024, poverty: 6.19 },
  { name: 'West Sumatra', pop: 6.09, area: 42013, poverty: 5.93 },
  { name: 'West Kalimantan', pop: 5.80, area: 147307, poverty: 6.68 },
  { name: 'East Nusa Tenggara', pop: 5.71, area: 48718, poverty: 19.02 },
  { name: 'West Nusa Tenggara', pop: 5.68, area: 18572, poverty: 12.40 },
  { name: 'Aceh', pop: 5.55, area: 57957, poverty: 14.23 },
  { name: 'Bali', pop: 4.41, area: 5780, poverty: 3.84 },
  { name: 'South Kalimantan', pop: 4.31, area: 38744, poverty: 4.38 },
  { name: 'East Kalimantan', pop: 3.94, area: 127347, poverty: 5.78 },
  { name: 'Yogyakarta', pop: 3.76, area: 3133, poverty: 10.83 },
  { name: 'Jambi', pop: 3.68, area: 50059, poverty: 7.27 },
  { name: 'Central Sulawesi', pop: 3.10, area: 61841, poverty: 11.66 },
  { name: 'Southeast Sulawesi', pop: 2.82, area: 38068, poverty: 10.79 },
  { name: 'Central Kalimantan', pop: 2.80, area: 153564, poverty: 5.03 },
  { name: 'North Sulawesi', pop: 2.76, area: 13851, poverty: 7.23 },
  { name: 'Riau Islands', pop: 2.20, area: 8201, poverty: 5.22 },
  { name: 'Bengkulu', pop: 2.12, area: 19935, poverty: 13.77 },
  { name: 'Maluku', pop: 1.98, area: 46914, poverty: 16.01 },
  { name: 'West Sulawesi', pop: 1.59, area: 16787, poverty: 11.12 },
  { name: 'Bangka Belitung', pop: 1.52, area: 16424, poverty: 4.45 },
  { name: 'Highland Papua', pop: 1.47, area: 51311, poverty: 34.60 },
  { name: 'North Maluku', pop: 1.41, area: 31983, poverty: 6.32 },
  { name: 'Central Papua', pop: 1.36, area: 61852, poverty: 29.28 },
  { name: 'Gorontalo', pop: 1.27, area: 11257, poverty: 14.71 },
  { name: 'Papua', pop: 1.09, area: 82465, poverty: 21.26 },
  { name: 'North Kalimantan', pop: 0.73, area: 75168, poverty: 6.55 },
  { name: 'Southwest Papua', pop: 0.62, area: 39167, poverty: 21.20 },
  { name: 'West Papua', pop: 0.57, area: 64972, poverty: 20.70 },
  { name: 'South Papua', pop: 0.54, area: 117849, poverty: 19.45 },
];

export const SOCIETY_2024 = {
  hdi: 75.02,
  lifeExpectancy: 74.02,
  literacy: 96.0,
  literacyYear: 2023,
  meanSchoolingYears: 9.0,
  expectedSchoolingYears: 13.2,
  gini: 0.381,
  fertilityRate: 2.18,
  fertilityYear: 2023,
  medianAge: 30.5,
  urbanShare: 58.6,
  internetUsersMillions: 221.6,
  internetPenetration: 79.5,
  internetYear: 2024,
};

// Latest statistical releases (real BPS release topics, dated by their release).
export const RELEASES = [
  { date: '15 Jan 2025', title: 'Poverty rate falls to 8.57% in September 2024, down 0.79 points on a year earlier', tag: 'Poverty' },
  { date: '05 Feb 2025', title: 'Economy grows 5.03% in 2024; nominal GDP reaches Rp 22,139 trillion', tag: 'GDP' },
  { date: '05 Nov 2024', title: 'Open unemployment rate eases to 4.91% in August 2024 as 4.6 million jobs are added', tag: 'Labour' },
  { date: '01 Dec 2024', title: 'November inflation at 1.55% year-on-year; food prices drive the monthly rise', tag: 'Prices' },
  { date: '15 Jul 2024', title: 'Human Development Index rises to 75.02 in 2024, up 0.63 points', tag: 'Society' },
  { date: '16 Sep 2024', title: 'Exports reach US$264.7 billion in 2024; trade surplus of US$31.0 billion', tag: 'Trade' },
];

export const SOURCES = [
  { name: 'Statistics Indonesia (BPS)', what: 'Population, GDP, inflation, unemployment, poverty, Gini, HDI, life expectancy, provincial figures', url: 'bps.go.id (publication: Statistik Indonesia 2025)' },
  { name: 'Bank Indonesia (BI)', what: 'Foreign exchange reserves', url: 'bi.go.id' },
  { name: 'World Bank', what: 'GDP in US dollars, GDP per capita', url: 'data.worldbank.org (World Development Indicators, 2024)' },
  { name: 'United Nations', what: 'Median age, urban share, infant mortality', url: 'population.un.org (World Population Prospects 2024; World Urbanization Prospects)' },
  { name: 'APJII', what: 'Internet users and penetration', url: 'Indonesian Internet Service Providers Association survey, 2024' },
];

export function formatNumber(n, decimals = 2) {
  return n.toLocaleString('en-US', { minimumFractionDigits: decimals, maximumFractionDigits: decimals });
}

export function densityOf(province) {
  return (province.pop * 1000000) / province.area;
}
