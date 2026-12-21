import { labelize } from '../utils/data.js';

export const CapabilityFilter = (projects, selected) => {
  const capabilities = [...new Set(projects.flatMap((project) => project.capabilities))].sort();
  return `<label class="filter-field"><span>Capability</span><select data-filter="capability"><option value="all">All capabilities</option>${capabilities.map((capability) => `<option value="${capability}" ${capability === selected ? 'selected' : ''}>${labelize(capability)}</option>`).join('')}</select></label>`;
};
