const pendingNamePattern = /(?:latest version verification pending|family version verification pending)/i;
const unspecifiedNamePattern = /exact (?:model|version) not specified/i;

export const displayModelName = (model) => model.name
  .replace(/\s*\(family\)/gi, '')
  .replace(pendingNamePattern, 'version pending')
  .replace(/\s*\(exact model not specified in recipe\)/i, ' · version not specified in source')
  .replace(/\s*\(exact version not specified in notebook\)/i, ' · version not specified in source');

export const cleanModelLabel = (value) => displayModelName({ name: value ?? '' });

export const isFallbackModel = (model) => !model.release_date || pendingNamePattern.test(model.name) || unspecifiedNamePattern.test(model.name);

const byLatestRelease = (first, second) => {
  if (first.release_date && second.release_date) return second.release_date.localeCompare(first.release_date);
  if (first.release_date) return -1;
  if (second.release_date) return 1;
  return 0;
};

export const latestModelsByVendor = (vendors, models) => vendors.map((vendor) => {
  const vendorModels = models.filter((model) => model.vendor_id === vendor.id).sort(byLatestRelease);
  const datedModels = vendorModels.filter((model) => !isFallbackModel(model));
  const candidates = datedModels.length ? datedModels : vendorModels;
  return { vendor, models: candidates.slice(0, 2) };
});

export const relatedModelProjects = (projects, models, modelId) => {
  const model = models.find((item) => item.id === modelId);
  if (!model) return [];
  const related = projects.filter((project) => project.vendor_id === model.vendor_id && (project.model_id === modelId || project.model_filter_ids?.includes(modelId) || modelFilterIdsForProject(project, models).includes(modelId)));
  const seen = new Set();
  return related.map((project) => ({
    ...project,
    model_match: !isFallbackModel(model) && (normalized(project.model || '').includes(normalized(model.name)) || normalized(project.model || '').includes(normalized(model.version || model.name))) ? 'exact' : 'source-level'
  }))
    .filter((project) => !seen.has(project.id) && seen.add(project.id));
};

export const modelCaseSummary = (projects, models, model) => {
  const relatedProjects = relatedModelProjects(projects, models, model.id);
  const exact = relatedProjects.filter((project) => project.model_match === 'exact').length;
  const related = relatedProjects.filter((project) => project.model_match === 'source-level').length;
  return { exact, related, total: exact + related };
};

const normalized = (value) => value.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();

export const modelFilterIdsForProject = (project, models) => {
  const sourceModel = models.find((model) => model.id === project.model_id);
  if (!sourceModel) return [project.model_id];
  const ids = new Set([project.model_id]);
  const projectModel = normalized(project.model || '');
  const concreteModels = models.filter((model) => model.vendor_id === sourceModel.vendor_id && !isFallbackModel(model));
  const explicitMatches = concreteModels.filter((model) => {
    const name = normalized(model.name);
    const version = normalized(model.version || model.name);
    return projectModel.includes(name) || projectModel.includes(version);
  });
  if (explicitMatches.length) explicitMatches.forEach((model) => ids.add(model.id));
  else if (isFallbackModel(sourceModel)) concreteModels.forEach((model) => ids.add(model.id));
  return [...ids];
};
