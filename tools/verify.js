#!/usr/bin/env node
/* Proves two index.html files run the same program.
 *   node tools/verify.js <reference.html> <candidate.html>   (same program?)
 *   node tools/verify.js --syntax <file.html>                (does the script at least parse?)
 * 1. everything outside the main <script> must be byte-identical;
 * 2. the main <script> must parse to the SAME syntax tree once comments and positions are ignored
 *    (so only comments and whitespace between statements may differ).
 * Needs `npm i acorn` (a dev tool only; nothing here ships with the game). */
const fs = require('fs'), acorn = require('acorn');
const OPEN = '<script>\n{\n', CLOSE = '}\n</script>';
function parts(p) {
  const h = fs.readFileSync(p, 'utf8'), a = h.lastIndexOf(OPEN), b = h.lastIndexOf(CLOSE);
  return { outside: h.slice(0, a) + h.slice(b), js: h.slice(a + 9, b + 2) };
}
const strip = (k, v) => (k === 'start' || k === 'end' || k === 'loc' ? undefined : v);
if (process.argv[2] === '--syntax') {   // quick check of one built file: does the script parse?
  acorn.parse(parts(process.argv[3]).js, { ecmaVersion: 'latest' }); console.log('OK: the script parses'); process.exit(0);
}
const x = parts(process.argv[2]), y = parts(process.argv[3]);
if (x.outside !== y.outside) { console.log('FAIL: html/css outside the main script differs'); process.exit(1); }
const ta = JSON.stringify(acorn.parse(x.js, { ecmaVersion: 'latest' }), strip);
const tb = JSON.stringify(acorn.parse(y.js, { ecmaVersion: 'latest' }), strip);
if (ta !== tb) { console.log('FAIL: the program differs (syntax trees are not equal)'); process.exit(1); }
console.log('OK: html/css identical, script syntax trees identical (' + ta.length + ' chars of tree)');
