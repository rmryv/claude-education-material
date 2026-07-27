# Hostel Rasoi

**Fuss-free healthy Indian recipes for two — made for hostel life.**

Hostel Rasoi is a simple static cookbook of 14 healthy Indian recipes, every one scaled for exactly two servings and cookable with nothing more than a kettle, an induction cooktop, a microwave, and/or an air fryer. No full kitchen, no obscure ingredients, no accounts, no backend — just search, filter by whatever gear is in your room, and cook.

## Who it's for

Bachelors and students living in hostels or PGs with shared or tiny kitchens, limited gear, and a craving for healthy-ish, tasty Indian food without long prep or heavy frying. Built mobile-first for flaky campus wifi and a phone in one hand.

## Features

- **14 complete recipes**, each scaled for exactly 2 servings, covering breakfast, lunch/dinner, snacks, and a light sweet
- **Client-side search** across recipe titles, descriptions, ingredients, and tags
- **Equipment filters** — Kettle, Induction, Microwave, Air Fryer, No-cook — that combine with search
- **Print-friendly recipe pages** for a clean, ink-saving printout
- **Deep-linkable recipes** via `recipe.html?id=<recipe-id>`
- **Static deploy anywhere** — GitHub Pages, Netlify, Cloudflare Pages, or a local server

## Stack

Plain HTML5, CSS3, and vanilla JavaScript only. Recipe content lives in a single JSON file (`data/recipes.json`). No frameworks, no build step, no npm dependencies, no CDNs, no analytics, no tracking.

## Running locally

Because the site loads recipe data with `fetch('data/recipes.json')`, it needs to be served over HTTP — most browsers block `fetch` on `file://` URLs for security reasons, so opening `index.html` directly by double-clicking it may show a fetch error instead of your recipes.

From the repository root, run one of:

```bash
python3 -m http.server 8080
# or
npx serve
```

Then open `http://localhost:8080` in your browser.

## Deploying

Because every page uses relative paths from the repository root (`css/styles.css`, `js/app.js`, `data/recipes.json`), **deploy the repository root as the site root** — don't nest the site inside a subfolder unless your host's base path is configured to match.

- **GitHub Pages**: Settings → Pages → deploy from the `main` branch, root folder. `.nojekyll` is already included so Pages serves the files as-is.
- **Netlify / Cloudflare Pages**: drag-and-drop the repository folder, or connect the repo with an empty build command and the repository root as the publish directory.

## Adding a recipe

Append a new object to the array in `data/recipes.json` following the existing schema:

- `id` must be unique, kebab-case, and URL-safe (`[a-z0-9-]+`)
- `servings` must be `2`
- `equipment` values may only be `"kettle"`, `"induction"`, `"microwave"`, `"air-fryer"`, or `"no-cook"`
- `totalTimeMinutes` must equal `prepTimeMinutes + cookTimeMinutes`
- `difficulty` is `"Easy"` or `"Medium"`
- `ingredients` needs at least 3 entries (`{ "item": "...", "quantity": "..." }`), `steps` at least 3, `healthyNotes` and `hostelTips` at least 1 each; `variations` may be an empty array

Save the file and refresh the page — no build step required.

## Troubleshooting

- **Blank page or "Loading recipes…" forever**: you likely opened the file directly (`file://`). Serve it with a local static server instead (see above).
- **"Something went wrong" error with a Retry button**: the JSON failed to load or parse. Check the browser console, confirm `data/recipes.json` is valid JSON, and click Retry once fixed.
- **Filters show zero recipes**: your search text and equipment filter combine with AND logic — click "Clear filters" to reset both.
- **Print looks off**: recipe pages have a dedicated print stylesheet that hides navigation and buttons — use your browser's print preview (Ctrl/Cmd+P) on a recipe detail page, not the home page.

## License

MIT — see [LICENSE](LICENSE).

## Author

Abhishek Pandey
