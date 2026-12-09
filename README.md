# A Journey Through the Frontier Models (2022–2026)

An illustrated, source-backed timeline of frontier AI models built with plain **HTML, CSS, and JavaScript**.

## Files

- `index.html` — Layout with scroll-synced left navigation, hero overview map, 12 milestones, turning points, and official lab curves
- `styles.css` — Modern editorial styling (`Newsreader`, `Inter`, `JetBrains Mono`)
- `data.js` — All 12 milestones, verbatim tweets and excerpts, benchmark data, and references to the 3 official charts
- `app.js` — SVG chart builders, scroll-synced TOC with active progress fill and sub-point tracking, and lightbox zoom
- `assets/` — Official OpenAI & Anthropic charts (`openai-pretraining-loss.png`, `anthropic-pretraining-loss.png`, `anthropic-openai-eci.jpg`)

## Run locally

Open `index.html` directly in a browser, or serve the folder locally:

```powershell
python -m http.server 8765
```
