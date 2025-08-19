/* eslint-env node */
const QUnit = require('qunit');

QUnit.module('RegExp d-flag behavior');

QUnit.test('Engines without /d/ should throw on new RegExp("foo","dg")', assert => {
  const supportsD = (() => { try { new RegExp('', 'd'); return true; } catch { return false; }})();
  if (supportsD) {
    assert.ok(true, 'Runtime supports /d/; skip');
    return;
  }
  assert.throws(
    () => { /* eslint-disable no-new */ new RegExp('foo', 'dg'); },
    err => err instanceof SyntaxError && /invalid\s+flags/i.test(String(err && err.message)),
    'Should throw on runtimes without /d/'
  );
});
