const test = require('node:test');
const assert = require('node:assert/strict');
const { compareSources } = require('./check_month_sources');

test('a single note may cite multiple sites in either order', () => {
  const text = '正文[^1]\n[^1]: 甲 https://a.test/ 乙 https://b.test/。';
  const a = { ref: '[^1]', url: 'https://a.test/' };
  const b = { ref: '[^1]', url: 'https://b.test/' };
  assert.deepEqual(compareSources(text, [b, a]), []);
  assert.match(compareSources(text, [a]).join(), /未登记/);
  assert.match(compareSources(text, [a, a, b]).join(), /重复登记/);
});
test('a local note may have an associated repository', () => {
  const text = '[^2]: [原件](../../sources/2026/12/sub/file.md) https://a.test/';
  const row = { ref: '[^2]', url: null, local_note: 'sub/file.md', linked_repository: 'https://a.test/' };
  assert.deepEqual(compareSources(text, [row]), []);
  assert.match(compareSources(text, [{ ...row, local_note: 'other.md' }]).join(), /路径不符/);
});
test('flags stale URLs, duplicate definitions and unmatched numbers', () => {
  const text = '正文[^3]\n[^1]: https://a.test/\n[^1]: https://a.test/\n[^4]: https://c.test/';
  const rows = ['1', '2'].map(n => ({ ref: '[^' + n + ']', url: 'https://b.test/' }));
  const errors = compareSources(text, rows).join();
  for (const type of ['正文无此网址', '重复定义', '引用缺少定义', '索引无对应脚注', '缺少索引']) {
    assert.ok(errors.includes(type), type);
  }
});
