#!/usr/bin/env node
// Offline consistency check for numeric footnotes in monthly annals.
// A footnote may have multiple URLs, or only a local archival note.
const fs = require('node:fs');
const path = require('node:path');
const { extractUrls } = require('./extract_urls');

function compareSources(text, records) {
  const issues = [];
  const definitions = new Map();
  const indexed = new Map();
  for (const [, ref, body] of text.matchAll(/^(\[\^\d+\]):[ \t]*(.*)$/gm)) {
    if (definitions.has(ref)) issues.push(ref + ' 重复定义');
    definitions.set(ref, body);
  }
  if (!definitions.size) issues.push('未找到数字脚注定义');
  for (const ref of text.match(/\[\^\d+\](?!:)/g) || []) {
    if (!definitions.has(ref)) issues.push(ref + ' 引用缺少定义');
  }
  for (const { ref, url, linked_repository, local_note } of records) {
    if (!definitions.has(ref)) issues.push(ref + ' 索引无对应脚注');
    if (!indexed.has(ref)) indexed.set(ref, new Set());
    const urls = indexed.get(ref);
    for (const value of [url, linked_repository].filter(Boolean)) {
      if (urls.has(value)) issues.push(ref + ' 重复登记 ' + value);
      urls.add(value);
    }
    if (!url && !linked_repository && !local_note) issues.push(ref + ' 未给出处');
    if (!url && local_note && !definitions.get(ref)?.includes(local_note)) {
      issues.push(ref + ' 本地摘记路径不符 ' + local_note);
    }
  }
  for (const [ref, body] of definitions) {
    if (!indexed.has(ref)) {
      issues.push(ref + ' 缺少索引');
      continue;
    }
    const expected = new Set(extractUrls(body).map(item => item.url));
    const actual = indexed.get(ref);
    for (const url of expected) if (!actual.has(url)) issues.push(ref + ' 未登记 ' + url);
    for (const url of actual) if (!expected.has(url)) issues.push(ref + ' 正文无此网址 ' + url);
  }
  return [...new Set(issues)];
}

if (require.main === module) {
  const months = process.argv.slice(2);
  if (!months.length || months.some(m => !/^\d{4}\/(0[1-9]|1[0-2])$/.test(m))) {
    console.error('用法 node tools/check_month_sources.js YYYY/MM [YYYY/MM ...]');
    process.exit(2);
  }
  for (const m of months) {
    try {
      const text = fs.readFileSync(path.join(__dirname, '..', '编年', m + '.md'), 'utf8');
      const data = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'sources', m, 'index.json'), 'utf8'));
      const problems = compareSources(text, data.sources);
      if (data.month && data.month !== m.replace('/', '-')) problems.push('月份不符');
      if (problems.length) {
        for (const problem of problems) console.error(m, problem);
        process.exitCode = 1;
      } else console.log(m, data.sources.length, '条来源核对通过');
    } catch (error) {
      console.error(m, error.message);
      process.exitCode = 1;
    }
  }
}
module.exports = { compareSources };
