'use strict';

const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');
const { themes } = require('./themes/config');

const HTML_DIR = path.join(__dirname, 'build', 'html');
const PDF_DIR = path.join(__dirname, 'build', 'pdf');
const QA_DIR = path.join(__dirname, 'build', 'qa');
fs.mkdirSync(PDF_DIR, { recursive: true });
fs.mkdirSync(QA_DIR, { recursive: true });

const PAGE_NAMES = ['cover', 'letters', 'counting', 'world'];

async function main() {
  const browser = await chromium.launch();
  const page = await browser.newPage();

  const files = fs.readdirSync(HTML_DIR).filter((f) => f.endsWith('.html'));
  console.log(`Rendering ${files.length} PDFs...`);
  for (const file of files) {
    const src = path.join(HTML_DIR, file);
    const out = path.join(PDF_DIR, file.replace(/^00-/, '').replace('.html', '.pdf'));
    await page.goto('file://' + src, { waitUntil: 'load' });
    await page.pdf({ path: out, width: '8.5in', height: '11in', printBackground: true, margin: { top: '0in', bottom: '0in', left: '0in', right: '0in' } });
    const stat = fs.statSync(out);
    console.log(`  ${path.basename(out)}: ${(stat.size / 1024).toFixed(0)} KB`);
  }

  console.log('\nCapturing QA screenshots (all pages, all themes)...');
  for (const theme of themes) {
    const src = path.join(HTML_DIR, `${theme.id}.html`);
    await page.goto('file://' + src, { waitUntil: 'load' });
    const count = await page.locator('.page').count();
    for (let i = 0; i < count; i++) {
      const name = `${theme.id}-${PAGE_NAMES[i] || i}.png`;
      await page.locator('.page').nth(i).screenshot({ path: path.join(QA_DIR, name) });
      console.log(`  ${name}`);
    }
  }

  await browser.close();
  console.log('\nDone.');
}

main().catch((err) => { console.error(err); process.exit(1); });
