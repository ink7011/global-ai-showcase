import { labelize, formatDate } from '../utils/data.js';

const link = (url, label, primary = false) => url ? `<a class="card-link ${primary ? 'primary' : ''}" href="${url}" target="_blank" rel="noreferrer">${label} <span>↗</span></a>` : '';

export const ProjectCard = (project, index = 0) => `
  <article class="project-card ${index === 0 ? 'project-card-featured' : ''}" data-project-id="${project.id}">
    <button class="card-visual" data-action="open-project" data-project-id="${project.id}" aria-label="Open ${project.title}">
      ${project.cover_url ? `<img src="${project.cover_url}" alt="" loading="lazy">` : '<div class="visual-placeholder"><span>NO IMAGE</span></div>'}
      <span class="visual-index">${String(index + 1).padStart(2, '0')}</span>
      ${project.demo_url ? '<span class="demo-pill">● PLAYABLE</span>' : ''}
    </button>
    <div class="card-body">
      <div class="card-meta"><span>${project.source_type === 'official' ? 'Official' : 'Third-party'}</span><span>${formatDate(project.date)}</span></div>
      <button class="card-title" data-action="open-project" data-project-id="${project.id}">${project.title}</button>
      <p class="card-model"><span class="vendor-mark">${project.vendor.slice(0, 1)}</span> ${project.model} <span class="muted">/ ${project.vendor}</span></p>
      <p class="card-description">${project.description}</p>
      <div class="tag-list">${project.capabilities.slice(0, 3).map((capability) => `<span>${labelize(capability)}</span>`).join('')}</div>
      <div class="card-actions">${link(project.demo_url, 'Open demo', true)}${link(project.video_url, 'Video')}${link(project.github_url, 'GitHub')}${!project.demo_url && !project.video_url && !project.github_url ? link(project.guide_url, 'Source') : ''}</div>
    </div>
  </article>
`;
