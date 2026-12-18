import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';

const BLOG_DIR = path.resolve('src/content/blog');
const BLOG_EN_DIR = path.resolve('src/content/blog-en');
const API_KEY = process.env.DEEPSEEK_API_KEY;
const API_URL = (process.env.TRANSLATE_API_URL || 'https://api.deepseek.com').replace(/\/+$/, '');
const MODEL = process.env.TRANSLATE_MODEL || 'deepseek-flash';
const CONCURRENCY = Number(process.env.TRANSLATE_CONCURRENCY || 4);

const args = process.argv.slice(2);
const onlySlug = args.find((a) => a.startsWith('--only='))?.split('=')[1];
const limit = Number(args.find((a) => a.startsWith('--limit='))?.split('=')[1] ?? 0);
const checkOnly = args.includes('--check');
const force = args.includes('--force');

if (!API_KEY) {
  console.error('Missing DEEPSEEK_API_KEY. Set it: $env:DEEPSEEK_API_KEY = "sk-..."  (do not commit it)');
  process.exit(1);
}

const SYSTEM = `You are a professional technical translator specializing in Bahasa Indonesia to English for a networking/security/homelab blog. Rules:
- Translate meaning accurately and idiomatically. Keep technical terms, protocol names, CLI commands, IP addresses, URLs, and code blocks EXACTLY as-is.
- Preserve all Markdown formatting exactly: headers, bold, italics, lists, tables, fenced code blocks, links, images.
- Do NOT translate anything inside code fences or inline code.
- The ENTIRE output must be 100% English. Never leave any Indonesian word in the output, and never add the original Indonesian term in parentheses.
- Use correct English grammar and natural collocations. For example, translate singular headings as singular ("Analogi Sederhana" -> "A Simple Analogy", not "Analogies").
- If a source heading or sentence includes an English term in parentheses like "Rekam DNS (DNS Records)", translate ONLY the Indonesian part inside and drop the redundant parentheses. Output "DNS Records", never "DNS Records (Rekam DNS)".
- Use proper English spelling and punctuation. Do not use em dashes.
- TITLE: a concise, natural English title.
- DESCRIPTION: a single sentence (15-25 words) that summarizes the article. It must be different from the title and read like a strong meta description.
- Output in exactly this format, then the article body:
  TITLE: <English title>
  DESCRIPTION: <English description>
  then a blank line, then the translated markdown body. No preamble, no commentary, no backticks around output.`;

async function callOllama(messages) {
  const res = await fetch(`${API_URL}/chat/completions`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${API_KEY}`,
    },
    body: JSON.stringify({
      model: MODEL,
      messages,
      stream: false,
      temperature: 0.2,
    }),
  });
  if (res.status === 429) return { rateLimited: true };
  if (!res.ok) throw new Error(`API HTTP ${res.status}: ${await res.text()}`);
  const data = await res.json();
  return { content: data.choices?.[0]?.message?.content ?? '' };
}

async function callOllamaWithRetry(messages, attempts = 6) {
  let lastErr;
  for (let i = 1; i <= attempts; i++) {
    const res = await callOllama(messages);
    if (res.rateLimited) {
      const wait = i * 15000;
      console.log(`  rate limited, retry ${i}/${attempts} after ${wait / 1000}s`);
      await new Promise((r) => setTimeout(r, wait));
      continue;
    }
    if (res.content !== undefined) return res.content;
    lastErr = new Error(res.message || 'unknown API error');
  }
  throw lastErr;
}

function sha256(text) {
  return crypto.createHash('sha256').update(text).digest('hex').slice(0, 16);
}

function parseFrontmatter(raw) {
  const m = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/);
  if (!m) return { fm: {}, body: raw };
  const fm = {};
  for (const line of m[1].split(/\r?\n/)) {
    const kv = line.match(/^(\w+):\s*(.*)$/);
    if (!kv) continue;
    let val = kv[2].trim();
    if (val.startsWith('[')) {
      try { val = JSON.parse(val.replace(/'/g, '"')); } catch { val = []; }
    } else if (val.startsWith('"') && val.endsWith('"')) {
      val = val.slice(1, -1);
    }
    fm[kv[1]] = val;
  }
  return { fm, body: m[2].trim() };
}

function quote(v) {
  if (typeof v === 'number' && Number.isFinite(v)) return String(v);
  if (Array.isArray(v)) return `[${v.map((x) => `"${String(x).replace(/"/g, '\\"')}"`).join(', ')}]`;
  return `"${String(v).replace(/"/g, '\\"')}"`;
}

function buildFrontmatter(fm) {
  const order = ['title', 'description', 'date', 'category', 'tags', 'image', 'author', 'updatedDate', 'series', 'seriesOrder', 'originalSlug', 'translatedAt', 'sourceHash'];
  const lines = ['---'];
  for (const key of order) {
    if (fm[key] === undefined) continue;
    lines.push(`${key}: ${quote(fm[key])}`);
  }
  lines.push('---');
  return lines.join('\n');
}

