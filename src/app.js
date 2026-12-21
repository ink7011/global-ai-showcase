import { loadData } from './utils/data.js';
import { emptyFilters, filterProjects } from './utils/filters.js';
import { Hero } from './components/Hero.js';
import { ProjectCard } from './components/ProjectCard.js';
import { ProjectDetail } from './components/ProjectDetail.js';
import { MonthNavigation } from './components/MonthNavigation.js';
import { ModelFilter } from './components/ModelFilter.js';
import { VendorFilter } from './components/VendorFilter.js';
import { CapabilityFilter } from './components/CapabilityFilter.js';

const app = document.querySelector('#app');
const state = { data: null, filters: emptyFilters(), selectedProject: null, language: 'en' };

const stats = (projects, vendors) => ({
  projects: projects.length,
  demos: projects.filter((project) => project.demo_url).length,
  vendors: vendors.length
});

const currentMonth = () => state.data.months.find((month) => month.id === state.filters.month) ?? state.data.months[0];

const locationOptions = () => [...new Set([
  ...state.data.vendors.map((vendor) => vendor.region),
  ...state.data.projects.flatMap((project) => project.country.split(' / '))
])].sort();

const header = () => `
  <header class="site-header wrap">
    <a class="brand" href="./" aria-label="Global AI Showcase home"><span class="brand-mark">◎</span><span>GLOBAL AI<br><b>SHOWCASE</b></span></a>
    <nav class="site-nav"><a href="#archive">Archive</a><a href="#about">About</a><a href="https://github.com/shuamone/global-ai-showcase" target="_blank" rel="noreferrer">GitHub ↗</a></nav>
    <a class="language-link" href="https://github.com/shuamone/global-ai-showcase/blob/main/README.zh-CN.md" target="_blank" rel="noreferrer">中文</a>
  </header>
`;

const sectionIntro = (month) => `
  <div class="section-intro wrap" id="archive">
    <div><p class="eyebrow">THE WORKS / ${month.label.toUpperCase()}</p><h2>See what models<br><em>made real.</em></h2></div>
    <p class="section-note">A living index of demos, builds and production workflows. Every card has a source trail; uncertainty stays visible.</p>
  </div>
`;

const filters = () => `
  <section class="filters wrap" aria-label="Filter projects">
    <div class="filter-search"><span>⌕</span><input data-filter="query" type="search" placeholder="Search works, models, capabilities…" value="${state.filters.query}" aria-label="Search works"></div>
    ${ModelFilter(state.data.models, state.filters.model)}
    ${VendorFilter(state.data.vendors, state.filters.vendor)}
    <label class="filter-field"><span>Country / region</span><select data-filter="region"><option value="all">All places</option>${locationOptions().map((location) => `<option value="${location}" ${state.filters.region === location ? 'selected' : ''}>${location}</option>`).join('')}</select></label>
    ${CapabilityFilter(state.data.projects, state.filters.capability)}
    <label class="filter-field"><span>Source</span><select data-filter="sourceType"><option value="all">All sources</option><option value="official" ${state.filters.sourceType === 'official' ? 'selected' : ''}>Official</option><option value="third-party" ${state.filters.sourceType === 'third-party' ? 'selected' : ''}>Third-party</option></select></label>
    <label class="filter-field"><span>Demo</span><select data-filter="playable"><option value="all">Any demo status</option><option value="yes" ${state.filters.playable === 'yes' ? 'selected' : ''}>Playable demo</option><option value="no" ${state.filters.playable === 'no' ? 'selected' : ''}>No live demo</option></select></label>
    <button class="clear-filters" data-action="clear-filters">Clear all</button>
  </section>
`;

const capabilityRail = () => {
  const capabilities = [
    ['Coding & Engineering', 'complex-coding'],
    ['Agentic Execution', 'agentic-execution'],
    ['3D & Physical World', '3d-scene-construction'],
    ['Multimodal Reasoning', 'multimodal-reasoning'],
    ['Interactive Creation', 'interactive-websites'],
    ['Scientific & Technical', 'physics-simulation']
  ];
  return `<section class="capability-rail wrap"><div class="rail-heading"><span>Browse by ability</span><span>→</span></div><div class="capability-list">${capabilities.map(([name, key], index) => `<button data-action="capability" data-capability="${key}"><span>${String(index + 1).padStart(2, '0')}</span>${name}<b>↗</b></button>`).join('')}</div></section>`;
};

