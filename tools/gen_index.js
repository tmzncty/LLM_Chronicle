#!/usr/bin/env node
/**
 * INDEX.md 生成器 — LLM Chronicle
 *
 * 从文件系统扫描 编年/纪传/志/论/表 五个分区，重建根目录 INDEX.md。
 * 纯 Node.js、零依赖，可重复运行（相同输入 + 日期 → 逐字节相同输出）。
 *
 * 用法:
 *   node tools/gen_index.js                 # 生成 INDEX.md
 *   node tools/gen_index.js --date 2026-12-24
 *   node tools/gen_index.js --check         # 只比对，不写入（有差异则 exit 1）
 *
 * 规则:
 *   - 排除 `_模板.md` 与 `_` 开头的归档文件
 *   - 编年按 YYYY/MM 排序，id 保留月份后缀（如 `2025/01_kimi`）
 *   - 标题：第一个 `# ` 标题（去掉《》）；编年的 `#` 只是年月标签时
 *           退回第一个 `## ` 标题；都没有则用文件名
 *   - 关联：`📖` 行内的所有《》引用 + 正文中 `详见/参见/见《X》` 引用，
 *           去重后以 `见《X》、见《Y》` 输出；没有则 `—`
 */

const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const INDEX_PATH = path.join(ROOT, 'INDEX.md');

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
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      out.push(...walk(full));
    } else if (entry.name.endsWith('.md')) {
      out.push(full);
    }
  }
  return out;
}

function isEntryFile(file) {
  const base = path.basename(file);
  return base !== '_模板.md' && !base.startsWith('_');
}

