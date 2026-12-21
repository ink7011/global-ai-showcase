import { readFile } from 'node:fs/promises';
import path from 'node:path';
import process from 'node:process';

const root = process.cwd();
const readJson = async (file) => JSON.parse(await readFile(path.join(root, file), 'utf8'));
const failures = [];
const fail = (message) => failures.push(message);
const isUrl = (value) => typeof value === 'string' && /^https?:\/\/[^\s]+$/i.test(value);
const unique = (items) => new Set(items).size === items.length;

const approvedVendors = [
  'OpenAI', 'Google DeepMind', 'Anthropic', 'xAI', 'Meta', 'Mistral AI', 'Amazon', 'NVIDIA', 'Cohere',
  'DeepSeek', 'Alibaba', 'Z.ai', 'Moonshot AI', 'Tencent', 'MiniMax'
];
const excludedTerms = ['ByteDance', 'Seedance', 'StepFun', 'Baidu', 'ERNIE', 'Xiaomi', 'MiMo'];
const allowedEvidence = ['official-confirmed', 'creator-reported', 'independently-verified', 'community-reported'];
const allowedCategories = ['coding-engineering', 'agentic-execution', '3d-physical-world', 'multimodal-reasoning', 'interactive-creation', 'scientific-technical'];
const requiredProjectFields = ['id', 'title', 'month', 'date', 'vendor_id', 'vendor', 'model_id', 'model', 'source_type', 'country', 'category', 'capabilities', 'description', 'model_contribution', 'toolchain', 'source_url', 'evidence_level', 'verification_status', 'featured', 'collected_at', 'verified_at'];

const vendors = await readJson('data/vendors.json');
const models = await readJson('data/models.json');
const projects = await readJson('data/projects.json');
const months = await readJson('data/months.json');
const december = await readJson('showcases/2026-12/index.json');

if (vendors.length !== approvedVendors.length) fail(`Expected ${approvedVendors.length} vendors, got ${vendors.length}`);
if (!unique(vendors.map((vendor) => vendor.id))) fail('Vendor IDs are not unique');
if (!unique(vendors.map((vendor) => vendor.name))) fail('Vendor names are not unique');
for (const name of approvedVendors) if (!vendors.some((vendor) => vendor.name === name)) fail(`Missing approved vendor: ${name}`);
for (const vendor of vendors) {
  if (!isUrl(vendor.official_url)) fail(`Invalid vendor URL: ${vendor.id}`);
  if (!['International', 'China'].includes(vendor.region)) fail(`Invalid vendor region: ${vendor.id}`);
}

const vendorIds = new Set(vendors.map((vendor) => vendor.id));
const modelIds = new Set(models.map((model) => model.id));
if (!unique(models.map((model) => model.id))) fail('Model IDs are not unique');
for (const model of models) {
  if (!vendorIds.has(model.vendor_id)) fail(`Model references unknown vendor: ${model.id}`);
  if (!isUrl(model.official_model_url) || !isUrl(model.official_docs_url)) fail(`Model has invalid official URL: ${model.id}`);
  if (model.release_date !== null && !/^\d{4}-\d{2}-\d{2}$/.test(model.release_date)) fail(`Model has invalid release date: ${model.id}`);
}

const projectIds = new Set();
for (const project of projects) {
  for (const field of requiredProjectFields) if (!(field in project)) fail(`Missing ${field}: ${project.id ?? 'unknown project'}`);
  if (projectIds.has(project.id)) fail(`Duplicate project ID: ${project.id}`);
  projectIds.add(project.id);
  if (!modelIds.has(project.model_id)) fail(`Project references unknown model: ${project.id}`);
  if (!vendorIds.has(project.vendor_id)) fail(`Project references unknown vendor: ${project.id}`);
  if (project.vendor !== vendors.find((vendor) => vendor.id === project.vendor_id)?.name) fail(`Vendor label mismatch: ${project.id}`);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(project.date) || !/^\d{4}-\d{2}-\d{2}$/.test(project.collected_at) || !/^\d{4}-\d{2}-\d{2}$/.test(project.verified_at)) fail(`Invalid date field: ${project.id}`);
  if (!allowedCategories.includes(project.category)) fail(`Invalid category: ${project.id}`);
  if (!Array.isArray(project.capabilities) || project.capabilities.length === 0) fail(`Missing capabilities: ${project.id}`);
  if (!Array.isArray(project.toolchain)) fail(`Toolchain must be an array: ${project.id}`);
  if (!allowedEvidence.includes(project.evidence_level)) fail(`Invalid evidence level: ${project.id}`);
  if (!['official', 'third-party'].includes(project.source_type)) fail(`Invalid source type: ${project.id}`);
  if (!isUrl(project.source_url)) fail(`Invalid source URL: ${project.id}`);
  if (!isUrl(project.cover_url)) fail(`Every project needs a cover URL: ${project.id}`);
  for (const field of ['demo_url', 'guide_url', 'github_url', 'video_url']) if (project[field] !== null && !isUrl(project[field])) fail(`Invalid ${field}: ${project.id}`);
}

const monthIds = new Set(months.map((month) => month.id));
for (const project of projects) if (!monthIds.has(project.month)) fail(`Project references unknown month: ${project.id}`);
if (december.month !== '2026-12') fail('December index has the wrong month');
if (!unique(december.project_ids)) fail('December project IDs are not unique');
for (const id of december.project_ids) if (!projectIds.has(id)) fail(`December index references unknown project: ${id}`);
if (december.project_ids.length !== projects.filter((project) => project.month === '2026-12').length) fail('December index does not match project data');

const allText = JSON.stringify({ vendors, models, projects, months, december });
for (const term of excludedTerms) if (allText.toLowerCase().includes(term.toLowerCase())) fail(`Excluded term found in project data: ${term}`);

if (failures.length) {
  console.error(`Validation failed with ${failures.length} issue(s):`);
  failures.forEach((message) => console.error(`- ${message}`));
  process.exitCode = 1;
} else {
  const demos = projects.filter((project) => project.demo_url).length;
  const github = projects.filter((project) => project.github_url).length;
  console.log(`Validated ${vendors.length} vendors, ${models.length} model families and ${projects.length} projects.`);
  console.log(`December 2026: ${demos} live demos, ${github} GitHub links.`);
}
