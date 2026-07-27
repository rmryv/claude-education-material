'use strict';

const { pageShell, esc } = require('../../src/lib/page');
const { motif } = require('../../src/assets/illustrations');

const INK = '#2b2420';
const INK_SOFT = '#6b5f55';
const ACCENT = '#c97a00';
const ACCENT_STRONG = '#a85f00';
const ACCENT_TINT = '#fbe6bf';
const SECONDARY = '#4c6b4f';
const SECONDARY_TINT = '#e3ecdd';
const LINE = '#e8dfcb';
const CREAM = '#fdf8ee';

function style(css) {
  return `<style>${css}</style>`;
}

function metaTags(recipe) {
  return `
    <span class="tag tag--difficulty">${esc(recipe.difficulty)}</span>
    <span class="tag ${recipe.veg ? 'tag--veg' : 'tag--nonveg'}">${recipe.veg ? 'Veg' : 'Non-veg'}</span>
    ${recipe.equipment.map((e) => `<span class="tag tag--equipment">${esc(e)}</span>`).join('')}
  `;
}

function ingredientsList(recipe, cls) {
  return `<ul class="${cls}">${recipe.ingredients
    .map((i) => `<li><span class="item">${esc(i.item)}</span><span class="qty">${esc(i.quantity)}</span></li>`)
    .join('')}</ul>`;
}

function stepsList(recipe, cls) {
  return `<ol class="${cls}">${recipe.steps.map((s) => `<li>${esc(s)}</li>`).join('')}</ol>`;
}

/* ---- 1. Classic Stacked ---- */
function classicStacked(recipe) {
  return pageShell({
    bleed: false,
    numbered: false,
    contentHtml: `
      ${style(`
        .rl-1 { font-family:'Karla',sans-serif; color:${INK}; height:100%; display:flex; flex-direction:column; }
        .rl-1 h1 { font-family:'Fraunces',serif; font-weight:600; font-size:19pt; color:${INK}; margin-bottom:0.06in; }
        .rl-1 .desc { font-size:8.5pt; color:${INK_SOFT}; margin-bottom:0.1in; }
        .rl-1 .meta { display:flex; flex-wrap:wrap; gap:0.06in; margin-bottom:0.12in; }
        .rl-1 .band { display:flex; align-items:center; gap:0.2in; background:${SECONDARY_TINT}; border-radius:10px; padding:0.12in 0.16in; margin-bottom:0.12in; }
        .rl-1 .band svg { width:0.55in; height:0.55in; flex:none; }
        .rl-1 .band p { font-family:'Fraunces',serif; font-style:italic; font-size:8.5pt; color:${SECONDARY}; }
        .rl-1 .cols { display:flex; gap:0.25in; flex:1; }
        .rl-1 .ing { flex:0 0 40%; }
        .rl-1 .ing li, .rl-1 .steps li { font-size:8pt; margin-bottom:0.05in; }
        .rl-1 .ing h2, .rl-1 .steps h2 { font-family:'Fraunces',serif; font-size:10pt; margin-bottom:0.06in; color:${ACCENT_STRONG}; }
        .rl-1 ul.ing-list { list-style:none; }
        .rl-1 ul.ing-list li { display:flex; justify-content:space-between; border-bottom:1px dotted ${LINE}; padding-bottom:0.02in; }
        .rl-1 ol.steps-list { padding-left:0.18in; }
        .rl-1 .tip { margin-top:auto; background:${ACCENT_TINT}; border-radius:8px; padding:0.1in 0.14in; font-size:7.6pt; }
        .rl-1 .tip strong { color:${ACCENT_STRONG}; }
      `)}
      <div class="rl-1">
        <h1>${esc(recipe.title)}</h1>
        <p class="desc">${esc(recipe.description)}</p>
        <div class="meta">${metaTags(recipe)}<span class="tag" style="background:#eee;">${recipe.totalTimeMinutes} min total</span></div>
        <div class="band">${motif(recipe.illustration.motif, { accent: ACCENT, secondary: SECONDARY, ink: INK })}<p>${esc(recipe.whyItWorks)}</p></div>
        <div class="cols">
          <div class="ing"><h2>Ingredients</h2>${ingredientsList(recipe, 'ing-list')}</div>
          <div class="steps"><h2>Method</h2>${stepsList(recipe, 'steps-list')}</div>
        </div>
        <div class="tip"><strong>Cut the prep time:</strong> ${esc(recipe.cutPrepTimeTip)}</div>
      </div>`,
  });
}

