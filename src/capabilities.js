let override = null;

function supportsDFlag() {
  if (override !== null) return !!override;
  try { new RegExp('', 'd'); return true; } catch { return false; }
}

// Test-only helpers:
function __setSupportsDFlagForTests(v) { override = !!v; }
function __resetSupportsDFlagForTests() { override = null; }

module.exports = {
  supportsDFlag,
  __setSupportsDFlagForTests,
  __resetSupportsDFlagForTests
};