const about = () => `
  <section class="about-section wrap" id="about">
    <div class="about-label"><span class="eyebrow">THE PRINCIPLE</span><strong>Demo first.<br>Evidence first.<br>Global by design.</strong></div>
    <div class="about-copy"><p>Global AI Showcase is not a model leaderboard or a product directory. It is a monthly record of the work frontier foundation models help make — with runnable entry points, original sources and a clear line between what is shown and what is claimed.</p><a href="https://github.com/shuamone/global-ai-showcase/blob/main/CONTRIBUTING.md" target="_blank" rel="noreferrer" class="text-link">Read the contribution guide <span>↗</span></a></div>
  </section>
`;

const footer = () => `<footer class="site-footer wrap"><span>SHUAMONE / GLOBAL AI SHOWCASE</span><span>Updated 21 DEC 2026</span><a href="https://github.com/shuamone/global-ai-showcase/blob/main/README.zh-CN.md" target="_blank" rel="noreferrer">中文 README ↗</a></footer>`;

const render = () => {
  if (!state.data) {
    app.innerHTML = '<div class="loading wrap"><span class="dot"></span>Loading the archive…</div>';
    return;
  }
  const month = currentMonth();
  const monthProjects = state.data.projects.filter((project) => project.month === month.id);
  const visibleProjects = filterProjects(state.data.projects, state.filters);
  const hasFilters = state.filters.query || state.filters.model !== 'all' || state.filters.vendor !== 'all' || state.filters.region !== 'all' || state.filters.capability !== 'all' || state.filters.sourceType !== 'all' || state.filters.playable !== 'all';
  app.innerHTML = `${header()}${Hero({ ...month, label: month.label }, stats(monthProjects, state.data.vendors), () => {})}${MonthNavigation(state.data.months, state.filters.month)}${sectionIntro(month)}${filters()}<main class="project-grid wrap">${visibleProjects.length ? visibleProjects.map((project, index) => ProjectCard(project, index)).join('') : `<div class="empty-state"><span>NO MATCHES</span><h3>Nothing here yet.</h3><p>Try clearing a filter or searching a broader term.</p><button class="text-link" data-action="clear-filters">Reset the archive ↗</button></div>`}</main>${hasFilters ? `<p class="result-count wrap">Showing ${visibleProjects.length} of ${state.data.projects.length} indexed works</p>` : ''}${capabilityRail()}${about()}${footer()}${state.selectedProject ? ProjectDetail(state.selectedProject) : ''}`;
  bindEvents();
};

const bindEvents = () => {
  app.querySelectorAll('[data-filter]').forEach((element) => {
    element.addEventListener(element.tagName === 'INPUT' ? 'input' : 'change', (event) => {
      state.filters[element.dataset.filter] = event.target.value;
      render();
      if (element.dataset.filter === 'query') {
        const nextSearch = app.querySelector('[data-filter="query"]');
        nextSearch?.focus();
        nextSearch?.setSelectionRange(nextSearch.value.length, nextSearch.value.length);
      }
    });
  });
  app.querySelectorAll('[data-action="open-project"]').forEach((button) => button.addEventListener('click', () => {
    state.selectedProject = state.data.projects.find((project) => project.id === button.dataset.projectId);
    render();
    document.querySelector('.detail-panel')?.focus();
  }));
  app.querySelectorAll('[data-action="close-detail"]').forEach((element) => element.addEventListener('click', (event) => {
    if (event.target === element || element.classList.contains('close-button')) { state.selectedProject = null; render(); }
  }));
  app.querySelectorAll('[data-action="month"]').forEach((button) => button.addEventListener('click', () => {
    state.filters.month = button.dataset.month;
    render();
    document.querySelector('#archive')?.scrollIntoView({ behavior: 'smooth' });
  }));
  app.querySelectorAll('[data-action="clear-filters"]').forEach((button) => button.addEventListener('click', () => { state.filters = emptyFilters(); render(); }));
  app.querySelectorAll('[data-action="capability"]').forEach((button) => button.addEventListener('click', () => {
    state.filters.capability = button.dataset.capability;
    render();
    document.querySelector('.filters')?.scrollIntoView({ behavior: 'smooth' });
  }));
  app.querySelectorAll('[data-action="browse"]').forEach((button) => button.addEventListener('click', () => document.querySelector('#archive')?.scrollIntoView({ behavior: 'smooth' })));
};

export const init = async () => {
  try {
    state.data = await loadData();
    render();
  } catch (error) {
    app.innerHTML = `<div class="error-state wrap"><p class="eyebrow">ARCHIVE ERROR</p><h1>Could not load the showcase.</h1><p>${error.message}</p></div>`;
  }
};
