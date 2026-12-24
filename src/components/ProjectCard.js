import { formatDate, labelize, mediaLabels, showcaseLabels } from '../utils/data.js';
import { cleanModelLabel } from '../utils/models.js';

const link = (url, label, primary = false) => url ? `<a class="card-link ${primary ? 'primary' : ''}" href="${url}" target="_blank" rel="noreferrer">${label} <span>↗</span></a>` : '';
const mediaLabel = (project) => project.preview_type === 'unavailable' ? 'Preview unavailable' : mediaLabels[project.preview_type] ?? labelize(project.preview_type);

export const ProjectCard = (project, index = 0) => `
  <article class="project-card ${project.featured ? 'project-card-featured' : ''} ${index === 0 ? 'project-card-hero' : ''} ${project.edition_rank ? `edition-card edition-card-${project.edition_rank}` : ''}" data-project-id="${project.id}">
    <button class="card-visual ${project.preview_type === 'unavailable' ? 'is-unavailable' : ''}" data-action="open-project" data-project-id="${project.id}" aria-label="Open ${project.title}">
      ${project.thumbnail?.url ? `<img src="${project.thumbnail.url}" alt="${project.thumbnail.alt}" loading="lazy" onerror="this.closest('.card-visual').classList.add('media-error');this.remove()">` : '<div class="visual-placeholder"><span>PREVIEW UNAVAILABLE</span><small>Source record retained</small></div>'}
      <span class="visual-index">${project.edition_rank ? 'MODEL EDITION' : String(index + 1).padStart(2, '0')}</span>
      ${project.edition_rank ? `<span class="edition-rank">#${String(project.edition_rank).padStart(2, '0')}</span>` : ''}
      <span class="media-pill">${mediaLabel(project)}</span>
      ${project.demo?.status === 'live' ? '<span class="demo-pill">● LIVE DEMO</span>' : ''}
    </button>
    <div class="card-body">
      <div class="card-meta"><span>${showcaseLabels[project.showcase_type]}</span><span>${formatDate(project.event_date)}</span></div>
      <button class="card-title" data-action="open-project" data-project-id="${project.id}">${project.title}</button>
      <p class="card-model"><span class="vendor-mark">${project.vendor.slice(0, 1)}</span> ${cleanModelLabel(project.model)} <span class="muted">/ ${project.vendor}</span></p>
      ${project.edition_rank ? `<p class="card-author">${project.author} ${project.author_handle ? `· ${project.author_handle}` : ''}</p>` : ''}
      <p class="card-description">${project.description}</p>
      <div class="tag-list">${project.capabilities.slice(0, 3).map((capability) => `<span>${labelize(capability)}</span>`).join('')}</div>
      ${project.edition_rank ? `<p class="edition-metrics"><span>${project.x_views.toLocaleString()} views</span><span>${project.x_likes.toLocaleString()} likes</span></p><p class="edition-metrics-note">Public X counters · ${formatDate(project.stats_at.slice(0, 10))}</p>` : ''}
      <div class="card-actions">${link(project.demo?.url, 'Open demo', true)}${link(project.video?.url, 'Video')}${link(project.github_url, 'GitHub')}${project.edition_rank ? link(project.original_post_url, 'Original post') : ''}${project.edition_rank ? link(project.recipe_url, 'Recipe') : ''}${!project.demo?.url && !project.video?.url && !project.github_url && !project.edition_rank ? link(project.technical_documentation_url || project.source_url, 'Source') : ''}</div>
    </div>
  </article>
`;
