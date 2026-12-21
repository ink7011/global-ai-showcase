export const emptyFilters = () => ({
  month: '2026-12',
  model: 'all',
  vendor: 'all',
  region: 'all',
  capability: 'all',
  sourceType: 'all',
  playable: 'all',
  query: ''
});

export const filterProjects = (projects, filters) => projects.filter((project) => {
  const query = filters.query.trim().toLowerCase();
  const haystack = [project.title, project.description, project.model, project.vendor, project.country, ...project.capabilities].join(' ').toLowerCase();
  return (!filters.month || project.month === filters.month)
    && (filters.model === 'all' || project.model_id === filters.model)
    && (filters.vendor === 'all' || project.vendor_id === filters.vendor)
    && (filters.region === 'all' || project.vendorRecord?.region === filters.region || project.country.split(' / ').includes(filters.region))
    && (filters.capability === 'all' || project.capabilities.includes(filters.capability))
    && (filters.sourceType === 'all' || project.source_type === filters.sourceType)
    && (filters.playable === 'all' || (filters.playable === 'yes' ? Boolean(project.demo_url) : !project.demo_url))
    && (!query || haystack.includes(query));
});
