# A Journey Through the Frontier Models (2022–2026)

An illustrated, source-backed timeline of frontier AI models — from ChatGPT (Nov 2022) to GPT-6.2 Astra, Claude Mythos Preview, and the late-2026 pretraining loss & ECI disclosures by OpenAI and Anthropic.

- **Live Demo:** [thedarkhawk2002.github.io/frontier-models-journey](https://thedarkhawk2002.github.io/frontier-models-journey/)
- **Repository:** [github.com/TheDarkHawk2002/frontier-models-journey](https://github.com/TheDarkHawk2002/frontier-models-journey)

## Stack & Structure

Plain, zero-build **HTML, CSS, and JavaScript** with content separated from rendering:

- `index.html` — Page structure with scroll-synced left navigation, hero overview map, 12 milestones, turning points, and official lab curves
- `styles.css` — Editorial typography (`Newsreader`, `Inter`, `JetBrains Mono`) and responsive mobile bar
- `data.js` — All 12 milestones, verbatim tweets and excerpts, benchmark data, turning-point ratings, and official chart metadata
- `app.js` — Custom SVG chart renderers, scroll-spy TOC with progress indicator, and click-to-zoom lightbox
- `assets/` — Official OpenAI & Anthropic charts (`openai-pretraining-loss.png`, `anthropic-pretraining-loss.png`, `anthropic-openai-eci.jpg`)

## How I built & reviewed this

I built this project by steering AI coding and browser-review agents end-to-end instead of hand-writing boilerplate:

- **Research & verification:** Compiled primary sources (OpenAI, Anthropic, DeepSeek, METR, SWE-bench, UBS/Reuters, FLI, CAIS), kept all quotes in their original language, and verified direct links to tweets and papers.
- **Design iteration:** Reworked an initial card-heavy draft into a clean, editorial layout inspired by `ai-2027.com` and cut unnecessary copy down to scannable takeaways.
- **QA & fixes:** Tested desktop (`1440px`) and mobile (`390px`) in a live browser, fixing SVG label clipping, TOC metric overflow, a mobile `offsetParent` scroll-sync bug, and replacing arbitrary percentage guesses with a qualitative `Low / Med / High` scale.

## Run locally

Open `index.html` directly in your browser, or serve locally:

```powershell
python -m http.server 8765
```
