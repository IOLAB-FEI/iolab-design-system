const path = require('node:path');

module.exports = {
  presets: [require('../adapters/tailwind.preset.cjs')],
  content: [path.join(__dirname, 'tailwind.html')],
};
