// Run: node tests/test.js
const fs = require('fs'), path = require('path'), assert = require('assert');
const read = f => fs.readFileSync(path.join(__dirname, '..', f), 'utf8');
const mem = {};
global.localStorage = { getItem: k => mem[k] ?? null, setItem: (k, v) => { mem[k] = v; } };
eval(read('js/utils.js') + read('data/sample-data.js') + read('js/storage.js') + `
  const d = Store.load();
  assert.strictEqual(d.students.length, 100);
  assert.strictEqual(new Set(d.students.map(s => s.rollNo)).size, 100);
  assert.strictEqual(d.halls.length, 3);
  assert.strictEqual(d.exams.length, 4);
  assert.strictEqual(d.halls.reduce((n, h) => n + h.rows*h.cols*h.seatsPerBench - h.blocked.length, 0), 108);
  mem['ess.data'] = '{broken';
  Store.load();
  assert.ok(Store.error);
  assert.strictEqual(mem['ess.data'], '{broken');
  assert.strictEqual(Utils.esc('<a>'), '&lt;a&gt;');
  console.log('All tests passed');
`);
