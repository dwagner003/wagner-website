// Checks the built JavaScript against two limits:
// - homepage: the scripts dist/index.html loads up front (entry + modulepreloads), which is
//   what every visitor downloads before the page works.
// - total: every JS file in dist/assets, including lazily loaded chunks such as the camping
//   page's Leaflet map and Supabase client, as a looser backstop.
// Run after `npm run build`. Writes a table to the GitHub step summary when run in Actions.
import { appendFileSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

const HOMEPAGE_LIMIT_KB = 400;
const TOTAL_LIMIT_KB = 900;

const dist = 'dist';
const html = readFileSync(join(dist, 'index.html'), 'utf8');
const sizeKb = (file) => statSync(join(dist, file)).size / 1024;

const homepageFiles = [
  ...new Set(
    [...html.matchAll(/<(?:script|link)\b[^>]*(?:src|href)="\/(assets\/[^"]+\.js)"/g)].map(
      (m) => m[1]
    )
  ),
];
const allFiles = readdirSync(join(dist, 'assets'))
  .filter((f) => f.endsWith('.js'))
  .map((f) => `assets/${f}`);

const homepageKb = Math.round(homepageFiles.reduce((sum, f) => sum + sizeKb(f), 0));
const totalKb = Math.round(allFiles.reduce((sum, f) => sum + sizeKb(f), 0));

const rows = [
  ['Homepage JS', homepageKb, HOMEPAGE_LIMIT_KB],
  ['Total JS (incl. lazy chunks)', totalKb, TOTAL_LIMIT_KB],
];

if (process.env.GITHUB_STEP_SUMMARY) {
  const table = [
    '## Bundle Size Report',
    '| Measure | Size | Limit |',
    '|---------|------|-------|',
    ...rows.map(([name, size, limit]) => `| ${name} | ${size}KB | ${limit}KB |`),
    '',
  ].join('\n');
  appendFileSync(process.env.GITHUB_STEP_SUMMARY, table);
}

let failed = homepageFiles.length === 0;
if (failed) console.error('❌ No scripts found in dist/index.html. Did the build run?');

for (const [name, size, limit] of rows) {
  if (size > limit) {
    failed = true;
    console.error(`❌ ${name}: ${size}KB exceeds the ${limit}KB limit`);
  } else {
    console.log(`   ${name}: ${size}KB (limit: ${limit}KB)`);
  }
}

process.exit(failed ? 1 : 0);
