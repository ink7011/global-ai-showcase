import { readFile, writeFile } from 'node:fs/promises';

const projects = JSON.parse(await readFile('data/projects.json', 'utf8'));
const vendors = JSON.parse(await readFile('data/vendors.json', 'utf8'));
const byVendor = Object.fromEntries(vendors.map((vendor) => [vendor.name, 0]));
for (const project of projects) byVendor[project.vendor] += 1;
const rows = projects.map((project) => ({
  id: project.id,
  title: project.title,
  event_date: project.event_date,
  discovered_at: project.discovered_at,
  added_at: project.added_at,
  showcase_type: project.showcase_type,
  preview_type: project.preview_type,
  media_verified: project.media_verified_at,
  attribution_evidence: project.attribution_evidence,
  availability_status: project.availability_status,
  reproducibility: project.reproducibility,
  source_url: project.source_url,
  media_source_url: project.media_source_url,
  notes: project.preview_type === 'unavailable' ? 'Preview unavailable; source record retained.' : 'Media URL checked by link checker. Source association is recorded; no independent reproduction or rights clearance is implied.'
}));
const tableRows = rows.map((row) => `| ${row.title.replaceAll('|', '\\|')} | ${row.showcase_type} | ${row.preview_type} | ${row.attribution_evidence} | ${row.availability_status} | ${row.reproducibility} |`).join('\n');
const vendorRows = Object.entries(byVendor).map(([vendor, count]) => `| ${vendor} | ${count} |`).join('\n');
const detailedRows = rows.map((row) => `### ${row.id}\n\n- Event: ${row.event_date}\n- Discovered: ${row.discovered_at}\n- Added: ${row.added_at}\n- Showcase type: ${row.showcase_type}\n- Preview type: ${row.preview_type}\n- Attribution: ${row.attribution_evidence}\n- Availability: ${row.availability_status}\n- Reproducibility: ${row.reproducibility}\n- Original source: ${row.source_url}\n- Media source: ${row.media_source_url}\n- Review note: ${row.notes}`).join('\n\n');
const report = [
  '# V2 Media & Evidence Audit',
  '',
  'Generated: 2026-12-21',
  '',
  '## Coverage',
  '',
  `- Approved vendor coverage: ${vendors.length}`,
  `- Vendors with showcase cases: ${Object.values(byVendor).filter(Boolean).length}`,
  `- Case count: ${projects.length}`,
  `- Cases with image thumbnails: ${projects.filter((project) => Boolean(project.thumbnail?.url)).length}`,
  `- Video previews: ${projects.filter((project) => project.preview_type === 'video').length}`,
  `- Live demo previews: ${projects.filter((project) => project.preview_type === 'live_demo').length}`,
  `- Project previews: ${projects.filter((project) => project.preview_type === 'project_preview').length}`,
  `- Preview unavailable: ${projects.filter((project) => project.preview_type === 'unavailable').length}`,
  '',
  '## Vendor Coverage',
  '',
  '| Vendor | Cases |',
  '| --- | ---: |',
  vendorRows,
  '',
  '## Case Audit',
  '',
  '| Case | Showcase type | Preview | Attribution | Availability | Reproducibility |',
  '| --- | --- | --- | --- | --- | --- |',
  tableRows,
  '',
  '## Notes',
  '',
  '- `event_date`, `discovered_at` and `added_at` are separate fields.',
  '- `official-confirmed` is reserved for official sources; creator and developer accounts remain explicitly attributed.',
  '- Third-party media is linked to its source and is not re-hosted by this repository.',
  '- Qwen-Agent has no qualifying work preview in the current evidence set, so it is marked `Preview unavailable` rather than using a vendor logo.',
  '',
  '## Per-case Review',
  '',
  detailedRows
].join('\n');
await writeFile('showcases/2026-12/V2-AUDIT.md', `${report}\n`);
await writeFile('data/attribution-evidence-report.json', `${JSON.stringify({ generated_at: '2026-12-21', cases: rows }, null, 2)}\n`);
console.log(`Wrote V2 audit for ${projects.length} cases.`);
