const test = require('node:test');
const assert = require('node:assert/strict');
const { receipt } = require('./receipt.js');

test('switching direction preserves the order', () => {
  for (const [locale, dir] of [['en', 'ltr'], ['ar', 'rtl'], ['fr', 'ltr'], ['en', 'ltr']]) {
    const { copy, rows, total } = receipt(locale);
    assert.equal(copy.dir, dir);
    assert.deepEqual(rows.map(row => row.count), [3, 2]);
    assert.match(total, /^8[.,]50\u00a0MAD$/);
  }
});

test('French uses a decimal comma and Arabic translates product names', () => {
  assert.equal(receipt('fr').rows[0].amount, '4,50\u00a0MAD');
  assert.equal(receipt('ar').rows[1].name, 'نعناع طازج');
});

test('unknown languages never inherit values from the object prototype', () => {
  for (const key of ['de', 'constructor', '__proto__']) {
    assert.throws(() => receipt(key), RangeError);
  }
});
