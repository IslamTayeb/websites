// Fails the build when a page renders a character that Open Sans has but the
// site's font lacks (it would fall back to Arial). The site ships only a
// trimmed copy of Google's latin file.
// A latin character: python3 scripts/subset-open-sans.py, then build again.
// Any other script: add Google's Open Sans subset file for it to
// public/fonts with an @font-face in styles/globals.css, and take its range
// out of `otherSubsets` below.
import { readdirSync, readFileSync } from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const css = readFileSync(
  path.join(root, 'styles', 'open-sans-latin.css'),
  'utf8'
);
const source = css.match(/source coverage: ([^*]+)\*/)[1].trim();
const trimmed = css.match(/unicode-range: ([^;]+);/)[1];
// What Google's other Open Sans subset files (cyrillic, greek, hebrew, math,
// symbols, vietnamese, latin-ext) really contain. No page uses them yet.
const otherSubsets =
  'U+0100-0130,U+0132-0151,U+0154-017F,U+0192,U+01A0-01A1,U+01AF-01B0,U+01EA-01ED,U+01F0,U+01FA-01FF,U+0218-021B,U+0237,U+0259,U+02C7,U+02C9,U+02DD,U+02F3,U+0300-0304,U+0307-0309,U+0312,U+0323,U+0326-0327,U+0384-038A,U+038C,U+038E-03A1,U+03A3-03CE,U+03D1-03D2,U+03D6,U+0400-0486,U+0488-0513,U+05B0-05BE,U+05C1-05C2,U+05C7,U+05D0-05EA,U+1E00-1E01,U+1E3E-1E3F,U+1E80-1E85,U+1E9E,U+1EA0-1EF9,U+1F4D,U+1FDE,U+2017,U+2020,U+203C,U+2070,U+2074-207A,U+207C-208A,U+208C-208E,U+2095-209C,U+20A3-20A4,U+20A7,U+20AA-20AB,U+2105,U+2113,U+2116,U+2120,U+2126,U+212E,U+215B-215E,U+2202,U+2206,U+220F,U+2211,U+221A,U+221E,U+222B,U+2248,U+2260,U+2264-2265,U+25CA,U+A7B3-A7B5,U+FB2A-FB36,U+FB38-FB3C,U+FB3E,U+FB40-FB41,U+FB43-FB44,U+FB46-FB4B';

function inRange(range, codePoint) {
  return range.split(',').some((part) => {
    const [start, end = start] = part.trim().replace('U+', '').split('-');
    return codePoint >= parseInt(start, 16) && codePoint <= parseInt(end, 16);
  });
}

function htmlFiles(dir) {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) return htmlFiles(full);
    return entry.name.endsWith('.html') ? [full] : [];
  });
}

const missing = new Set();
const unshipped = new Set();
for (const file of htmlFiles(path.join(root, 'dist'))) {
  const text = readFileSync(file, 'utf8')
    .replace(/<(script|style)\b[\s\S]*?<\/\1>/g, '')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&#x([0-9a-f]+);/gi, (_m, hex) =>
      String.fromCodePoint(parseInt(hex, 16))
    )
    .replace(/&#(\d+);/g, (_m, dec) => String.fromCodePoint(Number(dec)));
  for (const char of text) {
    const codePoint = char.codePointAt(0);
    if (codePoint < 0x20 || inRange(trimmed, codePoint)) continue;
    if (inRange(source, codePoint)) missing.add(char);
    else if (inRange(otherSubsets, codePoint)) unshipped.add(char);
  }
}

if (missing.size > 0) {
  console.error(
    `Open Sans is missing ${[...missing].join(' ')}; run python3 scripts/subset-open-sans.py, then build again.`
  );
  process.exit(1);
}
if (unshipped.size > 0) {
  console.error(
    `Open Sans has ${[...unshipped].join(' ')} only in a subset file this site does not ship; see scripts/check-open-sans.mjs.`
  );
  process.exit(1);
}
console.log('Open Sans covers every rendered character');
