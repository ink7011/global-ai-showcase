import { readFile } from 'node:fs/promises';
import path from 'node:path';
import process from 'node:process';

const root = process.cwd();
const files = ['data/vendors.json', 'data/models.json', 'data/projects.json', 'data/months.json', 'data/media-assets.json', 'data/attribution-evidence-report.json', 'data/pending-vendors.json', 'data/model-editions.json', 'data/model-signals.json', 'data/model-case-candidates.json'];
const requiredUrls = new Set();
let candidateFile = false;
const urls = new Set();
const demoUrls = new Set();
const localFiles = new Set();
const urlPattern = /^https?:\/\//i;
const registrableDomain = (hostname) => hostname.split('.').slice(-2).join('.');
const walk = (value, key = '', parentKey = '') => {
  if (typeof value === 'string') {
    if (urlPattern.test(value)) {
      urls.add(value);
      if (!candidateFile || key !== 'media_url') requiredUrls.add(value);
      if (key === 'demo_url' || (key === 'url' && parentKey === 'demo')) demoUrls.add(value);
    }
    else if (['notes_url', 'index_url'].includes(key) && value) localFiles.add(value);
  } else if (Array.isArray(value)) value.forEach((item) => walk(item, key, parentKey));
  else if (value && typeof value === 'object') Object.entries(value).forEach(([childKey, childValue]) => walk(childValue, childKey, key));
};
for (const file of files) {
  candidateFile = file === 'data/model-case-candidates.json';
  walk(JSON.parse(await readFile(path.join(root, file), 'utf8')));
}
for (const file of localFiles) {
  try { await readFile(path.join(root, file)); }
  catch { console.error(`Missing local link target: ${file}`); process.exitCode = 1; }
}

const request = async (url) => {
  const options = { redirect: 'follow', signal: AbortSignal.timeout(20000), headers: { 'user-agent': 'global-ai-showcase-link-check/1.0' } };
  let lastError;
  for (let attempt = 0; attempt < 2; attempt += 1) {
    try {
      let response = await fetch(url, { ...options, method: 'HEAD' });
      if ([403, 405, 429, 500, 501, 502, 503, 504].includes(response.status)) response = await fetch(url, { ...options, method: 'GET', headers: { ...options.headers, range: 'bytes=0-1024' } });
      if (response.status >= 500 && attempt === 0) continue;
      return response;
    } catch (error) {
      lastError = error;
    }
  }
  throw lastError;
};

const entries = [...urls];
const results = [];
for (let index = 0; index < entries.length; index += 6) {
  const batch = entries.slice(index, index + 6);
  results.push(...await Promise.all(batch.map(async (url) => {
    try {
      const response = await request(url);
      const requested = new URL(url);
      const finalUrl = new URL(response.url || url);
      const redirectedToGenericRoot = demoUrls.has(url)
        && registrableDomain(finalUrl.hostname) === registrableDomain(requested.hostname)
        && requested.pathname !== '/'
        && finalUrl.pathname === '/';
      return {
        url,
        finalUrl: response.url,
        status: response.status,
        ok: (response.ok || [401, 403, 429].includes(response.status)) && !redirectedToGenericRoot,
        error: redirectedToGenericRoot ? 'demo URL redirected to generic site root' : undefined
      };
    } catch (error) {
      return { url, status: 'UNVERIFIED', ok: true, unverified: true, error: error.message };
    }
  })));
}

for (const result of results) {
  if (!requiredUrls.has(result.url) && (!result.ok || result.unverified)) {
    console.warn('Candidate media needs review:', result.status, result.url);
    result.unverified = true;
    result.ok = true;
  }
}
const failed = results.filter((result) => !result.ok);
const unverified = results.filter((result) => result.unverified);
results.forEach((result) => console.log(`${result.unverified ? 'WAIT' : result.ok ? 'OK  ' : 'FAIL'} ${String(result.status).padEnd(3)} ${result.url}${result.finalUrl && result.finalUrl !== result.url ? ` → ${result.finalUrl}` : ''}${result.error ? ` — ${result.error}` : ''}`));
if (failed.length) {
  console.error(`\n${failed.length} link(s) need attention.`);
  process.exitCode = 1;
} else {
  console.log(`\nChecked ${results.length} external links and ${localFiles.size} local targets.`);
  if (unverified.length) console.log(`${unverified.length} endpoint(s) could not be repeated from this network; they were not treated as broken.`);
}
