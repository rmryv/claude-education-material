# Rocket Squad Learning Lab — Style Sampler

Follow-up to the 5-design comparison: the user picked **Rocket Squad Learning Lab**. This sampler tests the two things flagged as not-yet-locked — mascot illustration *style* and *typography* — each independently, so neither judgment confounds the other.

## Mascot styles (`build/qa/mascot-styles-*.png`, or `build/pdf/style-sampler.pdf` pages 1-2)

Same two characters — Ziggy the Rocket + Twinkle the Star — drawn 6 different ways:

1. **Flat Bold** — refined flat vector, two-tone shading, no gradients. Cheapest to print, ages well.
2. **Soft Gloss** — gradients + blurred drop shadow + glassy highlight. Polished "app icon" feel.
3. **Sticker Die-Cut** — white sticker-card backing + bold ink outlines, like a printed sticker sheet.
4. **Papercraft Layered** — muted tones, organic edges, stacked-layer shadows. Looks hand-cut from paper.
5. **Kawaii/Chibi** — oversized round body, huge sparkly eyes, blush. Maximum cute, skews younger.
6. **Badge/Emblem** — mission-patch treatment. Works as a logo/stamp mark, not a page mascot.

All hand-coded SVG (no raster/AI image generation available in this environment — confirmed via tool search before starting). That's a feature here, not a limitation: vector stays crisp at any print size and is trivial to recolor for future books.

## Typography (`build/qa/typography.png`, page 3 of the PDF)

4 genuinely distinct font pairings (first pass used 3 similar "rounded" fonts that looked too alike side by side — swapped two out for real contrast), shown with real sample copy (title / instruction / body):

- **Fredoka + Nunito** — playful & bubbly
- **Poppins + Poppins** — clean, modern, single family
- **Bungee + Nunito Sans** — bold poster/mission-patch energy (matches the rocket theme well)
- **Patrick Hand + Nunito** — warm, handwritten storybook feel

Fonts are open-license (SIL OFL, Google Fonts), downloaded once into `fonts/` and embedded via local `@font-face` — self-contained, no runtime network dependency.

## Rebuild

```
node generate.js && node render-pdf.js
```

## Files
- `assets/mascot-styles.js` — the 6 style-rendering functions + shared `twinkleAt()` helper (keeps Twinkle's face legible at any scale)
- `content.js` — style list + font pairing definitions + sample copy
- `fonts/` — downloaded `.ttf` files + `fonts.css`
- `styles.css` — comparison-page layout (neutral, not brand-styled — this is a decision tool, not a finished page)
- `generate.js` / `render-pdf.js` — same Playwright HTML→PDF pattern used throughout `design-lab/`
