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
const allowedEvidence = ['official-confirmed', 'creator-reported', 'developer-reported', 'third-party-reported', 'independently-verified', 'community-reported', 'unverified'];
const allowedCategories = ['coding-engineering', 'agentic-execution', '3d-physical-world', 'multimodal-reasoning', 'interactive-creation', 'scientific-technical'];
const allowedShowcaseTypes = ['model_created_work', 'third_party_application', 'official_capability_demo', 'developer_tooling', 'open_model_release'];
const allowedPreviewTypes = ['image', 'video', 'live_demo', 'project_preview', 'unavailable'];
const allowedAvailability = ['live', 'archived', 'video_only', 'source_only', 'unavailable'];
const allowedReproducibility = ['reproducible', 'partially_documented', 'not_reproducible', 'unknown'];
const requiredProjectFields = ['id', 'title', 'month', 'date', 'vendor_id', 'vendor', 'model_id', 'model', 'source_type', 'country', 'category', 'capabilities', 'description', 'model_contribution', 'toolchain', 'source_url', 'evidence_level', 'verification_status', 'featured', 'collected_at', 'verified_at'];

const vendors = await readJson('data/vendors.json');
const models = await readJson('data/models.json');
const projects = await readJson('data/projects.json');
const mediaAssets = await readJson('data/media-assets.json');
const editions = await readJson('data/model-editions.json');
const pendingVendors = await readJson('data/pending-vendors.json');
const modelSignals = await readJson('data/model-signals.json');
const modelCandidates = await readJson('data/model-case-candidates.json');
const months = await readJson('data/months.json');
const december = await readJson('showcases/2026-12/index.json');

if (vendors.length !== approvedVendors.length) fail(`Expected ${approvedVendors.length} vendors, got ${vendors.length}`);
if (!unique(vendors.map((vendor) => vendor.id))) fail('Vendor IDs are not unique');
if (!unique(vendors.map((vendor) => vendor.name))) fail('Vendor names are not unique');
for (const name of approvedVendors) if (!vendors.some((vendor) => vendor.name === name)) fail(`Missing approved vendor: ${name}`);
for (const pendingVendor of pendingVendors.vendors) if (!vendors.some((vendor) => vendor.id === pendingVendor.vendor_id)) fail(`Pending vendor is outside approved scope: ${pendingVendor.vendor_id}`);
if (pendingVendors.vendors.length + new Set(projects.map((project) => project.vendor_id)).size !== vendors.length) fail('Vendor coverage does not equal showcased plus pending vendor coverage');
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
const mediaIds = new Set(mediaAssets.map((asset) => asset.id));
if (!Array.isArray(editions) || editions.length === 0) fail('Model edition data is empty');
if (!modelSignals || !Array.isArray(modelSignals.signals)) fail('Model signal data is missing');
if (!modelCandidates || !Array.isArray(modelCandidates.candidates)) fail('Model case candidate data is missing');
for (const candidate of modelCandidates.candidates) {
  if (!vendors.some((vendor) => vendor.name === candidate.vendor)) fail(`Candidate vendor not approved: ${candidate.vendor}`);
  if (!isUrl(candidate.source_url)) fail(`Candidate source is invalid: ${candidate.vendor}`);
  if (!['candidate', 'promoted_to_archive'].includes(candidate.status)) fail(`Invalid candidate source status: ${candidate.vendor}`);
}
for (const signal of modelSignals.signals) {
  if (!vendors.some((vendor) => vendor.name === signal.vendor)) fail(`Model signal vendor not approved: ${signal.vendor}`);
  if (!Number.isInteger(signal.case_count) || signal.case_count < 0) fail(`Invalid model signal case count: ${signal.model_id}`);
  if (signal.edition_status === 'top10_published' && !editions.some((edition) => edition.model_id === signal.model_id && edition.cases.length === 10)) fail(`Published Top 10 must have a ten-case edition: ${signal.model_id}`);
}
if (new Set(modelSignals.signals.map((signal) => signal.vendor)).size !== vendors.length) fail('Model signals must cover every approved vendor');
const actualCaseCounts = Object.fromEntries(vendors.map((vendor) => [vendor.id, projects.filter((project) => project.vendor_id === vendor.id).length]));
for (const signal of modelSignals.signals) {
  const vendorId = vendors.find((vendor) => vendor.name === signal.vendor)?.id;
  if (vendorId && signal.case_count !== actualCaseCounts[vendorId]) fail(`Model signal case count mismatch: ${signal.vendor}`);
}
for (const edition of editions) {
  if (!edition.id || !edition.model_id || !Array.isArray(edition.cases)) fail(`Invalid model edition: ${edition.id ?? 'unknown'}`);
  if (!models.some((model) => model.id === edition.model_id && model.vendor_id === 'openai')) fail(`Edition model is not registered under the expected vendor: ${edition.id}`);
  if (edition.cases.length !== edition.case_count) fail(`Edition case count mismatch: ${edition.id}`);
  if (edition.case_count > 10) fail(`Model edition exceeds Top 10 limit: ${edition.id}`);
  if (!unique(edition.cases.map((item) => item.edition_rank))) fail(`Edition ranks are not unique: ${edition.id}`);
  if (!unique(edition.cases.map((item) => item.id))) fail(`Edition case IDs are not unique: ${edition.id}`);
  if (edition.cases.some((item, index) => item.edition_rank !== index + 1)) fail(`Edition ranks must be contiguous from 1 to 10: ${edition.id}`);
  if (edition.cases.some((item) => !item.source_url || !item.cover_url || !item.author || !item.model_contribution)) fail(`Edition case missing primary media/source/attribution: ${edition.id}`);
  for (const editionCase of edition.cases) {
    if (!/^https:\/\/x\.com\//.test(editionCase.source_url)) fail(`Edition case must link the original X post: ${editionCase.id}`);
    if (editionCase.availability_status === 'live' && !editionCase.demo_url) fail(`Live edition case is missing a demo: ${editionCase.id}`);
  }
}
if (!unique(mediaAssets.map((asset) => asset.id))) fail('Media manifest IDs are not unique');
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
  if (!allowedShowcaseTypes.includes(project.showcase_type)) fail(`Invalid showcase type: ${project.id}`);
  if (!allowedPreviewTypes.includes(project.preview_type)) fail(`Invalid preview type: ${project.id}`);
  if (!allowedAvailability.includes(project.availability_status)) fail(`Invalid availability status: ${project.id}`);
  if (!allowedReproducibility.includes(project.reproducibility)) fail(`Invalid reproducibility: ${project.id}`);
  if (!['Official', 'Creator', 'Developer', 'Researcher', 'Media', 'Community'].includes(project.source_identity)) fail(`Invalid source identity: ${project.id}`);
  if (!['official-confirmed', 'creator-reported', 'developer-reported', 'third-party-reported', 'independently-verified', 'community-reported', 'unverified'].includes(project.attribution_evidence)) fail(`Invalid attribution evidence: ${project.id}`);
  if (!mediaIds.has(project.id)) fail(`Missing media manifest record: ${project.id}`);
  for (const dateField of ['event_date', 'discovered_at', 'added_at', 'media_verified_at']) if (!/^\d{4}-\d{2}-\d{2}$/.test(project[dateField])) fail(`Invalid ${dateField}: ${project.id}`);
  if (project.preview_type === 'unavailable' && project.thumbnail?.url) fail(`Unavailable preview cannot have a thumbnail URL: ${project.id}`);
  if (project.preview_type !== 'unavailable' && !isUrl(project.cover_url)) fail(`Visual preview needs a cover URL: ${project.id}`);
  for (const field of ['demo_url', 'guide_url', 'github_url', 'video_url']) if (project[field] !== null && !isUrl(project[field])) fail(`Invalid ${field}: ${project.id}`);
}
for (const asset of mediaAssets) {
  const project = projects.find((candidate) => candidate.id === asset.id);
  if (!project) fail(`Media manifest references unknown project: ${asset.id}`);
  else if (asset.preview_type !== project.preview_type || asset.thumbnail?.url !== project.thumbnail?.url) fail(`Media manifest mismatch: ${asset.id}`);
}

