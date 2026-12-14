// Sets the myGov service count everywhere on the site and in the CV.
// Usage: node tools/set-count.js <number>   (then node tools/cv-pdf.js to rebuild the PDF)
const fs = require('fs');
const path = require('path');
const n = Number(process.argv[2]);
if (!Number.isInteger(n) || n < 1 || n > 999) { console.error('Give a whole number, 1 to 999'); process.exit(1); }
const root = path.join(__dirname, '..');
const rules = {
  'public/index.html': [
    /(<b data-n=")\d+(">0<\/b><span>myGov services)/,
    /(Own )\d+( myGov services)/,
    /(<strong>)\d+( services<\/strong> on Azerbaijan)/,
  ],
  'tools/cv-src.html': [
    /(Own )\d+( myGov services)/,
    /(<br>)\d+( services on Azerbaijan)/,
  ],
};
let changed = false;
for (const [file, res] of Object.entries(rules)) {
  const p = path.join(root, file);
  let s = fs.readFileSync(p, 'utf8');
  for (const re of res) {
    const hits = s.match(new RegExp(re.source, 'g')) || [];
    if (hits.length !== 1) { console.error(`${file}: expected 1 match for ${re}, found ${hits.length}`); process.exit(1); }
    const next = s.replace(re, `$1${n}$2`);
    if (next !== s) changed = true;
    s = next;
  }
  fs.writeFileSync(p, s);
}
fs.copyFileSync(path.join(root, 'public/index.html'), path.join(root, 'drafts/wow-b/index.html'));
console.log(changed ? `Count set to ${n}` : `Count already ${n}, nothing changed`);
