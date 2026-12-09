# A Journey Through the Frontier Models (2022–2026)

An illustrated, source-backed chronicle of frontier AI models — from ChatGPT (Nov 2022) to GPT-6.2 Astra, Claude Mythos Preview, and the late-2026 pretraining loss & ECI disclosures by OpenAI and Anthropic.

- **Repository:** [github.com/TheDarkHawk2002/frontier-models-journey](https://github.com/TheDarkHawk2002/frontier-models-journey)
- **Live Demo (GitHub Pages):** [thedarkhawk2002.github.io/frontier-models-journey](https://thedarkhawk2002.github.io/frontier-models-journey/) *(enable Pages on `main` / root in repo Settings)*

## Architecture

Zero-build vanilla **HTML, CSS, and JavaScript** with a clean separation of content and rendering:

- `index.html` — Semantic layout with a scroll-synced left Table of Contents, hero overview map, 12 milestones, turning points, and official lab curves
- `styles.css` — Editorial typography (`Newsreader`, `Inter`, `JetBrains Mono`) and responsive mobile bar
- `data.js` — Structured dataset for all 12 milestones, verbatim tweets/excerpts, benchmark figures, qualitative turning-point ratings, and official chart metadata
- `app.js` — Custom SVG chart renderers (horizontal bars, dumbbells, paired bars, log-scale METR horizon, dual shock panels), scroll-spy navigation, and click-to-zoom lightbox
- `assets/` — Official OpenAI & Anthropic charts (`openai-pretraining-loss.png`, `anthropic-pretraining-loss.png`, `anthropic-openai-eci.jpg`)

## How this was built & reviewed (Agentic Workflow)

This project was directed and iteratively refined using AI coding and browser-review agents rather than hand-coding every line:

1. **Research & sourcing:** Gathered primary sources (OpenAI, Anthropic, DeepSeek, METR, SWE-bench, UBS/Reuters, FLI, CAIS) and verified direct links to original tweets and papers.
2. **Design direction:** Iterated from a standard SaaS layout toward an airy editorial style inspired by `ai-2027.com`, cutting unnecessary copy and keeping all primary quotes in their original language.
3. **Visual QA & bug fixing:** Ran automated browser inspections on a local server to catch and fix real UI issues — including clipped SVG axis labels, 2-line TOC metric overflow, right-edge hero label clipping, and replacing arbitrary percentage estimates with an honest 3-step qualitative scale (`Low / Med / High`).

## Run locally

Open `index.html` directly in your browser, or start a local static server:

```powershell
python -m http.server 8765
```
