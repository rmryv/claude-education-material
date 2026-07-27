'use strict';

const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');

const HTML_FILE = path.join(__dirname, 'build', 'html', 'style-sampler.html');
const PDF_DIR = path.join(__dirname, 'build', 'pdf');
const QA_DIR = path.join(__dirname, 'build', 'qa');
fs.mkdirSync(PDF_DIR, { recursive: true });
fs.mkdirSync(QA_DIR, { recursive: true });

async function main() {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  await page.goto('file://' + HTML_FILE, { waitUntil: 'load' });
  await page.evaluate(() => document.fonts.ready);

  const out = path.join(PDF_DIR, 'style-sampler.pdf');
  await page.pdf({ path: out, width: '8.5in', height: '11in', printBackground: true, margin: { top: '0in', bottom: '0in', left: '0in', right: '0in' } });
  console.log(`style-sampler.pdf: ${(fs.statSync(out).size / 1024).toFixed(0)} KB`);

  const count = await page.locator('.page').count();
  const names = ['mascot-styles-1of2', 'mascot-styles-2of2', 'typography'];
  for (let i = 0; i < count; i++) {
    await page.locator('.page').nth(i).screenshot({ path: path.join(QA_DIR, `${names[i] || i}.png`) });
    console.log(`  ${names[i] || i}.png`);
  }

  await browser.close();
  console.log('Done.');
}

main().catch((err) => { console.error(err); process.exit(1); });
