'use strict';

const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');
const { PAGE_WIDTH_IN, PAGE_HEIGHT_IN } = require('../src/lib/page');

const HTML_DIR = path.join(__dirname, '..', 'build', 'html');
const PDF_DIR = path.join(__dirname, '..', 'build', 'pdf');
const QA_DIR = path.join(__dirname, '..', 'build', 'qa');
fs.mkdirSync(PDF_DIR, { recursive: true });
fs.mkdirSync(QA_DIR, { recursive: true });

const CHROMIUM_PATH =
  process.env.PLAYWRIGHT_CHROMIUM_PATH || '/opt/pw-browsers/chromium-1194/chrome-linux/chrome';

const FILES = ['title-pages.html', 'recipe-layouts.html', 'all-designs.html'];

async function main() {
  const browser = await chromium.launch({ executablePath: CHROMIUM_PATH });
  const page = await browser.newPage();

  for (const file of FILES) {
    const src = path.join(HTML_DIR, file);
    if (!fs.existsSync(src)) {
      console.log(`SKIP ${file}: not found (run design-lab/generate.js first)`);
      continue;
    }
    const outName = file.replace('.html', '.pdf');
    const out = path.join(PDF_DIR, outName);
    await page.goto('file://' + src, { waitUntil: 'load' });
    await page.evaluate(() => document.fonts.ready);
    await page.pdf({
      path: out,
      width: `${PAGE_WIDTH_IN}in`,
      height: `${PAGE_HEIGHT_IN}in`,
      printBackground: true,
      margin: { top: '0in', bottom: '0in', left: '0in', right: '0in' },
    });
    const stat = fs.statSync(out);
    console.log(`${outName}: ${(stat.size / 1024).toFixed(0)} KB`);
  }

  // Per-page QA screenshots for the two concept docs (skip the redundant combined one).
  for (const file of ['title-pages.html', 'recipe-layouts.html']) {
    const src = path.join(HTML_DIR, file);
    if (!fs.existsSync(src)) continue;
    const prefix = file.replace('.html', '');
    await page.goto('file://' + src, { waitUntil: 'load' });
    await page.evaluate(() => document.fonts.ready);
    const count = await page.locator('.page').count();
    for (let i = 0; i < count; i++) {
      await page.locator('.page').nth(i).screenshot({ path: path.join(QA_DIR, `${prefix}-${String(i).padStart(2, '0')}.png`) });
    }
    console.log(`${prefix}: captured ${count} QA screenshots`);
  }

  await browser.close();
  console.log('\nDone.');
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
