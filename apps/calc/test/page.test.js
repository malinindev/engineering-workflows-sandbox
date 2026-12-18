import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';

const html = readFileSync(new URL('../public/index.html', import.meta.url), 'utf8');
const js = readFileSync(new URL('../public/app.js', import.meta.url), 'utf8');
const form = html.slice(html.indexOf('<form'), html.indexOf('</form>'));

test('Reset button follows the Calculate button inside the form', () => {
  const submit = form.indexOf('type="submit"');
  const reset = form.indexOf('type="reset"');
  assert.ok(submit !== -1, 'submit button exists');
  assert.ok(reset > submit, 'reset button comes after submit button');
  assert.match(form, /<button type="reset">Reset<\/button>/);
});

test('inputs carry the default values that Reset restores', () => {
  for (const [id, value] of [['total', '100'], ['tip', '10'], ['people', '2']]) {
    assert.match(form, new RegExp(`<input id="${id}"[^>]*value="${value}"`));
  }
});

test('app.js clears the result on reset', () => {
  assert.match(js, /form\.addEventListener\('reset',\s*\(\)\s*=>\s*\{\s*result\.innerHTML\s*=\s*'';\s*\}\)/);
});