/* ---- 2. Illustration-Forward Split ---- */
function illustrationSplit(recipe) {
  return pageShell({
    bleed: false,
    numbered: false,
    contentHtml: `
      ${style(`
        .rl-2 { font-family:'Karla',sans-serif; color:${INK}; height:100%; display:flex; flex-direction:column; }
        .rl-2 .top { display:flex; gap:0.2in; margin-bottom:0.14in; }
        .rl-2 .art { flex:0 0 42%; background:${ACCENT}; border-radius:14px; display:flex; align-items:center; justify-content:center; padding:0.2in; }
        .rl-2 .art svg { width:1.3in; height:1.3in; }
        .rl-2 .head { flex:1; }
        .rl-2 h1 { font-family:'Fraunces',serif; font-weight:600; font-size:16pt; margin-bottom:0.05in; }
        .rl-2 .desc { font-size:8pt; color:${INK_SOFT}; margin-bottom:0.1in; }
        .rl-2 .meta { display:flex; flex-wrap:wrap; gap:0.05in; }
        .rl-2 .cols { display:flex; gap:0.25in; flex:1; }
        .rl-2 .ing { flex:0 0 38%; }
        .rl-2 h2 { font-family:'Fraunces',serif; font-size:9.5pt; color:${ACCENT_STRONG}; margin-bottom:0.06in; }
        .rl-2 ul.ing-list { list-style:none; }
        .rl-2 ul.ing-list li { display:flex; justify-content:space-between; font-size:7.6pt; border-bottom:1px dotted ${LINE}; padding-bottom:0.02in; margin-bottom:0.03in; }
        .rl-2 ol.steps-list { padding-left:0.16in; font-size:7.6pt; }
        .rl-2 ol.steps-list li { margin-bottom:0.04in; }
        .rl-2 .tip { margin-top:0.1in; background:${SECONDARY_TINT}; border-radius:8px; padding:0.1in; font-size:7.4pt; color:${SECONDARY}; }
      `)}
      <div class="rl-2">
        <div class="top">
          <div class="art">${motif(recipe.illustration.motif, { accent: '#fff', secondary: '#f2d9ab', ink: '#fff' })}</div>
          <div class="head">
            <h1>${esc(recipe.title)}</h1>
            <p class="desc">${esc(recipe.description)}</p>
            <div class="meta">${metaTags(recipe)}</div>
          </div>
        </div>
        <div class="cols">
          <div class="ing"><h2>Ingredients (2)</h2>${ingredientsList(recipe, 'ing-list')}</div>
          <div class="steps"><h2>Method</h2>${stepsList(recipe, 'steps-list')}</div>
        </div>
        <div class="tip"><strong>Shortcut:</strong> ${esc(recipe.cutPrepTimeTip)}</div>
      </div>`,
  });
}

