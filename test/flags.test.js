/* eslint-env node */
const QUnit = require('qunit');
const caps = require('../src/capabilities');
const { computeFlags } = require('../src/flags');

QUnit.module('computeFlags guards d-flag', hooks => {
  hooks.afterEach(() => caps.__resetSupportsDFlagForTests());

  QUnit.test('omits d when unsupported', assert => {
    caps.__setSupportsDFlagForTests(false);
    const flags = computeFlags('gmi', true);
    assert.equal(flags, 'gmi', 'no d appended when unsupported');
    // Should be constructible on old engines
    // eslint-disable-next-line no-new
    new RegExp('foo', flags);
    assert.ok(true);
  });

  QUnit.test('adds d when supported and requested', assert => {
    caps.__setSupportsDFlagForTests(true);
    const flags = computeFlags('gmi', true);
    assert.ok(flags.includes('d'), 'd appended when supported');
  });

  QUnit.test('does not add d when not requested', assert => {
    caps.__setSupportsDFlagForTests(true);
    const flags = computeFlags('gmi', false);
    assert.notOk(flags.includes('d'), 'no d when not requested');
  });
});
