#!/usr/bin/env node
/**
 * INDEX.md generator (English edition) — LLM Chronicle
 *
 * Rebuilds en/INDEX.md from the English mirror under en/:
 *   en/annals/**\/*_EN.md
 *   en/biographies/{companies,families,models}/*_EN.md
 *   en/treatises/*_EN.md  en/commentary/*_EN.md  en/tables/*_EN.md
 *
 * Pure Node.js, zero dependencies, byte-stable output for a given --date.
 *
 * Entries that exist in the Chinese source (编年/纪传/志/论/表) but have no
 * English file yet are still listed, marked with a dagger (†), with the
 * Chinese title as a placeholder so the index stays complete.
 *
 * Usage:
 *   node tools/gen_index_en.js
 *   node tools/gen_index_en.js --date 2026-12-24
 *   node tools/gen_index_en.js --check        # exit 1 when en/INDEX.md is stale
 */

const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const EN = path.join(ROOT, 'en');
const INDEX_PATH = path.join(EN, 'INDEX.md');

function parseArgs(argv) {
  let date = null;
  let check = false;
  for (let i = 0; i < argv.length; i += 1) {
    const a = argv[i];
    if (a === '--check') {
      check = true;
    } else if (a === '--date') {
      date = argv[i + 1];
      i += 1;
    } else if (a.startsWith('--date=')) {
      date = a.slice('--date='.length);
    } else {
      throw new Error(`Unknown argument: ${a}`);
    }
  }
  if (!date) {
    const now = new Date();
    const pad = (n) => String(n).padStart(2, '0');
    date = `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
  }
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) {
    throw new Error(`Invalid --date: ${date}`);
  }
  return { date, check };
}

function walk(dir) {
  const out = [];
  if (!fs.existsSync(dir)) return out;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name === '.parts') continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      out.push(...walk(full));
    } else if (entry.name.endsWith('.md')) {
      out.push(full);
    }
  }
  return out;
}

function isSourceEntry(file) {
  const base = path.basename(file);
  return base !== '_模板.md' && !base.startsWith('_');
}

function slugOf(enFile) {
  return path.basename(enFile).replace(/_EN\.md$/, '');
}

function stripMarkup(s) {
  return s
    .replace(/^\*\*|\*\*$/g, '')
    .replace(/^[*_`]+|[*_`]+$/g, '')
    .replace(/[《》]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

function headTitle(text) {
  const lines = text.split(/\r?\n/);
  return { h1: lines.find((l) => /^# \S/.test(l)), h2: lines.find((l) => /^## \S/.test(l)) };
}

/** First `# ` heading, falling back to the first `## ` or the file name. */
function extractTitle(text, fallback) {
  const { h1, h2 } = headTitle(text);
  let t = h1 ? h1.replace(/^# /, '').trim() : '';
  // Annals: H1 is only the month label ("July 2026") — the real title is the first ##.
  if (!t || /^[A-Z][a-z]+ \d{4}$/.test(t) || /^\d{4}年\d{1,2}月$/.test(t)) {
    t = h2 ? h2.replace(/^## /, '').trim() : '';
  }
  if (!t) t = fallback || '';
  return stripMarkup(t);
}

const QUOTE_RE = /"([^"]+)"|“([^”]+)”/g;

function cleanRef(s) {
  let v = stripMarkup(s);
  v = v.replace(/^[,\s]+|[,\s.]+$/g, '');
  v = v.replace(/^(?:see|see also)\s+/i, '');
  return v.trim();
}

function parseRefSegment(seg) {
  const out = [];
  for (const m of seg.matchAll(/\[([^\]]+)\]\([^)]*\)/g)) {
    out.push(m[1]);
  }
  let rest = seg.replace(/\[[^\]]+\]\([^)]*\)/g, ' ');
  for (const m of rest.matchAll(/\*([^*]+)\*/g)) out.push(m[1]);
  // Quoted titles inside italics are part of an already-captured name.
  rest = rest.replace(/\*[^*]+\*/g, ' ');
  for (const m of rest.matchAll(QUOTE_RE)) out.push(m[1] || m[2]);
  if (out.length === 0) {
    // Unadorned list, e.g. "See Also: GPT Family, GPT-4 Biography, Llama Family."
    const plain = seg.replace(/^[^:]*:\s*/, '');
    for (const piece of plain.split(/[,;]|\band\b/)) out.push(piece);
  }
  return out
    .map(cleanRef)
    .filter((x) => x && x.length <= 120 && !/^no direct\b/i.test(x) && !x.startsWith('>'));
}