const monthIds = new Set(months.map((month) => month.id));
for (const project of projects) if (!monthIds.has(project.month)) fail(`Project references unknown month: ${project.id}`);
if (december.month !== '2026-12') fail('December index has the wrong month');
if (!unique(december.project_ids)) fail('December project IDs are not unique');
for (const id of december.project_ids) if (!projectIds.has(id)) fail(`December index references unknown project: ${id}`);
if (december.project_ids.length !== projects.filter((project) => project.month === '2026-12').length) fail('December index does not match project data');
if (december.project_ids.length !== months.find((month) => month.id === '2026-12')?.project_count) fail('December month count does not match project data');
for (const edition of editions) {
  for (const editionCase of edition.cases) {
    if (projects.some((project) => project.id === editionCase.id) && edition.id === 'gpt-6-3-astra-top10') fail(`Edition case must not replace a monthly archive record: ${editionCase.id}`);
  }
}

const allText = JSON.stringify({ vendors, models, projects, months, december });
for (const term of excludedTerms) if (allText.toLowerCase().includes(term.toLowerCase())) fail(`Excluded term found in project data: ${term}`);

if (failures.length) {
  console.error(`Validation failed with ${failures.length} issue(s):`);
  failures.forEach((message) => console.error(`- ${message}`));
  process.exitCode = 1;
} else {
  const demos = projects.filter((project) => project.demo_url).length;
  const github = projects.filter((project) => project.github_url).length;
  const coverage = new Set(projects.map((project) => project.vendor_id)).size;
  console.log(`Validated ${vendors.length} approved vendors, ${coverage} showcase vendors, ${models.length} model families and ${projects.length} projects.`);
  console.log(`December 2026: ${demos} live demos, ${github} GitHub links, ${mediaAssets.length} media records.`);
}
