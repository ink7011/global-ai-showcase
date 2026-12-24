import { loadData, showcaseLabels, mediaLabels, signalStatusLabels } from './utils/data.js';
import { emptyFilters, filterProjects, sortProjects } from './utils/filters.js';
import { Hero } from './components/Hero.js';
import { ProjectCard } from './components/ProjectCard.js';
import { ProjectDetail } from './components/ProjectDetail.js';
import { MonthNavigation } from './components/MonthNavigation.js';
import { ModelFilter } from './components/ModelFilter.js';
import { VendorFilter } from './components/VendorFilter.js';
import { CapabilityFilter } from './components/CapabilityFilter.js';
import { ModelBrowser } from './components/ModelBrowser.js';
import { displayModelName } from './utils/models.js';
import { editionToProject } from './utils/edition.js';

const app = document.querySelector('#app');
const state = { data: null, filters: emptyFilters(), selectedProject: null, view: 'archive' };

const stats = (projects, vendors) => ({
  projects: projects.length,
  demos: projects.filter((project) => project.demo_url).length,
  showcaseVendors: new Set(projects.map((project) => project.vendor_id)).size,
  vendors: vendors.length
});

const currentMonth = () => state.data.months.find((month) => month.id === state.filters.month) ?? state.data.months[0];
const currentEdition = () => state.data.editions[0];
const locationOptions = () => [...new Set([
  ...state.data.vendors.map((vendor) => vendor.region),
  ...state.data.projects.flatMap((project) => project.country.split(' / '))
])].sort();
const selectOptions = (items, selected, labels = {}) => items.map((item) => `<option value="${item}" ${item === selected ? 'selected' : ''}>${labels[item] ?? item}</option>`).join('');

const header = () => `
  <header class="site-header wrap">
    <a class="brand" href="./" aria-label="Global AI Showcase home"><span class="brand-mark">◎</span><span>GLOBAL AI<br><b>SHOWCASE</b></span></a>
    <nav class="site-nav"><a href="#gallery">Gallery</a><a href="#archive">Archive</a><a href="#about">About</a><a href="https://github.com/ink7011/global-ai-showcase" target="_blank" rel="noreferrer">GitHub ↗</a></nav>
    <a class="language-link" href="https://github.com/ink7011/global-ai-showcase/blob/main/README.zh-CN.md" target="_blank" rel="noreferrer">中文</a>
  </header>
`;

const filters = (editionMode = false) => `
  <section class="filters wrap" aria-label="Filter projects">
    <div class="filter-search"><span>⌕</span><input data-filter="query" type="search" placeholder="Search works, models, capabilities…" value="${state.filters.query}" aria-label="Search works"></div>
    ${editionMode ? '' : `${ModelFilter(state.data.models, state.data.vendors, state.filters.model)}${VendorFilter(state.data.vendors, state.filters.vendor)}<label class="filter-field"><span>Country / region</span><select data-filter="region"><option value="all">All places</option>${selectOptions(locationOptions(), state.filters.region)}</select></label>${CapabilityFilter(state.data.projects, state.filters.capability)}`}
    <label class="filter-field"><span>Showcase type</span><select data-filter="showcaseType"><option value="all">All types</option>${selectOptions(Object.keys(showcaseLabels), state.filters.showcaseType, showcaseLabels)}</select></label>
    <label class="filter-field"><span>Media type</span><select data-filter="mediaType"><option value="all">All media</option>${selectOptions(Object.keys(mediaLabels).filter((type) => type !== 'unavailable'), state.filters.mediaType, mediaLabels)}</select></label>
    <label class="filter-field"><span>Sort</span><select data-filter="sort"><option value="latest" ${state.filters.sort === 'latest' ? 'selected' : ''}>Latest</option><option value="featured" ${state.filters.sort === 'featured' ? 'selected' : ''}>Featured</option><option value="oldest" ${state.filters.sort === 'oldest' ? 'selected' : ''}>Oldest</option></select></label>
    <label class="filter-field"><span>Source</span><select data-filter="sourceType"><option value="all">All sources</option><option value="official" ${state.filters.sourceType === 'official' ? 'selected' : ''}>Official</option><option value="third-party" ${state.filters.sourceType === 'third-party' ? 'selected' : ''}>Third-party</option></select></label>
    <label class="filter-field"><span>Demo</span><select data-filter="playable"><option value="all">Any demo status</option><option value="yes" ${state.filters.playable === 'yes' ? 'selected' : ''}>Playable demo</option><option value="no" ${state.filters.playable === 'no' ? 'selected' : ''}>No live demo</option></select></label>
    <label class="filter-field"><span>Featured</span><select data-filter="featured"><option value="all">All works</option><option value="yes" ${state.filters.featured === 'yes' ? 'selected' : ''}>Featured only</option><option value="no" ${state.filters.featured === 'no' ? 'selected' : ''}>Other works</option></select></label>
    <button class="clear-filters" data-action="clear-filters">Clear all</button>
  </section>
`;

