'use strict';

const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');

const HTML_DIR = path.join(__dirname, '..', 'build', 'html');
const PDF_DIR = path.join(__dirname, '..', 'build', 'pdf');
const QA_DIR = path.join(__dirname, '..', 'build', 'qa');
fs.mkdirSync(PDF_DIR, { recursive: true });
fs.mkdirSync(QA_DIR, { recursive: true });

const QA_SAMPLES = [
  { file: '00-master.html', index: 0, name: 'cover' },
  { file: '00-master.html', index: 1, name: 'toc' },
  { file: 'phonics.html', index: 0, name: 'phonics-01' },
  { file: 'phonics.html', index: 20, name: 'phonics-21' },
  { file: 'sight-words.html', index: 0, name: 'sight-01' },
  { file: 'sight-words.html', index: 1, name: 'sight-02' },
  { file: 'grammar.html', index: 0, name: 'grammar-01' },
  { file: 'grammar.html', index: 10, name: 'grammar-11' },
  { file: 'reading-comprehension.html', index: 0, name: 'reading-01' },
  { file: 'reading-comprehension.html', index: 4, name: 'reading-05' },
  { file: 'vocabulary.html', index: 0, name: 'vocab-01' },
  { file: 'writing.html', index: 8, name: 'writing-09' },
  { file: 'answer-key.html', index: 1, name: 'answer-key-01' },
  { file: 'certificate.html', index: 0, name: 'certificate' },
];

async function main() {
  const browser = await chromium.launch();
  const page = await browser.newPage();

  const files = fs.readdirSync(HTML_DIR).filter((f) => f.endsWith('.html'));
  console.log(`Rendering ${files.length} PDF documents...`);
  for (const file of files) {
    const src = path.join(HTML_DIR, file);
    const outName = file.replace(/^00-/, '').replace('.html', '.pdf');
    const out = path.join(PDF_DIR, outName);
    const t0 = Date.now();
    await page.goto('file://' + src, { waitUntil: 'load' });
    await page.evaluate(() => document.fonts.ready);
    await page.pdf({
      path: out,
      width: '8.5in',
      height: '11in',
      printBackground: true,
      margin: { top: '0in', bottom: '0in', left: '0in', right: '0in' },
    });
    const stat = fs.statSync(out);
    console.log(`  ${outName}: ${(stat.size / 1024 / 1024).toFixed(2)} MB (${Date.now() - t0}ms)`);
  }

  console.log(`\nCapturing ${QA_SAMPLES.length} QA screenshots...`);
  for (const sample of QA_SAMPLES) {
    const src = path.join(HTML_DIR, sample.file);
    await page.goto('file://' + src, { waitUntil: 'load' });
    await page.evaluate(() => document.fonts.ready);
    const locator = page.locator('.page').nth(sample.index);
    const count = await page.locator('.page').count();
    if (sample.index >= count) {
      console.log(`  SKIP ${sample.name}: index ${sample.index} out of range (only ${count} pages in ${sample.file})`);
      continue;
    }
    await locator.screenshot({ path: path.join(QA_DIR, `${sample.name}.png`) });
    console.log(`  ${sample.name}.png`);
  }

  await browser.close();
  console.log('\nDone.');
}

main().catch((err) => { console.error(err); process.exit(1); });
