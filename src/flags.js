const { supportsDFlag } = require('./capabilities');

function computeFlags(baseFlags = 'gm', wantIndices = true) {
  let f = baseFlags;
  if (wantIndices && supportsDFlag() && !f.includes('d')) f += 'd';
  return f;
}

module.exports = { computeFlags };