const archiveIntro = (month, visibleProjects, totalProjects, selectedModel = null) => `
  <div class="gallery-intro wrap" id="gallery">
    <div><p class="eyebrow">VISUAL ARCHIVE / ${month.label.toUpperCase()}</p><h2>${selectedModel ? `${displayModelName(selectedModel)}<br><em>showcases.</em>` : 'See what AI<br><em>can create.</em>'}</h2></div>
    <div class="gallery-intro-copy"><p>${selectedModel ? `Source-backed works currently linked to ${displayModelName(selectedModel)}. Exact-version and source-level attribution remain visibly distinct.` : 'Real works, real models, real sources. A visual index across approved foundation-model vendors — with an evidence trail for every claim.'}</p><p class="gallery-count">${visibleProjects.length} of ${totalProjects} works visible</p></div>
  </div>
`;

const editionIntro = (edition, visibleProjects) => `
  <div class="edition-intro wrap" id="gallery">
    <div><p class="eyebrow">CURRENT MODEL-VERSION EDITION</p><h2>Selected<br><em>creations.</em></h2></div>
    <div class="edition-intro-copy"><p>${edition.description}</p><p class="edition-source">Current edition: <strong>${edition.model} / Top 10</strong>. Source order snapshot: ${edition.source_snapshot_at}; this is not a capability score or independent evaluation.</p><p class="gallery-count">${visibleProjects.length} of ${edition.case_count} selected works visible</p><p class="edition-notice">All approved vendors and their latest tracked versions remain available in the model index. A Top 10 edition opens only when ten source-backed works are collected.</p></div>
  </div>
`;

const viewSwitch = (edition) => `
  <div class="view-switch wrap" aria-label="Archive views">
    <span class="section-label">View</span>
    <button class="view-tab ${state.view === 'archive' ? 'active' : ''}" data-action="archive">All models · December 2026</button>
    <button class="view-tab ${state.view === 'edition' ? 'active' : ''}" data-action="edition">Featured Top 10 · ${edition.model}</button>
  </div>
`;

const coverage = (statsData) => `
  <section class="coverage-strip wrap" aria-label="Archive coverage">
    <div><span>VENDOR COVERAGE</span><strong>${statsData.vendors}</strong><small>approved vendors watched</small></div>
    <div><span>SHOWCASE COVERAGE</span><strong>${statsData.showcaseVendors}</strong><small>vendors with a qualifying work</small></div>
    <div><span>CASE COUNT</span><strong>${statsData.projects}</strong><small>source-backed works</small></div>
    <div><span>LIVE DEMOS</span><strong>${statsData.demos}</strong><small>currently listed as live</small></div>
  </section>
`;

const capabilityRail = () => {
  const capabilities = [['Coding & Engineering', 'complex-coding'], ['Agentic Execution', 'agentic-execution'], ['3D & Physical World', '3d-scene-construction'], ['Multimodal Reasoning', 'multimodal-reasoning'], ['Interactive Creation', 'interactive-websites'], ['Scientific & Technical', 'physics-simulation']];
  return `<section class="capability-rail wrap"><div class="rail-heading"><span>Browse by ability</span><span>→</span></div><div class="capability-list">${capabilities.map(([name, key], index) => `<button data-action="capability" data-capability="${key}"><span>${String(index + 1).padStart(2, '0')}</span>${name}<b>↗</b></button>`).join('')}</div></section>`;
};

