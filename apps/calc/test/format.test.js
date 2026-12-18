import { test } from 'node:test';
import assert from 'node:assert/strict';
import { splitLabel } from '../public/format.js';

test('splitLabel uses singular for one person', () => {
  assert.equal(splitLabel(1), '1 person');
});

test('splitLabel uses plural for other counts', () => {
  assert.equal(splitLabel(2), '2 people');
  assert.equal(splitLabel(10), '10 people');
});
