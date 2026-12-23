// Every page on the site, except the two old reflection addresses, which only send
// people on to the simulations (tests/reflections.spec.js checks those).
const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, '..');
module.exports = fs
  .readdirSync(root)
  .filter((f) => f.endsWith('.html') && !/http-equiv="refresh"/.test(fs.readFileSync(path.join(root, f), 'utf8')))
  .sort();