const modelWatchlist = () => {
  const signals = state.data.modelSignals.signals;
  const candidates = state.data.modelCandidates.candidates;
  const rows = signals.map((item) => {
    const vendorId = state.data.vendors.find((vendor) => vendor.name === item.vendor)?.id;
    const cases = state.data.projects.filter((project) => project.vendor_id === vendorId).length;
    const vendorCandidates = candidates.filter((candidate) => candidate.vendor_id === vendorId);
    return `<article class="signal-row ${item.edition_status === 'top10_published' ? 'signal-row-featured' : ''} ${cases < 3 ? 'signal-row-gap' : ''}"><div class="signal-vendor"><span>${item.region ?? state.data.vendors.find((vendor) => vendor.id === vendorId)?.region}</span><h3>${item.vendor}</h3></div><div class="signal-version"><span>LATEST VERSION SIGNAL</span><strong>${displayModelName({ name: item.latest_version })}</strong><small>${signalStatusLabels[item.version_status] ?? item.edition_status.replaceAll('_', ' ')}</small></div><div class="signal-case-count"><span>RESEARCH ARCHIVE</span><strong>${cases}</strong><small>${vendorCandidates.length} candidate sources · human review</small></div><div class="signal-links">${item.edition_id ? `<button class="signal-edition-link" data-action="edition">Open Top 10 →</button>` : ''}<a href="${item.source_url}" target="_blank" rel="noreferrer">Source ↗</a></div><p class="signal-note">${item.note}</p>${vendorCandidates.length ? `<details class="signal-candidates"><summary>Candidate case sources (${vendorCandidates.length})</summary><div>${vendorCandidates.map((candidate) => `<a href="${candidate.source_url}" target="_blank" rel="noreferrer"><strong>${candidate.title}</strong><span>${candidate.description}</span><small>${candidate.why_not_case}</small></a>`).join('')}</div></details>` : ''}</article>`;
  }).join('');
  return `<section class="model-watchlist wrap"><div class="watchlist-heading"><div><p class="eyebrow">MODEL-VERSION TRACKER / UPDATED ${state.data.modelSignals.updated_at}</p><h2>Every approved vendor.<br><em>One visible status.</em></h2></div><p>Each row separates observed version, archive cases and candidate sources. A candidate is not a case until its model attribution and concrete work are reviewed.</p></div><p class="signal-coverage-note">14 vendors now have at least three source-linked starter cases. NVIDIA has two concrete cases; one more specific work source is still needed. Version signals and candidate resources do not count as cases.</p><div class="signal-table-label"><span>VENDOR / REGION</span><span>LATEST VERSION SIGNAL</span><span>ARCHIVE / CANDIDATES</span><span>SOURCE</span></div><div class="signal-table">${rows}</div></section>`;
};

const about = () => `
  <section class="about-section wrap" id="about">
    <div class="about-label"><span class="eyebrow">THE PRINCIPLE</span><strong>Don't just tell people<br>what AI can do.<br><em>Show them.</em></strong></div>
    <div class="about-copy"><p>Global AI Showcase is a visual-first, evidence-driven archive of what frontier foundation models help people build. It separates official demonstrations, third-party applications, developer tooling and open model releases — so a compelling result never has to carry more certainty than its source supports.</p><a href="https://github.com/ink7011/global-ai-showcase/blob/main/CONTRIBUTING.md" target="_blank" rel="noreferrer" class="text-link">Read the evidence policy <span>↗</span></a></div>
  </section>
`;

const footer = () => `<footer class="site-footer wrap"><span>SHUAMONE / GLOBAL AI SHOWCASE</span><span>Updated ${state.data.modelSignals.updated_at}</span><a href="https://github.com/ink7011/global-ai-showcase/blob/main/README.zh-CN.md" target="_blank" rel="noreferrer">中文 README ↗</a></footer>`;