function extractTitle(text, file) {
  const lines = text.split(/\r?\n/);
  const h1 = lines.find((l) => /^# \S/.test(l));
  const h2 = lines.find((l) => /^## \S/.test(l));
  let heading = h1 ? h1.replace(/^# /, '').trim() : '';
  // 编年的 H1 只是「2026年4月」标签，标题用第一个 ## 小节标题。
  if (!heading || /^\d{4}年\d{1,2}月$/.test(heading)) {
    heading = h2 ? h2.replace(/^## /, '').trim() : '';
  }
  if (!heading) heading = path.basename(file, '.md');

  heading = heading.replace(/^\*\*|\*\*$/g, '').trim();
  // 标题若是《X》：Y 形式，只取书名号内的主标题；否则去掉散落的《》。
  const bookTitle = heading.match(/^《([^》]+)》/);
  if (bookTitle) return bookTitle[1].trim();
  return heading.replace(/[《》]/g, '').trim();
}

function collectRefs(text) {
  const lines = text.split(/\r?\n/);
  const selfHeadings = new Set();
  for (const l of lines) {
    if (!/^## \S/.test(l)) continue;
    const heading = l.replace(/^## /, '').trim();
    selfHeadings.add(heading);
    // 「12月1日：小节名」——📖 参见本月《小节名》只写冒号后的部分。
    const idx = heading.lastIndexOf('：');
    if (idx !== -1) selfHeadings.add(heading.slice(idx + 1).trim());
  }

  const refs = [];
  for (const line of lines) {
    const names = [];
    if (line.includes('📖')) {
      for (const m of line.matchAll(/《([^》]+)》/g)) names.push(m[1].trim());
    } else {
      // 连续的《X》《Y》只算一轮引用，避免重复匹配「见」字。
      for (const m of line.matchAll(/(?:详见|参见|见)((?:《[^》]+》)+)/g)) {
        for (const m2 of m[1].matchAll(/《([^》]+)》/g)) names.push(m2[1].trim());
      }
    }
    for (const name of names) {
      if (!name) continue;
      if (name.includes('凡例')) continue; // 《凡例 v2.2》是体例文档，不是条目
      if (selfHeadings.has(name)) continue; // 📖 参见本月《小节标题》属于自指
      refs.push(name);
    }
  }
  return [...new Set(refs)];
}

function formatRefs(refs) {
  return refs.length ? refs.map((r) => `见《${r}》`).join('、') : '—';
}

function escapeCell(text) {
  return String(text).replace(/\|/g, '\\|');
}

function readEntry(file) {
  const text = fs.readFileSync(file, 'utf8');
  return {
    title: extractTitle(text, file),
    refs: collectRefs(text),
  };
}

function byName(a, b) {
  if (a.id < b.id) return -1;
  if (a.id > b.id) return 1;
  return 0;
}

function collectChronicle() {
  const dir = path.join(ROOT, '编年');
  return walk(dir)
    .filter(isEntryFile)
    .map((file) => {
      const rel = path.relative(dir, file).replace(/\\/g, '/');
      const id = rel.replace(/\.md$/, '');
      const m = id.match(/^(\d{4})\/(\d{1,2})(?:_(.+))?$/);
      if (!m) throw new Error(`Unexpected chronicle path: ${rel}`);
      return {
        id,
        year: Number(m[1]),
        month: Number(m[2]),
        suffix: m[3] || '',
        ...readEntry(file),
      };
    })
    .sort(
      (a, b) =>
        a.year - b.year ||
        a.month - b.month ||
        (a.suffix < b.suffix ? -1 : a.suffix > b.suffix ? 1 : 0)
    );
}

function collectBiographies() {
  const base = path.join(ROOT, '纪传');
  const subsections = [
    ['本纪', '2.1 本纪'],
    ['世家', '2.2 世家'],
    ['列传', '2.3 列传'],
  ];
  return subsections.map(([dir, heading]) => {
    const entries = walk(path.join(base, dir))
      .filter(isEntryFile)
      .map((file) => ({
        id: path.basename(file, '.md'),
        ...readEntry(file),
      }))
      .sort(byName);
    return { heading, entries };
  });
}

function collectFlat(sectionName) {
  return walk(path.join(ROOT, sectionName))
    .filter(isEntryFile)
    .map((file) => ({
      id: path.basename(file, '.md'),
      ...readEntry(file),
    }))
    .sort(byName);
}

function buildIndex({ date }) {
  const chronicle = collectChronicle();
  const biographies = collectBiographies();
  const zhi = collectFlat('志');
  const lun = collectFlat('论');
  const biao = collectFlat('表');

  const bioCount = biographies.reduce((n, s) => n + s.entries.length, 0);
  const total = chronicle.length + bioCount + zhi.length + lun.length + biao.length;

  const out = [];
  out.push('# INDEX.md — 全书交叉引用索引');
  out.push('');
  out.push(`> 自动生成于 ${date} | 维护：白面鸮（数据校验与格式合规）`);
  out.push('> 依据《体例》§6.4：纪传超过 20 篇后，应在根目录维护交叉引用索引。');
  out.push('>');
  out.push(
    `> **统计**：编年 ${chronicle.length} + 纪传 ${bioCount} + 志 ${zhi.length} + 论 ${lun.length} + 表 ${biao.length} = **${total} 篇**`
  );
  out.push('');
  out.push(`## 一、编年索引（${chronicle.length} 篇）`);
  out.push('');
  out.push('按时间顺序排列。"关联纪传/论"列为该编年条目正文中引用的纪传/论条目。');
  out.push('');
  out.push('| 编年条目 | 标题 | 关联纪传/论 |');
  out.push('|----------|------|-------------|');
  for (const e of chronicle) {
    out.push(`| ${escapeCell(e.id)} | ${escapeCell(e.title)} | ${escapeCell(formatRefs(e.refs))} |`);
  }
  out.push('');
  out.push(`## 二、纪传索引（${bioCount} 篇）`);
  for (const sub of biographies) {
    out.push('');
    out.push(`### ${sub.heading}（${sub.entries.length} 篇）`);
    out.push('');
    out.push('| 条目 | 标题 | 关联编年/志/论 |');
    out.push('|------|------|----------------|');
    for (const e of sub.entries) {
      out.push(`| ${escapeCell(e.id)} | ${escapeCell(e.title)} | ${escapeCell(formatRefs(e.refs))} |`);
    }
  }
  out.push('');
  out.push(`## 三、志索引（${zhi.length} 篇）`);
  out.push('');
  out.push('| 条目 | 标题 | 关联纪传/编年/论 |');
  out.push('|------|------|-------------------|');
  for (const e of zhi) {
    out.push(`| ${escapeCell(e.id)} | ${escapeCell(e.title)} | ${escapeCell(formatRefs(e.refs))} |`);
  }
  out.push('');
  out.push(`## 四、论索引（${lun.length} 篇）`);
  out.push('');
  out.push('| 条目 | 标题 | 关联志/纪传 |');
  out.push('|------|------|-------------|');
  for (const e of lun) {
    out.push(`| ${escapeCell(e.id)} | ${escapeCell(e.title)} | ${escapeCell(formatRefs(e.refs))} |`);
  }
  out.push('');
  out.push(`## 五、表索引（${biao.length} 篇）`);
  out.push('');
  out.push('| 条目 | 标题 |');
  out.push('|------|------|');
  for (const e of biao) {
    out.push(`| ${escapeCell(e.id)} | ${escapeCell(e.title)} |`);
  }
  out.push('');
  out.push('---');
  out.push('');
  out.push('> 本索引由白面鸮基于文件系统自动扫描生成（`node tools/gen_index.js`）。');
  out.push('> 交叉引用来源于各条目中的 `📖 详见`、`📖 参见`、`见《》`、`详见《》` 标记。');
  out.push('> 如有遗漏，请在对应条目中补充交叉引用标记后重新生成。');
  out.push('');

  return out.join('\n');
}

function main() {
  const { date, check } = parseArgs(process.argv.slice(2));
  const content = buildIndex({ date });

  if (check) {
    const current = fs.existsSync(INDEX_PATH) ? fs.readFileSync(INDEX_PATH, 'utf8') : '';
    if (current !== content) {
      console.error('INDEX.md is out of date (run: node tools/gen_index.js)');
      process.exit(1);
    }
    console.log('INDEX.md is up to date.');
    return;
  }

  fs.writeFileSync(INDEX_PATH, content, 'utf8');
  console.log(`Wrote ${path.relative(ROOT, INDEX_PATH)} (${content.split('\n').length} lines)`);
}

main();
