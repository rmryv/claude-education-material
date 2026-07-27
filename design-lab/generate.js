'use strict';

const fs = require('fs');
const path = require('path');
const { documentHtml } = require('../src/lib/page');
const { book, recipe } = require('./sample-content');
const titlePages = require('./title-pages/concepts').concepts;
const recipeLayouts = require('./recipe-layouts/concepts').concepts;

const HTML_DIR = path.join(__dirname, '..', 'build', 'html');
fs.mkdirSync(HTML_DIR, { recursive: true });

function labelPage(name, index, total) {
  return `
  <section class="page" style="display:flex; align-items:flex-end; justify-content:center; padding-bottom:0.4in; background:#2b2420;">
    <p style="font-family:'Karla',sans-serif; color:#fdf8ee; font-size:10pt; letter-spacing:0.15em; text-transform:uppercase;">
      ${index} / ${total} — ${name}
    </p>
  </section>`;
}

function main() {
  const titlePagesHtml = [];
  titlePages.forEach((concept, i) => {
    titlePagesHtml.push(labelPage(concept.name, i + 1, titlePages.length));
    titlePagesHtml.push(concept.render(book));
  });
  fs.writeFileSync(
    path.join(HTML_DIR, 'title-pages.html'),
    documentHtml('Design Lab — Title Page Concepts', titlePagesHtml)
  );

  const recipeLayoutsHtml = [];
  recipeLayouts.forEach((concept, i) => {
    recipeLayoutsHtml.push(labelPage(concept.name, i + 1, recipeLayouts.length));
    recipeLayoutsHtml.push(concept.render(recipe));
  });
  fs.writeFileSync(
    path.join(HTML_DIR, 'recipe-layouts.html'),
    documentHtml('Design Lab — Recipe Layout Concepts', recipeLayoutsHtml)
  );

  const allDesignsHtml = [...titlePagesHtml, ...recipeLayoutsHtml];
  fs.writeFileSync(
    path.join(HTML_DIR, 'all-designs.html'),
    documentHtml('Design Lab — All Concepts', allDesignsHtml)
  );

  console.log(`Generated ${titlePages.length} title-page concepts, ${recipeLayouts.length} recipe-layout concepts.`);
  console.log('-> build/html/title-pages.html, recipe-layouts.html, all-designs.html');
}

main();
