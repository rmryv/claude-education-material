# 1st Grade English Mega Workbook — BrightPath Learning

A **304-page printable PDF worksheet pack** for first-grade English, built to match — and in a few ways exceed — the well-known `learningyay.gumroad.com/l/1stgradeenglish` Gumroad product ("Premium 1st Grade English Worksheets Collection," 328 worksheets, Common Core aligned).

Every page is a no-prep, print-and-go PDF: US Letter size, clean color-coded sections, name/date fields, and clear instructions a first grader can follow independently.

## What's inside

| Section | Pages | Covers |
|---|---:|---|
| 🔵 Phonics | 50 | Short & long vowel sounds, word families (-at, -an, -ig, -ot…), consonant blends, digraphs, beginning & ending sounds |
| 🟣 Sight Words | 82 | 41 high-frequency words × 2 activities each (Read‑Trace‑Write, and Find‑Build‑Use) |
| 🟢 Grammar | 44 | Nouns, verbs, adjectives, articles (a/an), conjunctions, prepositions, capitalization & punctuation |
| 🟠 Reading Comprehension | 72 | 18 original short stories, each with main idea, detail questions, the 5 W's, plus inference or sequencing |
| 🟢 Vocabulary & Word Skills | 31 | Compound words, synonyms, antonyms, plurals, rhyming words |
| 🩷 Writing | 25 | Sentence building, creative writing prompts, handwriting practice |
| ⬛ Answer Key | 11 | Full answer key for every gradable worksheet (phonics, grammar, vocabulary, reading) |

**304 worksheet pages + cover, table of contents, section dividers, and a full answer key = 323 pages total.**

Unlike many budget worksheet packs, this workbook ships with a **genuine answer key** for every objectively-gradable page — not just the open-ended ones.

## Files

Built PDFs live in [`build/pdf/`](build/pdf/):

- `master.pdf` — the complete workbook (cover, TOC, all 6 sections, answer key)
- `phonics.pdf`, `sight-words.pdf`, `grammar.pdf`, `reading-comprehension.pdf`, `vocabulary.pdf`, `writing.pdf` — each section standalone
- `answer-key.pdf` — the answer key booklet on its own

## How it's built

This isn't a folder of hand-made files — it's a small content pipeline, so the whole pack can be regenerated, restyled, or extended by editing data instead of hundreds of individual pages.

```
src/
  lib/          shared page shell + print stylesheet (styles.css, page.js)
  templates/    one JS function per worksheet "type" (trace-and-write, fill-in-the-blank,
                multiple choice, word sort, passage + questions, etc.) — reused across
                every category
  data/         the actual worksheet content: word lists, sentences, passages, questions
  generate.js   reads data + templates, produces one long HTML document per section
                (each worksheet is a page with a CSS page-break)
  render.js     uses headless Chromium (Playwright) to print each HTML document to a
                multi-page PDF at US Letter size, plus grabs a few QA screenshots
```

To rebuild from scratch:

```bash
npm install        # installs Playwright (Chromium is used for HTML → PDF rendering)
npm run build       # = npm run generate && npm run render
```

Output lands in `build/html/` (intermediate, gitignored) and `build/pdf/` (final product).

## Design notes

- **No external assets.** No images, no web fonts, no CDN calls — every worksheet is pure HTML/CSS/SVG-free markup, so the build is fully offline-reproducible and the PDFs are lightweight (~7 MB for all 323 pages combined).
- **Category color-coding** makes it easy to flip to the right section, printed or on-screen.
- **Answer keys are generated from the same data** that drives the worksheets, so they can never drift out of sync with the questions.
- **Common Core–aligned scope**: phonemic awareness & phonics (RF.1.2–RF.1.3), high-frequency word recognition (RF.1.3.g), key ideas & details / craft & structure in reading (RL.1.1–RL.1.3), conventions of grammar (L.1.1), and writing (W.1.1–W.1.3).

## License / use

Personal and classroom use. Built as an original, from-scratch product — no content, images, or code were copied from the reference Gumroad listing; only its general topic scope (phonics, sight words, grammar, reading comprehension, vocabulary, writing) was used as a market benchmark.