/* ---- 3. Bento-Grid Modular ---- */
function bentoModular(recipe) {
  return pageShell({
    bleed: false,
    numbered: false,
    contentHtml: `
      ${style(`
        .rl-3 { font-family:'Karla',sans-serif; color:${INK}; height:100%; display:grid; grid-template-columns:1fr 1fr; grid-template-rows:auto 1fr 1fr; gap:0.14in; }
        .rl-3-title { grid-column:1/3; }
        .rl-3-title h1 { font-family:'Fraunces',serif; font-weight:600; font-size:17pt; }
        .rl-3-title .meta { display:flex; gap:0.05in; margin-top:0.05in; flex-wrap:wrap; }
        .rl-3-tile { border-radius:12px; padding:0.14in; overflow:hidden; }
        .rl-3-art { background:${ACCENT}; display:flex; align-items:center; justify-content:center; }
        .rl-3-art svg { width:1in; height:1in; }
        .rl-3-why { background:${SECONDARY_TINT}; display:flex; align-items:center; }
        .rl-3-why p { font-family:'Fraunces',serif; font-style:italic; font-size:8pt; color:${SECONDARY}; }
        .rl-3-ing { background:#fff; border:1px solid ${LINE}; }
        .rl-3-steps { background:#fff; border:1px solid ${LINE}; }
        .rl-3-tile h2 { font-family:'Fraunces',serif; font-size:9pt; color:${ACCENT_STRONG}; margin-bottom:0.05in; }
        .rl-3 ul.ing-list { list-style:none; }
        .rl-3 ul.ing-list li { display:flex; justify-content:space-between; font-size:7.2pt; border-bottom:1px dotted ${LINE}; padding-bottom:0.02in; margin-bottom:0.02in; }
        .rl-3 ol.steps-list { padding-left:0.14in; font-size:7.2pt; }
        .rl-3 ol.steps-list li { margin-bottom:0.03in; }
      `)}
      <div class="rl-3">
        <div class="rl-3-title">
          <h1>${esc(recipe.title)}</h1>
          <div class="meta">${metaTags(recipe)}</div>
        </div>
        <div class="rl-3-tile rl-3-art">${motif(recipe.illustration.motif, { accent: '#fff', secondary: '#f2d9ab', ink: '#fff' })}</div>
        <div class="rl-3-tile rl-3-why"><p>${esc(recipe.whyItWorks)}</p></div>
        <div class="rl-3-tile rl-3-ing"><h2>Ingredients</h2>${ingredientsList(recipe, 'ing-list')}</div>
        <div class="rl-3-tile rl-3-steps"><h2>Method</h2>${stepsList(recipe, 'steps-list')}</div>
      </div>`,
  });
}

/* ---- 4. Magazine Sidebar ---- */
function magazineSidebar(recipe) {
  return pageShell({
    bleed: false,
    numbered: false,
    contentHtml: `
      ${style(`
        .rl-4 { font-family:'Karla',sans-serif; color:${INK}; height:100%; display:flex; gap:0.2in; }
        .rl-4-side { flex:0 0 1.3in; display:flex; flex-direction:column; gap:0.1in; }
        .rl-4-side .badge-block { display:flex; flex-direction:column; gap:0.05in; }
        .rl-4-side .art { background:${ACCENT}; border-radius:10px; display:flex; align-items:center; justify-content:center; padding:0.15in; }
        .rl-4-side .art svg { width:0.75in; height:0.75in; }
        .rl-4-side .callout { background:${ACCENT_TINT}; border-radius:8px; padding:0.1in; font-size:7pt; color:${ACCENT_STRONG}; }
        .rl-4-main { flex:1; display:flex; flex-direction:column; }
        .rl-4-main h1 { font-family:'Fraunces',serif; font-weight:600; font-size:17pt; margin-bottom:0.05in; }
        .rl-4-main .desc { font-size:8pt; color:${INK_SOFT}; margin-bottom:0.12in; }
        .rl-4-main h2 { font-family:'Fraunces',serif; font-size:9.5pt; color:${ACCENT_STRONG}; margin-bottom:0.05in; }
        .rl-4 ul.ing-list { list-style:none; column-count:2; column-gap:0.2in; margin-bottom:0.1in; }
        .rl-4 ul.ing-list li { display:flex; justify-content:space-between; gap:0.15in; font-size:7.4pt; border-bottom:1px dotted ${LINE}; padding-bottom:0.02in; margin-bottom:0.02in; break-inside:avoid; }
        .rl-4 ul.ing-list li .item { flex:1 1 auto; min-width:0; }
        .rl-4 ul.ing-list li .qty { flex:0 0 auto; white-space:nowrap; color:${INK_SOFT}; }
        .rl-4 ol.steps-list { padding-left:0.16in; font-size:7.6pt; }
        .rl-4 ol.steps-list li { margin-bottom:0.04in; }
      `)}
      <div class="rl-4">
        <div class="rl-4-side">
          <div class="art">${motif(recipe.illustration.motif, { accent: '#fff', secondary: '#f2d9ab', ink: '#fff' })}</div>
          <div class="badge-block">${metaTags(recipe)}</div>
          <div class="callout"><strong>Shortcut:</strong> ${esc(recipe.cutPrepTimeTip)}</div>
        </div>
        <div class="rl-4-main">
          <h1>${esc(recipe.title)}</h1>
          <p class="desc">${esc(recipe.description)}</p>
          <h2>Ingredients (2)</h2>
          ${ingredientsList(recipe, 'ing-list')}
          <h2>Method</h2>
          ${stepsList(recipe, 'steps-list')}
        </div>
      </div>`,
  });
}

/* ---- 5. Numbered Step-Cards ---- */
function stepCards(recipe) {
  const cards = recipe.steps
    .map(
      (s, i) => `
      <div class="rl-5-card">
        <div class="rl-5-num">${i + 1}</div>
        <p>${esc(s)}</p>
      </div>`
    )
    .join('');
  return pageShell({
    bleed: false,
    numbered: false,
    contentHtml: `
      ${style(`
        .rl-5 { font-family:'Karla',sans-serif; color:${INK}; height:100%; display:flex; flex-direction:column; }
        .rl-5-head { display:flex; align-items:center; gap:0.16in; margin-bottom:0.1in; }
        .rl-5-thumb { width:0.7in; height:0.7in; background:${ACCENT}; border-radius:50%; display:flex; align-items:center; justify-content:center; flex:none; }
        .rl-5-thumb svg { width:0.45in; height:0.45in; }
        .rl-5-head h1 { font-family:'Fraunces',serif; font-weight:600; font-size:15.5pt; }
        .rl-5-head .meta { display:flex; gap:0.05in; flex-wrap:wrap; margin-top:0.04in; }
        .rl-5-ing { font-size:7.6pt; margin-bottom:0.12in; padding:0.08in 0.12in; background:${SECONDARY_TINT}; border-radius:8px; }
        .rl-5-ing strong { color:${SECONDARY}; }
        .rl-5-timeline { flex:1; border-left:2px solid ${LINE}; padding-left:0.18in; display:flex; flex-direction:column; gap:0.08in; }
        .rl-5-card { display:flex; align-items:flex-start; gap:0.1in; position:relative; }
        .rl-5-num { width:0.24in; height:0.24in; border-radius:50%; background:${ACCENT_STRONG}; color:#fff; font-family:'Fraunces',serif; font-weight:700; font-size:8.5pt; display:flex; align-items:center; justify-content:center; flex:none; margin-left:-0.31in; }
        .rl-5-card p { font-size:7.8pt; }
      `)}
      <div class="rl-5">
        <div class="rl-5-head">
          <div class="rl-5-thumb">${motif(recipe.illustration.motif, { accent: '#fff', secondary: '#f2d9ab', ink: '#fff' })}</div>
          <div>
            <h1>${esc(recipe.title)}</h1>
            <div class="meta">${metaTags(recipe)}</div>
          </div>
        </div>
        <div class="rl-5-ing"><strong>Ingredients:</strong> ${recipe.ingredients.map((i) => esc(i.item) + ' (' + esc(i.quantity) + ')').join(', ')}</div>
        <div class="rl-5-timeline">${cards}</div>
      </div>`,
  });
}

/* ---- 6. Minimal Ingredient-Ledger ---- */
function ingredientLedger(recipe) {
  return pageShell({
    bleed: false,
    numbered: false,
    contentHtml: `
      ${style(`
        .rl-6 { font-family:'Karla',sans-serif; color:${INK}; height:100%; }
        .rl-6-head { display:flex; justify-content:space-between; align-items:flex-start; border-bottom:1px solid ${INK}; padding-bottom:0.1in; margin-bottom:0.14in; }
        .rl-6-head h1 { font-family:'Fraunces',serif; font-weight:500; font-size:18pt; }
        .rl-6-thumb { width:0.55in; height:0.55in; flex:none; }
        .rl-6 h2 { font-family:'Fraunces',serif; font-style:italic; font-size:10pt; color:${ACCENT_STRONG}; margin:0.1in 0 0.06in; }
        .rl-6-ledger { list-style:none; }
        .rl-6-ledger li { display:flex; align-items:baseline; font-size:8pt; margin-bottom:0.03in; }
        .rl-6-ledger .item { white-space:nowrap; }
        .rl-6-ledger .fill { flex:1; border-bottom:1px dotted ${INK_SOFT}; margin:0 0.06in; transform:translateY(-0.03in); }
        .rl-6-ledger .qty { white-space:nowrap; color:${INK_SOFT}; }
        .rl-6-prose { font-size:8.3pt; line-height:1.5; }
        .rl-6-prose .step-n { font-family:'Fraunces',serif; font-weight:700; color:${ACCENT_STRONG}; }
      `)}
      <div class="rl-6">
        <div class="rl-6-head">
          <div>
            <h1>${esc(recipe.title)}</h1>
            <div class="meta">${metaTags(recipe)}</div>
          </div>
          <div class="rl-6-thumb">${motif(recipe.illustration.motif, { accent: ACCENT_STRONG, secondary: SECONDARY, ink: INK })}</div>
        </div>
        <h2>Ingredients — for 2</h2>
        <ul class="rl-6-ledger">${recipe.ingredients
          .map((i) => `<li><span class="item">${esc(i.item)}</span><span class="fill"></span><span class="qty">${esc(i.quantity)}</span></li>`)
          .join('')}</ul>
        <h2>Method</h2>
        <p class="rl-6-prose">${recipe.steps.map((s, i) => `<span class="step-n">${i + 1}.</span> ${esc(s)}`).join('  ')}</p>
      </div>`,
  });
}

const concepts = [
  { id: 'classic-stacked', name: 'Classic Stacked', render: classicStacked },
  { id: 'illustration-split', name: 'Illustration-Forward Split', render: illustrationSplit },
  { id: 'bento-modular', name: 'Bento-Grid Modular', render: bentoModular },
  { id: 'magazine-sidebar', name: 'Magazine Sidebar', render: magazineSidebar },
  { id: 'step-cards', name: 'Numbered Step-Cards', render: stepCards },
  { id: 'ingredient-ledger', name: 'Minimal Ingredient-Ledger', render: ingredientLedger },
];

module.exports = { concepts };
