import assert from 'node:assert/strict';
import { test } from 'node:test';
import { splitBill } from '../src/calc.js';

test('adds the tip and splits evenly', () => {
  assert.deepEqual(splitBill({ total: 100, tipPercent: 10, people: 2 }), { tip: 10, grandTotal: 110, perPerson: 55 });
});

test('rejects zero people', () => {
  assert.throws(() => splitBill({ total: 100, tipPercent: 10, people: 0 }), RangeError);
});

test('rejects more than 100 people', () => {
  assert.throws(
    () => splitBill({ total: 100, tipPercent: 10, people: 101 }),
    new RangeError('people must be at most 100'),
  );
});

test('accepts exactly 100 people', () => {
  assert.deepEqual(splitBill({ total: 100, tipPercent: 10, people: 100 }), { tip: 10, grandTotal: 110, perPerson: 1.1 });
});
