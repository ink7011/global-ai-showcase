const json = (url) => fetch(url).then((response) => {
  if (!response.ok) throw new Error(`Could not load ${url}`);
  return response.json();
});

export const loadData = async () => {
  const [projects, models, vendors, months] = await Promise.all([
    json('./data/projects.json'),
    json('./data/models.json'),
    json('./data/vendors.json'),
    json('./data/months.json')
  ]);
  const modelMap = new Map(models.map((model) => [model.id, model]));
  const vendorMap = new Map(vendors.map((vendor) => [vendor.id, vendor]));
  return {
    projects: projects.map((project) => ({
      ...project,
      modelRecord: modelMap.get(project.model_id),
      vendorRecord: vendorMap.get(project.vendor_id)
    })),
    models,
    vendors,
    months
  };
};

export const formatDate = (value) => new Intl.DateTimeFormat('en-US', {
  month: 'short', day: 'numeric', year: 'numeric'
}).format(new Date(`${value}T12:00:00`));

export const labelize = (value) => value?.split('-').map((part) => part[0]?.toUpperCase() + part.slice(1)).join(' ') ?? '';
