import assert from 'node:assert/strict';
import { emptyFilters, filterProjects, sortProjects } from '../src/utils/filters.js';
import { readFile } from 'node:fs/promises';

const vendors = JSON.parse(await readFile('data/vendors.json', 'utf8'));
const projects = JSON.parse(await readFile('data/projects.json', 'utf8'));
const editions = JSON.parse(await readFile('data/model-editions.json', 'utf8'));

const vendorMap = new Map(vendors.map((vendor) => [vendor.id, vendor]));
const records = projects.map((project) => ({ ...project, vendorRecord: vendorMap.get(project.vendor_id) }));
const base = emptyFilters();
const januaryRecord = { ...records[0], id: '2027-01-fixture', month: '2027-01' };
assert.equal(filterProjects(records, base).length, 19, 'default filters include every December project');
assert.equal(filterProjects([...records, januaryRecord], { ...base, month: '2027-01' }).length, 1, 'month filter works');
assert.equal(filterProjects(records, { ...base, showcaseType: 'developer_tooling' }).length, 3, 'showcase type filter works');
assert.equal(filterProjects(records, { ...base, mediaType: 'live_demo' }).length, 4, 'media type filter works');
assert.equal(filterProjects(records, { ...base, region: 'China' }).length, 6, 'region filter works');
assert.equal(filterProjects(records, { ...base, vendor: 'openai', capability: '3d-scene-construction' }).length, 4, 'combined vendor/capability filter works');
assert.equal(filterProjects(records, { ...base, sourceType: 'official', playable: 'yes' }).length, 1, 'source/demo combination works');
assert.equal(filterProjects(records, { ...base, query: 'not-a-real-project' }).length, 0, 'empty state query works');
assert.equal(sortProjects(records, { ...base, sort: 'oldest' })[0].event_date, '2025-08-07', 'oldest sort uses event date, not ingest date');
assert.notEqual(sortProjects(records, base)[0].preview_type, 'unavailable', 'preview-unavailable records stay after visual records in the default gallery');
const editionRecords = projects.slice(0, 2).map((project, index) => ({ ...records[0], id: `edition-${index}`, edition_rank: index === 0 ? 2 : 1, preview_type: 'video' }));
assert.equal(sortProjects(editionRecords, base)[0].edition_rank, 1, 'model edition defaults to source rank order');
assert.equal(editions[0].cases.length, 10, 'lead model edition is exactly a Top 10');
assert.ok(editions[0].cases.every((item, index) => item.edition_rank === index + 1 && item.source_url && item.cover_url), 'edition rank, source and cover are present');
assert.equal(filterProjects(editionRecords, { ...base, model: 'gemini-helium' }).length, 0, 'archive model filter remains effective when explicitly used on edition records');
console.log('Filter tests passed: defaults, month, showcase type, media type, region, combined filters, empty state and date sort.');
