import assert from 'node:assert/strict';
import { test } from 'node:test';
import { splitBill } from '../src/calc.js';

test('adds the tip and splits evenly', () => {
  assert.deepEqual(splitBill({ total: 100, tipPercent: 10, people: 2 }), { tip: 10, grandTotal: 110, perPerson: 55 });
});

test('rejects zero people', () => {
  assert.throws(() => splitBill({ total: 100, tipPercent: 10, people: 0 }), RangeError);
});

test('rejects a tip above 100 percent', () => {
  for (const tipPercent of [150, 100.01]) {
    assert.throws(
      () => splitBill({ total: 100, tipPercent, people: 2 }),
      { name: 'RangeError', message: 'tipPercent must be at most 100' },
    );
  }
});

test('accepts a tip of exactly 100 percent', () => {
  assert.deepEqual(splitBill({ total: 100, tipPercent: 100, people: 2 }), { tip: 100, grandTotal: 200, perPerson: 100 });
});