function parseOutput(text) {
  const lines = text.split(/\r?\n/);
  let title = '';
  let description = '';
  let titleIdx = -1;
  let descIdx = -1;
  for (let i = 0; i < lines.length; i++) {
    if (lines[i].startsWith('TITLE:')) {
      title = lines[i].slice(6).trim();
      if (titleIdx === -1) titleIdx = i;
    }
    if (lines[i].startsWith('DESCRIPTION:')) {
      description = lines[i].slice(12).trim();
      if (description) descIdx = i;
    }
  }
  let bodyStart = descIdx > -1 ? descIdx + 1 : (titleIdx > -1 ? titleIdx + 1 : 0);
  while (bodyStart < lines.length && lines[bodyStart].trim() === '') bodyStart++;
  if (/^body:$/i.test((lines[bodyStart] ?? '').trim())) bodyStart++;
  while (bodyStart < lines.length && lines[bodyStart].trim() === '') bodyStart++;
  if (!title) {
    const m = text.match(/^#{1,6}\s+(.+)$/m);
    title = m ? m[1].trim() : 'Untitled';
  }
  const body = lines.slice(bodyStart).join('\n').trim() || text.trim();
  return { title, description, body };
}

async function translate(article) {
  const { fm, body } = parseFrontmatter(article.src);
  const user = `Translate this blog article (title, description, and body) from Indonesian to English:\n\nTitle: ${fm.title}\n\nDescription: ${fm.description}\n\nBody:\n${body}`;
  const out = await callOllamaWithRetry([
    { role: 'system', content: SYSTEM },
    { role: 'user', content: user },
  ]);
  const parsed = parseOutput(out);
  if (!parsed.body) throw new Error(`Empty body from model for ${article.slug}`);
  return parsed;
}

function slugOf(file) {
  return path.basename(file, '.md');
}

async function main() {
  fs.mkdirSync(BLOG_EN_DIR, { recursive: true });
  const files = fs.readdirSync(BLOG_DIR).filter((f) => f.endsWith('.md')).sort();
  const jobs = [];
  const status = { upToDate: 0, translated: 0, failed: [] };

  for (const file of files) {
    const slug = slugOf(file);
    if (onlySlug && slug !== onlySlug) continue;
    const src = fs.readFileSync(path.join(BLOG_DIR, file), 'utf8');
    const hash = sha256(src);
    const outFile = path.join(BLOG_EN_DIR, file);
    let existingHash = null;
    if (fs.existsSync(outFile)) {
      const ex = parseFrontmatter(fs.readFileSync(outFile, 'utf8'));
      existingHash = ex.fm.sourceHash ?? null;
    }
    if (existingHash === hash && !force) {
      status.upToDate++;
      continue;
    }
    jobs.push({ slug, file, src, hash, outFile });
  }

  console.log(`=== translate-en ===`);
  console.log(`model: ${MODEL}`);
  console.log(`total source: ${files.length}`);
  console.log(`up-to-date (skip): ${status.upToDate}`);
  console.log(`to translate: ${jobs.length}`);
  if (limit > 0) {
    jobs.length = Math.min(jobs.length, limit);
    console.log(`(limited to ${limit})`);
  }
  if (checkOnly) { console.log('check mode: exiting'); return; }
  if (jobs.length === 0) { console.log('nothing to do'); return; }

  let started = 0;
  async function worker(pool, workerId) {
    for (let i = workerId; i < pool.length; i += CONCURRENCY) {
      const job = pool[i];
      started++;
      const t0 = Date.now();
      process.stdout.write(`[${workerId}] (${started}/${pool.length}) ${job.slug} ... `);
      try {
        const { title, description, body } = await translate(job);
        const srcFm = parseFrontmatter(job.src).fm;
        const newFm = {
          title,
          description: description || title,
          date: srcFm.date,
          category: srcFm.category,
          tags: srcFm.tags || [],
          image: srcFm.image,
          author: srcFm.author,
          updatedDate: srcFm.updatedDate,
          series: srcFm.series,
          seriesOrder: srcFm.seriesOrder,
          originalSlug: job.slug,
          translatedAt: new Date().toISOString().slice(0, 10),
          sourceHash: job.hash,
        };
        const out = `${buildFrontmatter(newFm)}\n\n${body}\n`;
        fs.writeFileSync(job.outFile, out);
        const secs = ((Date.now() - t0) / 1000).toFixed(0);
        console.log(`OK (${secs}s, ${body.length} chars)`);
        status.translated++;
      } catch (err) {
        console.log(`FAIL: ${err.stack || err.message}`);
        status.failed.push({ slug: job.slug, error: err.message });
      }
    }
  }

  const workers = Array.from({ length: CONCURRENCY }, (_, i) => worker(jobs, i));
  await Promise.all(workers);

  console.log('=== done ===');
  console.log(`translated: ${status.translated}`);
  console.log(`skipped (up-to-date): ${status.upToDate}`);
  console.log(`failed: ${status.failed.length}`);
  for (const f of status.failed) {
    console.log(`  FAIL ${f.slug}: ${f.error}`);
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});