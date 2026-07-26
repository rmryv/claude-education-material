# Workbook Series — Design Lab

Five candidate visual identities for a new "Ultimate Workbook"-style early learning series (inspired by Pegasus's *Ultimate Workbook for Children* line — 300+ activities, age-banded 3+, multi-subject: alphabet, numbers, phonics, world around us, reasoning, life skills). Same 4-page content sample is rendered through all 5 so they can be compared side by side before committing to one.

## The 5 designs

| # | Series Name | Mascot | Concept | Palette |
|---|---|---|---|---|
| 1 | **Rocket Squad Learning Lab** | Ziggy the Rocket + Twinkle | Space adventure — dark "mission control" header, starfield, mission-badge page tags | Deep navy, violet, hot pink, sunshine yellow, teal |
| 2 | **Buddy's Forest Friends** | Buddy the Bear Cub | Woodland cozy — wood-sign header, leaf-shaped instruction box, warm cream page | Forest green, honey amber, berry red, cream |
| 3 | **Sunny Days Club** | Sunny (sunglasses) + rainbow | Bright preschool energy — scalloped sky header, polka-dot background, cloud instruction bubble | Sunshine yellow, coral, sky blue, grass green |
| 4 | **Professor Hoot's Academy** | Professor Hoot the Owl | Classic scholarly — maroon/gold double-rule border, ribbon-banner title, "heirloom textbook" feel | Maroon, navy, brass gold, parchment cream |
| 5 | **Doodle Pals** | Pip the Pencil | Scrapbook hand-drawn — notebook rule-lines, washi-tape corners, torn-paper title, pushpin note | Coral, teal, mustard, lavender |

Every mascot and icon is hand-coded SVG (no external image assets), so the whole thing is self-contained and infinitely re-colorable.

## The 4-page test suite

Identical content, run through each theme:
1. **Cover** — series branding, mascot hero, level/tagline
2. **Letters & Sounds** — big trace letter + picture-circle activity
3. **Count & Match** — count-the-stars-and-circle-the-number
4. **World Around Us** — odd-one-out + size comparison reasoning

## Files

- `build/pdf/rocket.pdf`, `forest.pdf`, `sunny.pdf`, `academy.pdf`, `doodle.pdf` — each design's 4-page sample, standalone
- `build/pdf/all-designs.pdf` — all 5, back to back, for quick side-by-side flipping

## Structure

```
themes/config.js      5 theme definitions: palette, mascot name/blurb, concept notes
assets/mascots.js     hand-coded SVG mascot per theme
assets/icons.js       shared recolorable icon set (apple, ball, sun, star, fish, tree)
content.js            theme-agnostic 4-page test-suite content
render.js             assembles page HTML per theme (theme-specific header/instruction chrome)
styles.css            shared page mechanics + one CSS block per theme
generate.js           writes build/html/<theme>.html + 00-all-designs.html
render-pdf.js         Playwright: HTML -> PDF (US Letter), + QA screenshots of every page
```

Rebuild: `node generate.js && node render-pdf.js` (from this directory).

## Next step

Pick a favorite (or mix elements — e.g. a mascot from one, a palette from another) and we build out the full series on that identity: more levels/ages, the full 300+-activity page set per book, and a proper answer-key/parent-guide section.
