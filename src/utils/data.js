import { modelFilterIdsForProject } from './models.js';

const json = (url) => fetch(url).then((response) => {
  if (!response.ok) throw new Error(`Could not load ${url}`);
  return response.json();
});

export const loadData = async () => {
  const [projects, models, vendors, months, editions, pendingVendors, modelSignals, modelCandidates] = await Promise.all([
    json('./data/projects.json'),
    json('./data/models.json'),
    json('./data/vendors.json'),
    json('./data/months.json'),
    json('./data/model-editions.json'),
    json('./data/pending-vendors.json'),
    json('./data/model-signals.json'),
    json('./data/model-case-candidates.json')
  ]);
  const modelMap = new Map(models.map((model) => [model.id, model]));
  const vendorMap = new Map(vendors.map((vendor) => [vendor.id, vendor]));
  return {
    projects: projects.map((project) => ({
      ...project,
      modelRecord: modelMap.get(project.model_id),
      vendorRecord: vendorMap.get(project.vendor_id),
      model_filter_ids: modelFilterIdsForProject(project, models)
    })),
    models,
    vendors,
    months,
    editions,
    pendingVendors,
    modelSignals,
    modelCandidates
  };
};

export const formatDate = (value) => new Intl.DateTimeFormat('en-US', {
  month: 'short', day: 'numeric', year: 'numeric'
}).format(new Date(`${value}T12:00:00`));

export const labelize = (value) => value?.split('-').map((part) => part[0]?.toUpperCase() + part.slice(1)).join(' ') ?? '';

export const showcaseLabels = {
  model_created_work: 'Model-created work',
  third_party_application: 'Third-party application',
  official_capability_demo: 'Official capability demo',
  developer_tooling: 'Developer tooling',
  open_model_release: 'Open model release'
};

export const mediaLabels = {
  image: 'Image',
  video: 'Video',
  live_demo: 'Live demo',
  project_preview: 'Project preview',
  unavailable: 'Preview unavailable'
};

export const evidenceLabels = {
  'official-confirmed': 'Official confirmed',
  'creator-reported': 'Creator reported',
  'developer-reported': 'Developer reported',
  'third-party-reported': 'Third-party reported',
  unverified: 'Unverified'
};

export const signalStatusLabels = {
  top10_published: 'Top 10 published',
  officially_observed: 'Officially observed',
  version_needs_verification: 'Version needs verification',
  older_observed_version: 'Older observed version',
  sample_incomplete: 'Sample incomplete'
};
