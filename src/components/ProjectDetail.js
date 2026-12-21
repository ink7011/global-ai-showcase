import { formatDate, labelize } from '../utils/data.js';

const detailLink = (url, label) => url ? `<a class="detail-link" href="${url}" target="_blank" rel="noreferrer"><span>${label}</span><b>↗</b></a>` : '';

export const ProjectDetail = (project) => `
  <div class="modal-backdrop" data-action="close-detail">
    <aside class="detail-panel" role="dialog" aria-modal="true" aria-labelledby="detail-title" tabindex="-1">
      <button class="close-button" data-action="close-detail" aria-label="Close project detail">×</button>
      <div class="detail-image">${project.cover_url ? `<img src="${project.cover_url}" alt="">` : '<span>IMAGE NOT PROVIDED</span>'}</div>
      <div class="detail-content">
        <div class="card-meta"><span>${project.source_type === 'official' ? 'Official showcase' : 'Creator-reported build'}</span><span>${formatDate(project.date)}</span></div>
        <h2 id="detail-title">${project.title}</h2>
        <p class="detail-model">${project.model} <span>/</span> ${project.vendor}</p>
        <p class="detail-lede">${project.description}</p>
        <div class="detail-cta">${detailLink(project.demo_url, 'Open live demo')}${detailLink(project.video_url, 'Watch video')}${detailLink(project.github_url, 'View GitHub')}${detailLink(project.source_url, 'Original source')}</div>
        <div class="detail-grid">
          <section><h3>What the model did</h3><p>${project.model_contribution}</p></section>
          <section><h3>Toolchain</h3><p>${project.toolchain.length ? project.toolchain.join(' · ') : 'Not disclosed by the source.'}</p></section>
          <section><h3>Capabilities</h3><div class="tag-list">${project.capabilities.map((capability) => `<span>${labelize(capability)}</span>`).join('')}</div></section>
          <section><h3>Evidence</h3><p><strong>${labelize(project.evidence_level)}</strong><br><span class="muted">${project.verification_status} · verified ${formatDate(project.verified_at)}</span></p></section>
        </div>
        <p class="detail-note">Evidence level describes the source and attribution trail, not a quality ranking. A single showcase is not an independent benchmark.</p>
      </div>
    </aside>
  </div>
`;
