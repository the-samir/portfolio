// Renders tools/cv-src.html to public/cv.pdf (A4).
const { chromium } = require('playwright');
const path = require('path');
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage();
  await p.goto('file://' + path.join(__dirname, 'cv-src.html'), { waitUntil: 'networkidle' });
  await p.evaluate(() => document.fonts.ready);
  await p.waitForTimeout(1500);
  await p.pdf({ path: path.join(__dirname, '..', 'public', 'cv.pdf'), format: 'A4', printBackground: true, preferCSSPageSize: true });
  await b.close();
})();
