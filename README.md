# Ziggy's 1st Grade English Mission Pack — Rocket Squad Learning Lab

A **304-page printable PDF worksheet pack** for first-grade English, built to match — and in a few ways exceed — the well-known `learningyay.gumroad.com/l/1stgradeenglish` Gumroad product ("Premium 1st Grade English Worksheets Collection," 328 worksheets, Common Core aligned).

Every page is a no-prep, print-and-go PDF: US Letter size, Ziggy the Rocket and Twinkle the Star guiding every "mission," clean color-coded sections, name/date fields, and clear instructions a first grader can follow independently.

This is the **branded flagship book** for the Rocket Squad Learning Lab series — the identity was chosen through an explicit design process (5 candidate series identities compared side by side, then 6 mascot illustration styles and 4 font pairings sampled against the winner) before this book was built. See [`design-lab/`](design-lab/) for that process.

## Brand identity

- **Series**: Rocket Squad Learning Lab — space-mission framing ("Mission 1: Phonics," etc.)
- **Mascots**: Ziggy the Rocket + Twinkle the Star, kawaii/chibi style (oversized round bodies, huge sparkly eyes, blush) — hand-coded SVG, no raster/AI-generated images
- **Typography**: Patrick Hand (titles — warm, handwritten) + Nunito (body/instructions — clean, readable), both open-license (SIL OFL) Google Fonts, embedded locally
- **Palette**: violet `#7C3AED` · pink `#FF3EA5` · yellow `#FFD93D` · teal `#2FE0C9` · deep-space navy `#1B1464`, with each of the 6 content sections tinted from that same family so the whole book reads as one brand rather than six unrelated colors

## What's inside

| Section | Pages | Covers |
|---|---:|---|
| Phonics | 50 | Short & long vowel sounds, word families (-at, -an, -ig, -ot…), consonant blends, digraphs, beginning & ending sounds |
| Sight Words | 82 | 41 high-frequency words × 2 activities each (Read‑Trace‑Write, and Find‑Build‑Use) |
| Grammar | 44 | Nouns, verbs, adjectives, articles (a/an), conjunctions, prepositions, capitalization & punctuation |
| Reading Comprehension | 72 | 18 original short stories, each with main idea, detail questions, the 5 W's, plus inference or sequencing |
| Vocabulary & Word Skills | 31 | Compound words, synonyms, antonyms, plurals, rhyming words |
| Writing | 25 | Sentence building, creative writing prompts, handwriting practice |
| Answer Key | 11 | Full answer key for every gradable worksheet (phonics, grammar, vocabulary, reading) |
| Certificate of Completion | 1 | "Mission Complete!" certificate, signed by Ziggy |

**304 worksheet pages + cover, table of contents, mission dividers, answer key, and certificate = 324 pages total.**

Unlike many budget worksheet packs, this workbook ships with a **genuine answer key** for every objectively-gradable page — not just the open-ended ones.

## Files

Built PDFs live in [`build/pdf/`](build/pdf/):

- `master.pdf` — the complete workbook (cover, TOC, all 6 missions, answer key, certificate)
- `phonics.pdf`, `sight-words.pdf`, `grammar.pdf`, `reading-comprehension.pdf`, `vocabulary.pdf`, `writing.pdf` — each section standalone
- `answer-key.pdf` — the answer key booklet on its own
- `certificate.pdf` — the certificate of completion on its own, for reprinting

## How it's built

This isn't a folder of hand-made files — it's a small content pipeline, so the whole pack can be regenerated, restyled, or extended by editing data instead of hundreds of individual pages.

```
src/
  lib/          shared page shell + print stylesheet (styles.css, page.js) — this is the
                brand layer: fonts, colors, mascot placement, cover/instruction voice
  assets/       hand-coded SVG mascots (mascots.js — Ziggy + Twinkle)
  fonts/        Patrick Hand + Nunito .ttf files + fonts.css (@font-face, embedded locally)
  templates/    one JS function per worksheet "type" (trace-and-write, fill-in-the-blank,
                multiple choice, word sort, passage + questions, etc.) — reused across
                every category, brand-agnostic (only calls lib/page.js helpers)
  data/         the actual worksheet content: word lists, sentences, passages, questions
                — unchanged since the original build; this rebrand only touched the visual layer
  generate.js   reads data + templates, produces one long HTML document per section
                (each worksheet is a page with a CSS page-break)
  render.js     uses headless Chromium (Playwright) to print each HTML document to a
                multi-page PDF at US Letter size, plus grabs QA screenshots
```

To rebuild from scratch:

```bash
npm install        # installs Playwright (Chromium is used for HTML → PDF rendering)
npm run build       # = npm run generate && npm run render
```

Output lands in `build/html/` (intermediate, gitignored) and `build/pdf/` (final product).

## Design notes

- **No raster/AI-generated images.** Every mascot and decorative element is hand-coded SVG — no image generation tool is available in this environment, and vector is arguably better suited anyway: crisp at any print size, tiny file footprint, trivial to recolor for future books in the series.
- **Fonts are embedded, not system-dependent.** Patrick Hand and Nunito are bundled as local `.ttf` files with `@font-face`, so the PDFs render identically regardless of what's installed on the machine that builds them.
- **Category color-coding**, now palette-consistent — every section's accent color is drawn from the same 4-color brand family instead of an arbitrary rainbow.
- **Answer keys are generated from the same data** that drives the worksheets, so they can never drift out of sync with the questions.
- **Print-compatible from day one**: US Letter trim, safe margins — this is also a valid Amazon KDP paperback trim, so a print edition later is a light lift, not a redo.
- **Common Core–aligned scope**: phonemic awareness & phonics (RF.1.2–RF.1.3), high-frequency word recognition (RF.1.3.g), key ideas & details / craft & structure in reading (RL.1.1–RL.1.3), conventions of grammar (L.1.1), and writing (W.1.1–W.1.3).

## License / use

Personal and classroom use. Built as an original, from-scratch product — no content, images, or code were copied from the reference Gumroad listing; only its general topic scope (phonics, sight words, grammar, reading comprehension, vocabulary, writing) was used as a market benchmark.
