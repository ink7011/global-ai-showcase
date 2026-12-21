import { readFile, writeFile } from 'node:fs/promises';

const projectPath = 'data/projects.json';
const projects = JSON.parse(await readFile(projectPath, 'utf8'));
const collectedAt = '2026-12-21';
const showcaseTypes = {
  '2026-12-astra-launch-film': 'model_created_work',
  '2026-12-astra-motion-sound': 'official_capability_demo',
  '2026-12-aftershock': 'third_party_application',
  '2026-12-slopwater': 'third_party_application',
  '2026-12-sutro-baths': 'third_party_application',
  '2026-12-crystal-palace': 'third_party_application',
  '2026-12-racing-game': 'third_party_application',
  '2026-12-cyberpunk-racer': 'third_party_application',
  '2026-12-unreal-city-preview': 'third_party_application',
  '2026-12-pause-dog': 'third_party_application',
  '2026-12-tokyo-station': 'third_party_application',
  '2026-12-helios-station': 'third_party_application',
  '2026-12-robotics-antigravity': 'official_capability_demo',
  '2026-12-qwen-agent': 'developer_tooling',
  '2026-12-deepseek-research-chat': 'third_party_application',
  '2026-12-glm-open-deep-research': 'third_party_application',
  '2026-12-kimi-code': 'developer_tooling',
  '2026-12-hunyuanworld-voyager': 'open_model_release',
  '2026-12-minimax-mini-agent': 'developer_tooling'
};
const developerIds = new Set([
  '2026-12-qwen-agent',
  '2026-12-deepseek-research-chat',
  '2026-12-glm-open-deep-research',
  '2026-12-kimi-code',
  '2026-12-minimax-mini-agent'
]);
const reproducibleIds = new Set(['2026-12-hunyuanworld-voyager']);
const partiallyDocumentedIds = new Set([
  '2026-12-helios-station',
  '2026-12-robotics-antigravity',
  '2026-12-qwen-agent',
  '2026-12-deepseek-research-chat',
  '2026-12-glm-open-deep-research',
  '2026-12-kimi-code',
  '2026-12-minimax-mini-agent'
]);

const platformFor = (url) => {
  if (!url) return null;
  if (url.includes('youtube.com')) return 'YouTube';
  if (url.includes('x.com') || url.includes('twimg.com')) return 'X';
  if (url.includes('storage.googleapis.com')) return 'Google Cloud';
  if (url.includes('github.com')) return 'GitHub';
  return 'External';
};

const availabilityFor = (project) => {
  if (project.demo_url) return 'live';
  if (project.video_url) return 'video_only';
  if (project.github_url || project.guide_url) return 'source_only';
  return 'unavailable';
};

const mediaTypesFor = (project) => {
  const types = project.cover_url ? ['image'] : [];
  if (project.video_url) types.push('video');
  if (project.demo_url) types.push('live_demo');
  if (project.github_url || project.guide_url) types.push('project_preview');
  return types;
};

for (const project of projects) {
  const eventDate = project.date;
  const isQwenPreviewUnavailable = project.id === '2026-12-qwen-agent';
  if (isQwenPreviewUnavailable) project.cover_url = null;
  const previewType = isQwenPreviewUnavailable
    ? 'unavailable'
    : project.demo_url
    ? 'live_demo'
    : project.video_url
      ? 'video'
      : project.github_url || project.guide_url
        ? 'project_preview'
        : project.cover_url
          ? 'image'
          : 'unavailable';
  const sourceIdentity = project.source_type === 'official'
    ? 'Official'
    : developerIds.has(project.id)
      ? 'Developer'
      : 'Creator';
  const attributionEvidence = project.source_type === 'official'
    ? 'official-confirmed'
    : developerIds.has(project.id)
      ? 'developer-reported'
      : 'creator-reported';
  project.showcase_type = showcaseTypes[project.id];
  project.source_identity = sourceIdentity;
  project.attribution_evidence = attributionEvidence;
  project.availability_status = availabilityFor(project);
  project.reproducibility = reproducibleIds.has(project.id)
    ? 'reproducible'
    : partiallyDocumentedIds.has(project.id)
      ? 'partially_documented'
      : project.source_type === 'official'
        ? 'not_reproducible'
        : 'unknown';
  project.event_date = eventDate;
  project.discovered_at = collectedAt;
  project.added_at = collectedAt;
  project.preview_type = previewType;
  project.media_types = mediaTypesFor(project);
  project.thumbnail = project.cover_url
    ? { type: 'image', url: project.cover_url, alt: `${project.title} — work preview` }
    : { type: 'unavailable', url: null, alt: 'Preview unavailable' };
  project.gallery = [];
  project.video = project.video_url
    ? { type: /\.gif(?:$|\?)/i.test(project.video_url) ? 'gif' : 'video', url: project.video_url, platform: platformFor(project.video_url), poster_url: project.cover_url, duration: null }
    : null;
  project.demo = project.demo_url
    ? { url: project.demo_url, status: 'live', checked_at: project.verified_at }
    : { url: null, status: 'not_available', checked_at: project.verified_at };
  project.technical_documentation_url = project.guide_url;
  project.paper_url = project.id === '2026-12-hunyuanworld-voyager' ? project.guide_url : null;
  project.media_source_url = project.cover_url || project.source_url;
  project.media_rights = 'source_linked';
  project.media_verified_at = project.verified_at;
}

await writeFile(projectPath, `${JSON.stringify(projects, null, 2)}\n`);
const manifest = projects.map((project) => ({
  id: project.id,
  title: project.title,
  preview_type: project.preview_type,
  media_types: project.media_types,
  thumbnail: project.thumbnail,
  gallery: project.gallery,
  video: project.video,
  demo: project.demo,
  media_source_url: project.media_source_url,
  media_rights: project.media_rights,
  media_verified_at: project.media_verified_at
}));
await writeFile('data/media-assets.json', `${JSON.stringify(manifest, null, 2)}\n`);
console.log(`Migrated ${projects.length} projects to V2 media and evidence fields.`);
