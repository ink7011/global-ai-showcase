import { formatDate } from '../utils/data.js';
import { displayModelName, latestModelsByVendor, modelCaseSummary } from '../utils/models.js';

const modelDate = (model) => model.release_date ? `Observed ${formatDate(model.release_date)}` : 'Release date not recorded';

export const ModelBrowser = (vendors, models, projects, activeModelId = null) => `
  <section class="model-browser wrap" id="model-index" aria-labelledby="model-index-title">
    <div class="model-browser-heading">
      <div>
        <p class="eyebrow">MODEL INDEX / 15 APPROVED VENDORS</p>
        <h2 id="model-index-title">Browse by<br><em>model.</em></h2>
      </div>
      <p>Choose a vendor, then open its latest one or two tracked model versions. Every card leads to the source-backed Showcase records we can currently attribute — without turning an uncertain source into a false exact version.</p>
    </div>
    <div class="vendor-model-grid">
      ${latestModelsByVendor(vendors, models).map(({ vendor, models: latestModels }) => `
        <article class="vendor-model-group">
          <div class="vendor-model-heading">
            <div><span>${vendor.region}</span><h3>${vendor.name}</h3></div>
            <a href="${vendor.official_url}" target="_blank" rel="noreferrer" aria-label="Open ${vendor.name} official site">↗</a>
          </div>
          <div class="model-version-list">
            ${latestModels.map((model) => {
              const summary = modelCaseSummary(projects, models, model);
              const isActive = activeModelId === model.id;
              return `<button class="model-version-card ${isActive ? 'active' : ''}" data-action="model-version" data-model-id="${model.id}" data-vendor-id="${vendor.id}" aria-pressed="${isActive}">
                <span class="model-version-top"><strong>${displayModelName(model)}</strong><span>${model.observation_status === 'watchlist' ? 'Version pending' : 'Tracked'}</span></span>
                <small>${modelDate(model)}</small>
                <span class="model-version-count"><b>${summary.total}</b> ${summary.total === 1 ? 'showcase' : 'showcases'} <i>↗</i></span>
                <span class="model-version-note">${summary.exact ? `${summary.exact} version-specific` : 'Exact version not specified'}${summary.related ? ` · ${summary.related} source-level` : ''}</span>
              </button>`;
            }).join('')}
          </div>
        </article>
      `).join('')}
    </div>
    <p class="model-browser-note">The index keeps all approved model records available in the advanced filters below. “Source-level” cases remain visible for discovery, but their detail panel preserves the original version uncertainty.</p>
  </section>
`;
