const fs = require('fs');
const path = require('path');

const roots = ['src', 'scripts'];
const exts = new Set(['.astro', '.ts', '.js', '.cjs', '.md', '.mdx']);
const files = [];

function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (entry.name === 'node_modules' || entry.name.startsWith('.')) continue;
      walk(full);
    } else if (exts.has(path.extname(entry.name))) {
      files.push(full);
    }
  }
}
for (const r of roots) if (fs.existsSync(r)) walk(r);

const suspect = /[\u3000-\u303f\u4e00-\u9fff\u3040-\u30ff\uac00-\ud7af\uff00-\uffef]/;
let hits = 0;

for (const file of files) {
  const text = fs.readFileSync(file, 'utf8');
  const lines = text.split('\n');
  lines.forEach((line, i) => {
    const chars = [...line];
    const bad = [];
    chars.forEach((ch, idx) => {
      if (suspect.test(ch)) bad.push({ ch, idx, cp: ch.codePointAt(0) });
    });
    if (bad.length) {
      hits += 1;
      console.log(`\n${file}:${i + 1}`);
      for (const b of bad) {
        const before = line.slice(Math.max(0, b.idx - 30), b.idx);
        const after = line.slice(b.idx, b.idx + 30);
        console.log(`  U+${b.cp.toString(16).toUpperCase().padStart(4, '0')}  "${before}[${b.ch}]${after}"`);
      }
    }
  });
}

console.log(`\ntotal baris terdampak: ${hits}`);
if (hits > 0) {
  console.log('GAGAL: ada karakter asing di copy. ganti dengan bahasa Indonesia atau Inggris.');
  process.exit(1);
}
