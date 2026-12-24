export const emptyFilters = () => ({
  month: '2026-12',
  model: 'all',
  vendor: 'all',
  region: 'all',
  capability: 'all',
  showcaseType: 'all',
  mediaType: 'all',
  sourceType: 'all',
  playable: 'all',
  featured: 'all',
  sort: 'latest',
  query: ''
});

export const filterProjects = (projects, filters) => projects.filter((project) => {
  const query = filters.query.trim().toLowerCase();
  const haystack = [project.title, project.description, project.model, project.vendor, project.country, ...project.capabilities].join(' ').toLowerCase();
  return (!filters.month || project.month === filters.month)
    && (filters.model === 'all' || project.model_id === filters.model || project.model_filter_ids?.includes(filters.model))
    && (filters.vendor === 'all' || project.vendor_id === filters.vendor)
    && (filters.region === 'all' || project.vendorRecord?.region === filters.region || project.country.split(' / ').includes(filters.region))
    && (filters.capability === 'all' || project.capabilities.includes(filters.capability))
    && (filters.showcaseType === 'all' || project.showcase_type === filters.showcaseType)
    && (filters.mediaType === 'all' || project.media_types.includes(filters.mediaType))
    && (filters.sourceType === 'all' || project.source_type === filters.sourceType)
    && (filters.playable === 'all' || (filters.playable === 'yes' ? Boolean(project.demo_url) : !project.demo_url))
    && (filters.featured === 'all' || (filters.featured === 'yes' ? project.featured : !project.featured))
    && (!query || haystack.includes(query));
});

export const sortProjects = (projects, filters) => [...projects].sort((first, second) => {
  if (first.preview_type === 'unavailable' && second.preview_type !== 'unavailable') return 1;
  if (second.preview_type === 'unavailable' && first.preview_type !== 'unavailable') return -1;
  if (filters.sort === 'latest' && first.edition_rank && second.edition_rank) return first.edition_rank - second.edition_rank;
  if (filters.sort === 'featured') return Number(second.featured) - Number(first.featured) || second.added_at.localeCompare(first.added_at);
  if (filters.sort === 'oldest') return first.event_date.localeCompare(second.event_date);
  return second.event_date.localeCompare(first.event_date) || second.added_at.localeCompare(first.added_at);
});
