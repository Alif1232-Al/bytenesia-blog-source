const fs = require('fs');
const path = require('path');

const DIST = 'dist';

if (!fs.existsSync(DIST)) {
  console.log('GAGAL: dist/ belum ada, jalankan npm run build dulu');
  process.exit(1);
}

function resolve(urlPath) {
  const clean = urlPath.split('#')[0].split('?')[0];
  if (clean === '' || clean === '/') return path.join(DIST, 'index.html');
  const rel = decodeURIComponent(clean).replace(/^\/+/, '');
  const asIndex = path.join(DIST, rel, 'index.html');
  if (fs.existsSync(asIndex)) return asIndex;
  const asFile = path.join(DIST, rel);
  if (fs.existsSync(asFile) && fs.statSync(asFile).isFile()) return asFile;
  if (fs.existsSync(asFile) && fs.statSync(asFile).isDirectory()) return asIndex;
  return null;
}

const htmlFiles = [];
(function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full);
    else if (entry.name.endsWith('.html')) htmlFiles.push(full);
  }
})(DIST);

const broken = new Map();

function note(file, url, kind) {
  if (!url.startsWith('/')) return;
  if (/^\/(rss|feed)\b/.test(url)) return;
  if (resolve(url) !== null) return;
  const key = url;
  if (!broken.has(key)) broken.set(key, []);
  broken.get(key).push(`${path.relative(DIST, file)} (${kind})`);
}

for (const file of htmlFiles) {
  const html = fs.readFileSync(file, 'utf8');
  for (const m of html.matchAll(/(?:href|src)="(\/[^"]*)"/g)) {
    note(file, m[1], 'link');
  }
  for (const m of html.matchAll(/<link[^>]+href="(\/[^"]*)"/g)) {
    note(file, m[1], 'canonical/alternate');
  }
}

const sitemapFiles = fs
  .readdirSync(DIST)
  .filter((f) => /^sitemap.*\.xml$/.test(f));
let sitemapUrls = 0;
for (const sm of sitemapFiles) {
  const xml = fs.readFileSync(path.join(DIST, sm), 'utf8');
  for (const m of xml.matchAll(/<loc>([^<]+)<\/loc>/g)) {
    const u = m[1].replace(/^https?:\/\/[^/]+/, '');
    sitemapUrls += 1;
    note(path.join(DIST, sm), u, 'sitemap');
  }
}

if (broken.size > 0) {
  console.log(`LINK MATI: ${broken.size} URL tidak punya berkas di dist\n`);
  for (const [url, sources] of broken) {
    console.log(`  ${url}`);
    for (const s of sources.slice(0, 4)) console.log(`      <- ${s}`);
    if (sources.length > 4) console.log(`      <- ...dan ${sources.length - 4} lagi`);
  }
  process.exit(1);
}

console.log(
  `check:links OK, ${htmlFiles.length} halaman, ${sitemapUrls} URL sitemap, semua link internal resolve`,
);
