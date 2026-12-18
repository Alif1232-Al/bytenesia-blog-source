const fs = require('fs');

const targets = [
  { file: 'dist/tools/kalkulator-subnet/index.html', lang: 'id', slug: '/tools/kalkulator-subnet/' },
  { file: 'dist/en/tools/kalkulator-subnet/index.html', lang: 'en', slug: '/en/tools/kalkulator-subnet/' },
];

const required = [
  'network', 'broadcast', 'netmask', 'wildcard', 'firstHost', 'lastHost',
  'usable', 'total', 'scope', 'classLabel', 'binary', 'resultFor', 'copy',
  'copied', 'splitSummary', 'subnets', 'borrowBits', 'totalHosts',
];
const requiredErr = [
  'EMPTY', 'IP_FORMAT', 'CIDR_FORMAT', 'PREFIX_MISSING', 'PREFIX_FORMAT',
  'PREFIX_RANGE', 'MASK_FORMAT', 'MASK_OCTET', 'MASK_RANGE',
  'MASK_CONTIGUOUS', 'COUNT_MIN', 'COUNT_MAX', 'NOT_ENOUGH_BITS',
  'DECIMAL_FORMAT', 'DECIMAL_RANGE',
];
const requiredScope = [
  'private', 'public', 'loopback', 'link-local', 'cgnat', 'multicast', 'reserved',
];

const CJK = /[\u4e00-\u9fff\u3040-\u30ff\uac00-\ud7af]/;

function unescapeAttr(s) {
  return s
    .replace(/&#34;/g, '"')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&apos;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&amp;/g, '&');
}

let totalFail = 0;

for (const target of targets) {
  const label = `[${target.lang}] ${target.slug}`;
  const fail = (msg) => {
    console.log(`FAIL ${label}: ${msg}`);
    totalFail += 1;
  };

  if (!fs.existsSync(target.file)) {
    fail('halaman tidak ada di dist, jalankan npm run build');
    continue;
  }

  const html = fs.readFileSync(target.file, 'utf8');

  const m = html.match(/data-messages="([^"]*)"/);
  if (!m) {
    fail('data-messages tidak ada, komponen tidak dirender');
    continue;
  }

  const decoded = unescapeAttr(m[1]);
  let bundle;
  try {
    bundle = JSON.parse(decoded);
  } catch (e) {
    fail(`JSON tidak valid, JSON.parse akan error di browser -> ${e.message}`);
    continue;
  }

  const declaredLang = (html.match(/data-lang="([^"]+)"/) || [])[1];
  if (declaredLang !== target.lang) {
    fail(`data-lang "${declaredLang}" tidak cocok dengan route ${target.lang}`);
  }

  for (const key of required) {
    if (typeof bundle[key] !== 'string' || !bundle[key].trim()) {
      fail(`label "${key}" hilang atau kosong, UI akan tampil "undefined"`);
    }
  }
  for (const key of requiredErr) {
    if (typeof bundle.invalid?.[key] !== 'string' || !bundle.invalid[key].trim()) {
      fail(`pesan error "${key}" hilang, validasi akan menampilkan kode key apa adanya`);
    }
  }
  for (const key of requiredScope) {
    if (typeof bundle.scopeValue?.[key] !== 'string' || !bundle.scopeValue[key].trim()) {
      fail(`scopeValue "${key}" hilang`);
    }
  }

  const other = target.lang === 'id' ? 'en' : 'id';
  if (bundle[other] || bundle.invalid?.[other]) {
    fail(`halaman monolingual ikut mengirim copy bahasa ${other}, buang`);
  }

  if (CJK.test(decoded)) {
    const frag = decoded.match(/.{0,20}[\u4e00-\u9fff].{0,20}/) || [];
    fail(`masih ada karakter CJK di UI copy -> ${frag[0]}`);
  }

  if (!html.includes('data-subnet-tool')) {
    fail('root data-subnet-tool hilang, skrip tidak akan jalan');
  }
  if (!/<script/.test(html)) {
    fail('tag script tidak ikut ter-render');
  }
  if (target.lang === 'id' && !html.includes('subnetting-manual-tanpa-kalkulator')) {
    fail('internal link ke artikel manual hilang');
  }
  if (target.lang === 'en' && !html.includes('/en/blog/subnetting-manual-tanpa-kalkulator/')) {
    fail('internal link ke artikel manual EN hilang');
  }
  if (!/hreflang="en"/.test(html) || !/hreflang="id"/.test(html) || !/hreflang="x-default"/.test(html)) {
    fail('hreflang id/en/x-default tidak lengkap');
  }
  if (totalFail === 0) {
    console.log(`OK   ${label}: ${required.length} label, ${requiredErr.length} pesan error, ${requiredScope.length} scope, tanpa CJK, tanpa copy bahasa lain`);
  }
}

if (totalFail > 0) {
  console.log(`\n${totalFail} pemeriksaan gagal`);
  process.exit(1);
}
console.log(`\nSemua ${targets.length} halaman tool lolos pemeriksaan markup`);