const render = () => {
  if (!state.data) { app.innerHTML = '<div class="loading wrap"><span class="dot"></span>Loading the archive…</div>'; return; }
  const month = currentMonth();
  const edition = currentEdition();
  const monthProjects = state.data.projects.filter((project) => project.month === month.id);
  const editionProjects = edition.cases.map((project) => ({ ...editionToProject(project, edition), vendorRecord: state.data.vendors.find((vendor) => vendor.id === 'openai') }));
  const sourceProjects = state.view === 'edition' ? editionProjects : monthProjects;
  const selectedModel = state.data.models.find((model) => model.id === state.filters.model) ?? null;
  const visibleProjects = sortProjects(filterProjects(sourceProjects, state.filters), state.filters);
  const archiveStats = stats(sourceProjects, state.data.vendors);
  const hasFilters = state.filters.query || state.filters.region !== 'all' || state.filters.model !== 'all' || state.filters.capability !== 'all' || state.filters.showcaseType !== 'all' || state.filters.mediaType !== 'all' || state.filters.sourceType !== 'all' || state.filters.playable !== 'all' || state.filters.featured !== 'all' || state.filters.sort !== 'latest' || (state.view === 'archive' && state.filters.vendor !== 'all');
  const cards = visibleProjects.length ? visibleProjects.map((project, index) => ProjectCard(project, index)).join('') : `<div class="empty-state"><span>NO MATCHES</span><h3>Nothing here yet.</h3><p>Try clearing a filter or searching a broader term.</p><button class="text-link" data-action="clear-filters">Reset the archive ↗</button></div>`;
  app.innerHTML = `${header()}${Hero(month, archiveStats, state.view === 'edition' ? edition : null)}${viewSwitch(edition)}${state.view === 'archive' ? MonthNavigation(state.data.months, state.filters.month) : ''}${state.view === 'archive' ? ModelBrowser(state.data.vendors, state.data.models, state.data.projects, state.filters.model === 'all' ? null : state.filters.model) : ''}${state.view === 'edition' ? editionIntro(edition, visibleProjects) : archiveIntro(month, visibleProjects, monthProjects.length, selectedModel)}${filters(state.view === 'edition')}${state.view === 'edition' ? '<div class="edition-scope wrap"><span>ONE MODEL VERSION · TEN SELECTED WORKS</span><strong>GPT-6.3 Astra</strong><small>Full source links and creator attribution on every case.</small></div>' : ''}${state.view === 'edition' && state.filters.model !== 'all' ? `<p class="edition-scope-note wrap">This view is the GPT-6.3 Astra Top 10. “${displayModelName(selectedModel)}” is tracked below, but does not currently have a ten-work edition; clear Model filter to see the lead edition.</p>` : ''}<main class="project-grid wrap ${state.view === 'edition' ? 'model-edition-grid' : 'research-archive-grid'}">${cards}</main>${hasFilters ? `<p class="result-count wrap">Showing ${visibleProjects.length} of ${sourceProjects.length} works</p>` : ''}${coverage(archiveStats)}${modelWatchlist()}${capabilityRail()}${about()}${footer()}${state.selectedProject ? ProjectDetail(state.selectedProject) : ''}`;
  bindEvents();
};

const bindEvents = () => {
  app.querySelectorAll('[data-filter]').forEach((element) => element.addEventListener(element.tagName === 'INPUT' ? 'input' : 'change', (event) => {
    state.filters[element.dataset.filter] = event.target.value;
    render();
    if (element.dataset.filter === 'query') {
      const nextSearch = app.querySelector('[data-filter="query"]');
      nextSearch?.focus();
      nextSearch?.setSelectionRange(nextSearch.value.length, nextSearch.value.length);
    }
  }));
  app.querySelectorAll('[data-action="open-project"]').forEach((button) => button.addEventListener('click', () => {
    state.selectedProject = state.data.projects.find((project) => project.id === button.dataset.projectId);
    render();
    document.querySelector('.detail-panel')?.focus();
  }));
  app.querySelectorAll('[data-action="close-detail"]').forEach((element) => element.addEventListener('click', (event) => {
    if (event.target === element || element.classList.contains('close-button')) { state.selectedProject = null; render(); }
  }));
  app.querySelectorAll('[data-action="month"]').forEach((button) => button.addEventListener('click', () => { state.filters.month = button.dataset.month; render(); document.querySelector('#gallery')?.scrollIntoView({ behavior: 'smooth' }); }));
  app.querySelectorAll('[data-action="edition"]').forEach((button) => button.addEventListener('click', () => { state.view = 'edition'; state.filters = emptyFilters(); render(); document.querySelector('#gallery')?.scrollIntoView({ behavior: 'smooth' }); }));
  app.querySelectorAll('[data-action="archive"]').forEach((button) => button.addEventListener('click', () => { state.view = 'archive'; state.filters = emptyFilters(); render(); document.querySelector('#gallery')?.scrollIntoView({ behavior: 'smooth' }); }));
  app.querySelectorAll('[data-action="model-version"]').forEach((button) => button.addEventListener('click', () => {
    state.view = 'archive';
    state.selectedProject = null;
    state.filters = emptyFilters();
    state.filters.model = button.dataset.modelId;
    render();
    document.querySelector('.project-grid')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }));
  app.querySelectorAll('[data-action="clear-filters"]').forEach((button) => button.addEventListener('click', () => { state.filters = emptyFilters(); render(); }));
  app.querySelectorAll('[data-action="capability"]').forEach((button) => button.addEventListener('click', () => { state.filters.capability = button.dataset.capability; render(); document.querySelector('.filters')?.scrollIntoView({ behavior: 'smooth' }); }));
  app.querySelectorAll('[data-action="browse"]').forEach((button) => button.addEventListener('click', () => document.querySelector('#gallery')?.scrollIntoView({ behavior: 'smooth' })));
};

export const init = async () => {
  try { state.data = await loadData(); render(); }
  catch (error) { app.innerHTML = `<div class="error-state wrap"><p class="eyebrow">ARCHIVE ERROR</p><h1>Could not load the showcase.</h1><p>${error.message}</p></div>`; }
};