function collectRefs(text) {
  const lines = text.split(/\r?\n/);
  const self = new Set();
  for (const l of lines) {
    if (!/^## \S/.test(l)) continue;
    const h = stripMarkup(l.replace(/^## /, ''));
    self.add(h);
    const idx = h.lastIndexOf(':');
    if (idx !== -1) self.add(h.slice(idx + 1).trim());
  }

  const names = [];
  for (const line of lines) {
    let seg = null;
    const seeAlso = line.match(/see also\b[:：]?/i);
    if (line.includes('📖')) {
      seg = seeAlso ? line.slice(seeAlso.index + seeAlso[0].length) : line.replace(/📖/, '');
    } else if (/^\[\^/.test(line)) {
      continue; // footnotes are narrative, not cross-references
    } else if (/\(see also\b/i.test(line)) {
      const m = line.match(/\(see also\b[:：]?\s*(.+?)\)/i);
      if (m) seg = m[1];
    }
    if (seg === null) continue;
    for (const name of parseRefSegment(seg)) {
      if (!name) continue;
      if (self.has(name)) continue; // refers to a section of the same file
      if (/^(?:treatise|table|commentary|annals|biography)s?\s*$/i.test(name)) continue;
      names.push(name);
    }
  }
  return [...new Set(names)];
}

function formatRefs(refs) {
  return refs.length ? refs.map((r) => `See ${r}`).join(', ') : '—';
}

function escapeCell(v) {
  return String(v).replace(/\|/g, '\\|');
}

function readFile(file) {
  const text = fs.readFileSync(file, 'utf8');
  return { text, title: extractTitle(text), refs: collectRefs(text) };
}

function enFileMap(dir) {
  const map = new Map();
  for (const f of walk(dir)) map.set(slugOf(f), f);
  return map;
}

function entryFromEn(file) {
  const { text, title } = readFile(file);
  const refs = collectRefs(text);
  return { title, refs };
}

function fallbackFromZh(zhFile) {
  if (!fs.existsSync(zhFile)) return null;
  const text = fs.readFileSync(zhFile, 'utf8');
  const { h1, h2 } = headTitle(text);
  let t = h1 ? h1.replace(/^# /, '').trim() : '';
  if (!t || /^\d{4}年\d{1,2}月$/.test(t)) t = h2 ? h2.replace(/^## /, '').trim() : '';
  return stripMarkup(t);
}

function collectAnnals() {
  const zhDir = path.join(ROOT, '编年');
  const enDir = path.join(EN, 'annals');
  const enMap = new Map();
  for (const f of walk(enDir)) {
    const id = path.relative(enDir, f).replace(/\\/g, '/').replace(/_EN\.md$/, '');
    enMap.set(id, f);
  }
  const entries = [];
  for (const zh of walk(zhDir).filter(isSourceEntry)) {
    const id = path.relative(zhDir, zh).replace(/\\/g, '/').replace(/\.md$/, '');
    const m = id.match(/^(\d{4})\/(\d{1,2})(?:_(.+))?$/);
    if (!m) continue;
    const enFile = enMap.get(id);
    const body = enFile
      ? { ...entryFromEn(enFile), pending: false }
      : { title: fallbackFromZh(zh) || id, refs: [], pending: true };
    entries.push({ id, year: Number(m[1]), month: Number(m[2]), suffix: m[3] || '', ...body });
  }
  entries.sort(
    (a, b) =>
      a.year - b.year ||
      a.month - b.month ||
      (a.suffix < b.suffix ? -1 : a.suffix > b.suffix ? 1 : 0)
  );
  return entries;
}

function collectFlat(zhName, enName, alias = {}) {
  const zhDir = path.join(ROOT, zhName);
  const enMap = enFileMap(path.join(EN, enName));
  const used = new Set();
  const rows = [];
  for (const zh of walk(zhDir).filter(isSourceEntry)) {
    const zhId = path.basename(zh, '.md');
    const slug = alias[zhId] || zhId;
    const enFile = enMap.get(slug);
    if (enFile) {
      used.add(slug);
      rows.push({ id: slug, ...entryFromEn(enFile), pending: false });
    } else {
      rows.push({ id: zhId, title: fallbackFromZh(zh) || zhId, refs: [], pending: true });
    }
  }
  // English-only files (no Chinese counterpart) are still listed.
  for (const [slug, enFile] of enMap) {
    if (used.has(slug)) continue;
    rows.push({ id: slug, ...entryFromEn(enFile), pending: false });
  }
  rows.sort((a, b) => (a.id < b.id ? -1 : a.id > b.id ? 1 : 0));
  return rows;
}

// Chinese file name → English file slug, where the two differ.
const COMMENTARY_SLUGS = {
  'AI基础设施军备竞赛': 'AI_Infrastructure_Arms_Race',
  'AI安全与对齐': 'AI_Safety_Alignment',
  'Agent 时代': 'Agent_Era',
  'OpenAI的分裂与演化': 'OpenAI_Schism',
  'Scaling Law的终结与重生': 'Scaling_Law',
  'Test-Time Compute': 'Test-Time_Compute',
  '中国AI三条路线': 'Three_Routes_of_Chinese_AI',
  '人工智能时代的学术传播加速与知识认证机制变迁': 'AI_Academic_Dissemination',
  '价格战': 'Price_War',
  '创作者经济与AI生成内容': 'Creator_Economy',
  '后Transformer': 'Post_Transformer',
  '多语言与文化公平性': 'Multilingual_Cultural_Fairness',
  '工作流内化与工程适配层的历史消退': 'Workflow_Internalization',
  '开源与闭源': 'Open_vs_Closed_Source',
  '推理模型的分水岭': 'Reasoning_Watershed',
  '推理经济学': 'Reasoning_Economics',
  '数据墙': 'Data_Wall',
  '数据标注与AI劳动': 'Data_Annotation_Labor',
  '模型合并与开放权重的未来': 'Model_Merging_Open_Weights',
  '知识蒸馏与模型压缩': 'Distillation_Compression',
  '通用智能增长与专用研发资产的提前贬值——兼论大睡理论的技术经济学基础': 'AGI_Growth_and_RD_Asset_Devaluation',
};

const BIOGRAPHY_SLUGS = {
  黄仁勋: 'Jensen_Huang',
  腾讯: 'Tencent',
  华为: 'Huawei',
};

function collectBiographies() {
  const subdirs = [
    ['companies', '### 2.1 Chronicles (本纪)'],
    ['families', '### 2.2 Lineages (世家)'],
    ['models', '### 2.3 Biographies (列传)'],
  ];
  return subdirs.map(([dir, heading]) => {
    const rows = collectFlat(path.join('纪传', dirName(dir)), path.join('biographies', dir), BIOGRAPHY_SLUGS);
    return { dir, heading, rows };
  });
}

function dirName(dir) {
  if (dir === 'companies') return '本纪';
  if (dir === 'families') return '世家';
  return '列传';
}

function buildIndex({ date }) {
  const annals = collectAnnals();
  const bios = collectBiographies();
  const treatises = collectFlat('志', 'treatises');
  const commentary = collectFlat('论', 'commentary', COMMENTARY_SLUGS);
  const tables = collectFlat('表', 'tables');

  const bioCount = bios.reduce((n, s) => n + s.rows.length, 0);
  const all = [...annals, ...bios.flatMap((s) => s.rows), ...treatises, ...commentary, ...tables];
  const total = all.length;
  const pending = all.filter((e) => e.pending).length;

  const out = [];
  out.push('# INDEX.md — Complete Cross-Reference Index');
  out.push('');
  out.push(`> Auto-generated on ${date} | Maintained by: 白面鸮 (Data Validation & Format Compliance)`);
  out.push('> According to §6.4 of the Style Guide: after more than 20 biographies, keep a cross-reference index in the root directory.');
  out.push('>');
  out.push(
    `> **Statistics**: ${total} articles = Annals ${annals.length} + Biographies ${bioCount} + Treatises ${treatises.length} + Commentary ${commentary.length} + Tables ${tables.length}`
  );
  out.push(`> Translation status: ${total - pending} entries have an English file, ${pending} still pending (marked †).`);
  out.push('');
  out.push(`## I. Annals Index (${annals.length} articles)`);
  out.push('');
  out.push('In chronological order. The "Related" column lists the biographies / treatises / commentary / tables that the English text points to.');
  out.push('');
  out.push('| Annal Entry | Title | Related |');
  out.push('|-------------|-------|---------|');
  for (const e of annals) {
    const title = `${escapeCell(e.title)}${e.pending ? ' †' : ''}`;
    out.push(`| ${escapeCell(e.id)} | ${title} | ${escapeCell(formatRefs(e.refs))} |`);
  }
  out.push('');
  out.push(`## II. Biographies Index (${bioCount} articles)`);
  for (const sub of bios) {
    out.push('');
    out.push(`${sub.heading} — ${sub.rows.length} articles`);
    out.push('');
    out.push('| Entry | Title | Related |');
    out.push('|-------|-------|---------|');
    for (const e of sub.rows) {
      const title = `${escapeCell(e.title)}${e.pending ? ' †' : ''}`;
      out.push(`| ${escapeCell(e.id)} | ${title} | ${escapeCell(formatRefs(e.refs))} |`);
    }
  }
  out.push('');
  out.push(`## III. Treatises Index (${treatises.length} articles)`);
  out.push('');
  out.push('| Entry | Title | Related |');
  out.push('|-------|-------|---------|');
  for (const e of treatises) {
    const title = `${escapeCell(e.title)}${e.pending ? ' †' : ''}`;
    out.push(`| ${escapeCell(e.id)} | ${title} | ${escapeCell(formatRefs(e.refs))} |`);
  }
  out.push('');
  out.push(`## IV. Commentary Index (${commentary.length} articles)`);
  out.push('');
  out.push('| Entry | Title | Related |');
  out.push('|-------|-------|---------|');
  for (const e of commentary) {
    const title = `${escapeCell(e.title)}${e.pending ? ' †' : ''}`;
    out.push(`| ${escapeCell(e.id)} | ${title} | ${escapeCell(formatRefs(e.refs))} |`);
  }
  out.push('');
  out.push(`## V. Tables Index (${tables.length} articles)`);
  out.push('');
  out.push('| Entry | Title |');
  out.push('|-------|-------|');
  for (const e of tables) {
    const title = `${escapeCell(e.title)}${e.pending ? ' †' : ''}`;
    out.push(`| ${escapeCell(e.id)} | ${title} |`);
  }
  out.push('');
  out.push('---');
  out.push('');
  out.push('† English translation not yet on disk; the title shown is the Chinese heading from the source file.');
  out.push('');
  out.push('> Generated by 白面鸮 from the English file tree (`node tools/gen_index_en.js`).');
  out.push('> Cross-references are taken from `📖 See also` / `See also` phrases in the English texts.');
  out.push('> If something is missing, add the reference to the entry and re-run the generator.');
  out.push('');

  return out.join('\n');
}

function main() {
  const { date, check } = parseArgs(process.argv.slice(2));
  const content = buildIndex({ date });
  if (check) {
    const current = fs.existsSync(INDEX_PATH) ? fs.readFileSync(INDEX_PATH, 'utf8') : '';
    if (current !== content) {
      console.error('en/INDEX.md is out of date (run: node tools/gen_index_en.js)');
      process.exit(1);
    }
    console.log('en/INDEX.md is up to date.');
    return;
  }
  fs.writeFileSync(INDEX_PATH, content, 'utf8');
  console.log(`Wrote ${path.relative(ROOT, INDEX_PATH)} (${content.split('\n').length} lines)`);
}

main();
