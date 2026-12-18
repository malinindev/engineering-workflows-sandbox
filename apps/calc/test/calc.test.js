import assert from 'node:assert/strict';
import { test } from 'node:test';
import { splitBill } from '../src/calc.js';

test('adds the tip and splits evenly', () => {
  assert.deepEqual(splitBill({ total: 100, tipPercent: 10, people: 2 }), { tip: 10, grandTotal: 110, perPerson: 55 });
});

test('rejects zero people', () => {
  assert.throws(() => splitBill({ total: 100, tipPercent: 10, people: 0 }), RangeError);
});

test('rejects a total above 1000000', () => {
  assert.throws(
    () => splitBill({ total: 1000001, tipPercent: 10, people: 2 }),
    { name: 'RangeError', message: 'total must be at most 1000000' },
  );
});

test('accepts a total of exactly 1000000', () => {
  assert.deepEqual(splitBill({ total: 1000000, tipPercent: 10, people: 2 }), {
    tip: 100000,
    grandTotal: 1100000,
    perPerson: 550000,
  });
});

test('still rejects a negative total with the non-negative message', () => {
  assert.throws(
    () => splitBill({ total: -1, tipPercent: 10, people: 2 }),
    { name: 'RangeError', message: 'total must be a non-negative number' },
  );
});
