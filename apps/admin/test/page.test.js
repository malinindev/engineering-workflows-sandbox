import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

test('the page has a title placeholder', () => {
  assert.match(readFileSync(new URL('../public/index.html', import.meta.url), 'utf8'), /\{\{title\}\}/);
});
