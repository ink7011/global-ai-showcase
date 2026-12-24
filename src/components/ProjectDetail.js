import { evidenceLabels, formatDate, labelize, mediaLabels, showcaseLabels } from '../utils/data.js';
import { cleanModelLabel } from '../utils/models.js';

const detailLink = (url, label) => url ? `<a class="detail-link" href="${url}" target="_blank" rel="noreferrer"><span>${label}</span><b>↗</b></a>` : '';
const media = (project) => {
  if (project.video?.type === 'video' && project.video.platform === 'YouTube') {
    const videoId = new URL(project.video.url).searchParams.get('v');
    return videoId ? `<iframe class="detail-media" src="https://www.youtube-nocookie.com/embed/${videoId}" title="${project.title}" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>` : '<div class="detail-media-fallback">VIDEO PREVIEW UNAVAILABLE</div>';
  }
  if (project.video?.type === 'gif') return `<img class="detail-media" src="${project.video.url}" alt="${project.title} animated preview" loading="lazy">`;
  if (project.video?.type === 'video') return `<video class="detail-media" controls preload="metadata" poster="${project.video.poster_url || ''}" onerror="this.replaceWith(Object.assign(document.createElement('div'),{className:'detail-media-fallback',textContent:'Video preview unavailable'}))"><source src="${project.video.url}" type="video/mp4"></video>`;
  if (project.thumbnail?.url) return `<img class="detail-media" src="${project.thumbnail.url}" alt="${project.thumbnail.alt}" onerror="this.replaceWith(Object.assign(document.createElement('div'),{className:'detail-media-fallback',textContent:'Preview unavailable'}))">`;
  return '<div class="detail-media-fallback">PREVIEW UNAVAILABLE<br><small>Source record retained</small></div>';
};

export const ProjectDetail = (project) => `
  <div class="modal-backdrop" data-action="close-detail">
    <aside class="detail-panel" role="dialog" aria-modal="true" aria-labelledby="detail-title" tabindex="-1">
      <button class="close-button" data-action="close-detail" aria-label="Close project detail">×</button>
      <div class="detail-media-wrap">${media(project)}<div class="detail-media-caption"><span>${mediaLabels[project.preview_type]}</span><span>${project.media_rights.replace('_', ' ')}</span></div></div>
      <div class="detail-content">
        <div class="card-meta"><span>${showcaseLabels[project.showcase_type]}</span><span>${formatDate(project.event_date)}</span></div>
        <h2 id="detail-title">${project.title}</h2>
        <p class="detail-model">${cleanModelLabel(project.model)} <span>/</span> ${project.vendor}</p>
        <p class="detail-lede">${project.description}</p>
        <div class="detail-cta">${detailLink(project.demo?.url, 'Open live demo')}${detailLink(project.video?.url, 'Watch video')}${detailLink(project.github_url, 'View GitHub')}${detailLink(project.original_post_url || project.source_url, 'Original source')}${detailLink(project.recipe_url, 'How it was made / recipe')}</div>
        ${project.edition_rank === 3 ? '<p class="media-note">Video clip link is currently unavailable; showing the original post preview and attribution trail.</p>' : ''}
        ${project.edition_rank ? `<div class="edition-detail-stats"><span>PUBLIC ENGAGEMENT SNAPSHOT</span><strong>${project.x_views.toLocaleString()} views</strong><strong>${project.x_likes.toLocaleString()} likes</strong><small>Captured ${formatDate(project.stats_at.slice(0, 10))}; not a capability score.</small></div><div class="author-claims"><h3>What the source says</h3>${project.author_says.length ? project.author_says.map((claim) => `<p>“${claim}”</p>`).join('') : '<p>No separate author quote recorded.</p>'}</div>` : ''}
        <div class="detail-status-row"><span>${project.availability_status.replace('_', ' ')}</span><span>${project.reproducibility.replace('_', ' ')}</span><span>${evidenceLabels[project.attribution_evidence]}</span></div>
        <details class="evidence-details" open><summary>What you are seeing</summary><div class="detail-grid"><section><h3>Project</h3><p>${project.description}</p></section><section><h3>What the model did</h3><p>${project.model_contribution}</p></section><section><h3>Showcase type</h3><p>${showcaseLabels[project.showcase_type]}<br><span class="muted">Source identity: ${project.source_identity}</span></p></section><section><h3>Toolchain</h3><p>${project.toolchain.length ? project.toolchain.join(' · ') : 'Not disclosed by the source.'}</p></section></div></details>
        <details class="evidence-details"><summary>Technical & evidence trail</summary><div class="detail-grid"><section><h3>Model attribution</h3><p>${evidenceLabels[project.attribution_evidence]}<br><span class="muted">${project.evidence_level}</span></p></section><section><h3>Dates</h3><p>Event ${formatDate(project.event_date)}<br>Discovered ${formatDate(project.discovered_at)}<br>Added ${formatDate(project.added_at)}</p></section><section><h3>Documentation</h3><p>${detailLink(project.technical_documentation_url, 'Technical guide')}${detailLink(project.paper_url, 'Paper / report')}</p></section><section><h3>Media source</h3><p>${detailLink(project.media_source_url, 'Open media source')}<br><span class="muted">Verified ${formatDate(project.media_verified_at)}</span></p></section></div></details>
        <p class="detail-note">Evidence describes the source and attribution trail, not a quality ranking. A single showcase is not an independent benchmark.</p>
      </div>
    </aside>
  </div>
`;
