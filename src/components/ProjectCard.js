import { formatDate, labelize, mediaLabels, showcaseLabels } from '../utils/data.js';

const link = (url, label, primary = false) => url ? `<a class="card-link ${primary ? 'primary' : ''}" href="${url}" target="_blank" rel="noreferrer">${label} <span>↗</span></a>` : '';
const mediaLabel = (project) => project.preview_type === 'unavailable' ? 'Preview unavailable' : mediaLabels[project.preview_type] ?? labelize(project.preview_type);

export const ProjectCard = (project, index = 0) => `
  <article class="project-card ${project.featured ? 'project-card-featured' : ''} ${index === 0 ? 'project-card-hero' : ''}" data-project-id="${project.id}">
    <button class="card-visual ${project.preview_type === 'unavailable' ? 'is-unavailable' : ''}" data-action="open-project" data-project-id="${project.id}" aria-label="Open ${project.title}">
      ${project.thumbnail?.url ? `<img src="${project.thumbnail.url}" alt="${project.thumbnail.alt}" loading="lazy" onerror="this.closest('.card-visual').classList.add('media-error');this.remove()">` : '<div class="visual-placeholder"><span>PREVIEW UNAVAILABLE</span><small>Source record retained</small></div>'}
      <span class="visual-index">${String(index + 1).padStart(2, '0')}</span>
      ${project.edition_rank ? `<span class="edition-rank">#${project.edition_rank}</span>` : ''}
      <span class="media-pill">${mediaLabel(project)}</span>
      ${project.demo?.status === 'live' ? '<span class="demo-pill">● LIVE DEMO</span>' : ''}
    </button>
    <div class="card-body">
      <div class="card-meta"><span>${showcaseLabels[project.showcase_type]}</span><span>${formatDate(project.event_date)}</span></div>
      <button class="card-title" data-action="open-project" data-project-id="${project.id}">${project.title}</button>
      <p class="card-model"><span class="vendor-mark">${project.vendor.slice(0, 1)}</span> ${project.model} <span class="muted">/ ${project.vendor}</span></p>
      <div class="tag-list">${project.capabilities.slice(0, 3).map((capability) => `<span>${labelize(capability)}</span>`).join('')}</div>
      <div class="card-actions">${link(project.demo?.url, 'Open demo', true)}${link(project.video?.url, 'Video')}${link(project.github_url, 'GitHub')}${!project.demo?.url && !project.video?.url && !project.github_url ? link(project.technical_documentation_url || project.source_url, 'Source') : ''}</div>
    </div>
  </article>
`;
