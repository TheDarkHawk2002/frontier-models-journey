(() => {
  // ---------- Constants ----------
  const W = 720;
  const C = {
    accent: "#2a623d",
    crimson: "#9b1c1c",
    ink: "#17171a",
    muted: "#bdbab0",
    track: "#f1efe8",
    text: "#55544f",
    faint: "#a3a199",
    grid: "#ebe8df",
    soft: "#e6efe8"
  };
  const SANS = "Inter, system-ui, sans-serif";
  const MONO = "JetBrains Mono, monospace";

  const $ = (sel) => document.querySelector(sel);
  const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  const tw = (str, size, mono) => String(str).length * size * (mono ? 0.62 : 0.62);
  const maxW = (arr, size, mono) => Math.max(...arr.map((s) => tw(s, size, mono)));
  const host = (url) => {
    try { return new URL(url).hostname.replace(/^www\./, ""); } catch { return "source"; }
  };
  const ordinal = (n) => {
    const s = n % 100;
    if (s >= 11 && s <= 13) return `${n}th`;
    return n + ({ 1: "st", 2: "nd", 3: "rd" }[n % 10] || "th");
  };

  const svgWrap = (h, body, label) =>
    `<svg viewBox="0 0 ${W} ${h}" role="img" aria-label="${esc(label)}">${body}</svg>`;
  const text = (x, y, str, o = {}) =>
    `<text x="${x.toFixed(1)}" y="${y.toFixed(1)}" font-family="${o.mono ? MONO : SANS}" font-size="${o.size || 12}" font-weight="${o.weight || 400}" fill="${o.fill || C.ink}" text-anchor="${o.anchor || "start"}">${esc(str)}</text>`;
  const rect = (x, y, w, h, fill, rx = 4) =>
    `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${Math.max(0, w).toFixed(1)}" height="${h}" rx="${rx}" fill="${fill}" />`;

  const toneColor = (row) =>
    row.hi ? C.accent : row.tone === "crimson" ? C.crimson : row.tone === "ink" ? C.ink : C.muted;
  const toneText = (row) => (toneColor(row) === C.muted ? C.text : toneColor(row));

  // Generic horizontal bars inside an area
  function hbars(rows, max, x0, areaW, y0, o = {}) {
    const rowH = o.rowH || 30;
    const barH = o.barH || 18;
    const labelW = maxW(rows.map((r) => r.label), 12) + 14;
    const reserve = maxW(rows.map((r) => r.text), 12, true) + 14;
    const barMax = areaW - labelW - reserve;
    let s = "";
    rows.forEach((r, i) => {
      const y = y0 + i * rowH;
      const bx = x0 + labelW;
      const bw = Math.max(3, (r.value / max) * barMax);
      s += text(bx - 10, y + barH / 2 + 4, r.label, { anchor: "end", weight: r.hi ? 600 : 400 });
      s += rect(bx, y, barMax, barH, C.track);
      s += rect(bx, y, bw, barH, toneColor(r));
      s += text(bx + bw + 8, y + barH / 2 + 4, r.text, { mono: true, weight: 700, fill: toneText(r) });
    });
    return { s, h: rows.length * rowH };
  }

  // ---------- Chart builders ----------
  function buildChart(key) {
    const cfg = INLINE_CHARTS[key];
    if (!cfg) return "";

    switch (cfg.type) {
      case "hbar": {
        const r = hbars(cfg.rows, cfg.max, 0, W, 4);
        return svgWrap(r.h + 2, r.s, cfg.title);
      }

      case "dumbbell": {
        const labelW = maxW(cfg.rows.map((r) => r.label), 12) + 18;
        const reserve = 126;
        const plotW = W - labelW - reserve;
        const sx = (v) => labelW + (v / 100) * plotW;
        const h = 36 + cfg.rows.length * 40;
        let s = "";
        [0, 25, 50, 75, 100].forEach((t) => {
          s += `<line x1="${sx(t)}" y1="22" x2="${sx(t)}" y2="${h - 6}" stroke="${C.grid}" />`;
          s += text(sx(t), 13, t, { mono: true, size: 10, fill: C.faint, anchor: "middle" });
        });
        const lx = W - reserve + 34;
        s += `<circle cx="${lx}" cy="9" r="4" fill="${C.muted}" />` + text(lx + 8, 13, "GPT-3.5", { size: 10, fill: C.text });
        s += `<circle cx="${lx}" cy="24" r="4" fill="${C.accent}" />` + text(lx + 8, 28, "GPT-4", { size: 10, fill: C.accent, weight: 600 });
        cfg.rows.forEach((r, i) => {
          const y = 44 + i * 40;
          const x1 = sx(r.from);
          const x2 = sx(r.to);
          s += text(labelW - 12, y + 4, r.label, { anchor: "end" });
          s += `<line x1="${x1}" y1="${y}" x2="${x2}" y2="${y}" stroke="${C.accent}" stroke-width="3" stroke-opacity="0.35" />`;
          s += `<circle cx="${x1}" cy="${y}" r="5" fill="${C.muted}" />`;
          s += `<circle cx="${x2}" cy="${y}" r="6.5" fill="${C.accent}" />`;
          s += text(x1, y + 18, r.from, { mono: true, size: 10, fill: C.faint, anchor: "middle" });
          s += text(x2 + 12, y + 4, `${ordinal(r.to)} (+${r.to - r.from})`, { mono: true, size: 11.5, weight: 700, fill: C.accent });
        });
        return svgWrap(h, s, cfg.title);
      }

      case "paired": {
        const colA = C[cfg.a.color] || C.accent;
        const colB = C[cfg.b.color] || C.muted;
        const labelW = maxW(cfg.rows.map((r) => r.label), 12) + 16;
        const reserve = 60;
        const barMax = W - labelW - reserve;
        const h = 32 + cfg.rows.length * 46;
        let s = "";
        s += rect(labelW, 2, 10, 10, colA, 2) + text(labelW + 16, 11, cfg.a.name, { size: 11, weight: 600, fill: colA });
        const bx = labelW + 32 + tw(cfg.a.name, 11);
        s += rect(bx, 2, 10, 10, colB, 2) + text(bx + 16, 11, cfg.b.name, { size: 11, fill: C.text });
        cfg.rows.forEach((r, i) => {
          const y = 28 + i * 46;
          const wa = (r.a / 100) * barMax;
          const wb = (r.b / 100) * barMax;
          s += text(labelW - 12, y + 16, r.label, { anchor: "end" });
          s += rect(labelW, y, barMax, 14, C.track, 3) + rect(labelW, y, wa, 14, colA, 3);
          s += text(labelW + wa + 8, y + 11, `${r.a}%`, { mono: true, size: 11, weight: 700, fill: colA });
          s += rect(labelW, y + 18, wb, 10, colB, 3);
          s += text(labelW + wb + 8, y + 27, `${r.b}%`, { mono: true, size: 10, fill: C.text });
        });
        return svgWrap(h, s, cfg.title);
      }

      case "o1": {
        const areaW = 390;
        const labelW = maxW(cfg.rows.map((r) => r.label), 12) + 14;
        const barMax = areaW - labelW - 52;
        let s = "";
        s += rect(labelW, 2, 10, 10, C.accent, 2) + text(labelW + 16, 11, "o1", { size: 11, weight: 600, fill: C.accent });
        s += rect(labelW + 46, 2, 10, 10, C.muted, 2) + text(labelW + 62, 11, "GPT-4o", { size: 11, fill: C.text });
        cfg.rows.forEach((r, i) => {
          const y = 28 + i * 46;
          const wa = (r.a / 100) * barMax;
          const wb = (r.b / 100) * barMax;
          s += text(labelW - 10, y + 16, r.label, { anchor: "end" });
          s += rect(labelW, y, barMax, 14, C.track, 3) + rect(labelW, y, wa, 14, C.accent, 3);
          s += text(labelW + wa + 6, y + 11, `${r.a}`, { mono: true, size: 11, weight: 700, fill: C.accent });
          s += rect(labelW, y + 18, wb, 10, C.muted, 3);
          s += text(labelW + wb + 6, y + 27, `${r.b}`, { mono: true, size: 10, fill: C.text });
        });
        // Right: illustrative test-time scaling curve
        const px = 446, py = 26, pw = 260, ph = 112;
        s += `<line x1="420" y1="4" x2="420" y2="168" stroke="${C.grid}" />`;
        s += text(px, 13, "Accuracy vs. thinking time", { size: 11, weight: 600 });
        s += `<line x1="${px}" y1="${py + ph}" x2="${px + pw}" y2="${py + ph}" stroke="${C.ink}" />`;
        s += `<line x1="${px}" y1="${py}" x2="${px}" y2="${py + ph}" stroke="${C.ink}" />`;
        const pts = [[0.04, 0.86], [0.22, 0.7], [0.4, 0.55], [0.58, 0.41], [0.77, 0.27], [0.96, 0.14]];
        const d = pts.map((p, i) => `${i ? "L" : "M"} ${px + p[0] * pw} ${py + p[1] * ph}`).join(" ");
        s += `<path d="${d} L ${px + 0.96 * pw} ${py + ph} L ${px + 0.04 * pw} ${py + ph} Z" fill="${C.soft}" />`;
        s += `<path d="${d}" fill="none" stroke="${C.accent}" stroke-width="2.5" />`;
        pts.forEach((p) => (s += `<circle cx="${px + p[0] * pw}" cy="${py + p[1] * ph}" r="3.5" fill="#fff" stroke="${C.accent}" stroke-width="2" />`));
        s += text(px + pw, py + ph + 16, "test-time compute (log) →", { size: 10, fill: C.text, anchor: "end" });
        s += text(px, py + ph + 30, "Illustrative, after OpenAI's chart", { size: 9.5, fill: C.faint });
        return svgWrap(172, s, cfg.title);
      }

      case "deepseek": {
        let s = "";
        s += text(0, 13, "API price, $ per 1M output tokens", { size: 11, weight: 600 });
        const base = 152;
        const full = 108;
        const hR1 = Math.max(3, (full * 2.19) / 60);
        s += rect(30, base - full, 72, full, C.muted, 4);
        s += text(66, base - full - 8, "$60", { mono: true, weight: 700, anchor: "middle" });
        s += text(66, base + 18, "OpenAI o1", { size: 11, anchor: "middle", fill: C.text });
        s += rect(140, base - hR1, 72, hR1, C.accent, 2);
        s += text(176, base - hR1 - 8, "$2.19", { mono: true, weight: 700, fill: C.accent, anchor: "middle" });
        s += text(176, base + 18, "DeepSeek-R1", { size: 11, anchor: "middle", weight: 600 });
        s += rect(132, 62, 88, 26, C.soft, 13);
        s += text(176, 79, "−96%", { mono: true, weight: 700, fill: C.accent, anchor: "middle" });
        s += `<line x1="270" y1="4" x2="270" y2="172" stroke="${C.grid}" />`;
        s += text(296, 13, "Largest single-day market-cap losses", { size: 11, weight: 600 });
        const rows = cfg.stocks.map((r) => ({ label: r.label, value: r.loss, text: `−$${r.loss}B`, tone: r.hi ? "crimson" : undefined }));
        s += hbars(rows, 600, 296, W - 296, 32, { rowH: 34, barH: 20 }).s;
        return svgWrap(176, s, cfg.title);
      }

      case "metr": {
        const h = 250;
        const pad = { top: 28, right: 24, bottom: 56, left: 56 };
        const plotW = W - pad.left - pad.right;
        const plotH = h - pad.top - pad.bottom;
        const lo = Math.log10(0.02), hi = Math.log10(500);
        const n = cfg.points.length;
        const sx = (i) => pad.left + 28 + (i / (n - 1)) * (plotW - 56);
        const sy = (m) => pad.top + ((hi - Math.log10(m)) / (hi - lo)) * plotH;
        let s = "";
        [[0.1, "6 s"], [1, "1 min"], [10, "10 min"], [60, "1 h"], [240, "4 h"]].forEach(([m, l]) => {
          s += `<line x1="${pad.left}" y1="${sy(m)}" x2="${W - pad.right}" y2="${sy(m)}" stroke="${C.grid}" />`;
          s += text(pad.left - 10, sy(m) + 4, l, { mono: true, size: 10, fill: C.faint, anchor: "end" });
        });
        const pts = cfg.points.map((p, i) => [sx(i), sy(p.minutes)]);
        const d = pts.map((p, i) => `${i ? "L" : "M"} ${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(" ");
        s += `<path d="${d} L ${pts[n - 1][0]} ${h - pad.bottom} L ${pts[0][0]} ${h - pad.bottom} Z" fill="${C.soft}" opacity="0.7" />`;
        s += `<line x1="${pad.left}" y1="${h - pad.bottom}" x2="${W - pad.right}" y2="${h - pad.bottom}" stroke="${C.ink}" />`;
        s += `<path d="${d}" fill="none" stroke="${C.accent}" stroke-width="2.5" />`;
        cfg.points.forEach((p, i) => {
          const [x, y] = pts[i];
          s += `<circle cx="${x}" cy="${y}" r="4.5" fill="#fff" stroke="${C.accent}" stroke-width="2.2" />`;
          s += text(x, y - 12, p.text, { mono: true, size: 11, weight: 700, fill: C.accent, anchor: "middle" });
          s += text(x, h - pad.bottom + 20, p.label, { size: 11, anchor: "middle" });
          s += text(x, h - pad.bottom + 35, p.year, { mono: true, size: 10, fill: C.faint, anchor: "middle" });
        });
        return svgWrap(h, s, cfg.title);
      }

      case "autonomy": {
        const rows = cfg.rows.map((r) => ({ ...r, tone: r.hi ? "crimson" : undefined, hi: false, bold: r.hi }));
        rows.forEach((r) => { if (r.bold) r.tone = "crimson"; });
        const bars = hbars(rows, 7.2, 0, 530, 6, { rowH: 32, barH: 20 });
        let s = bars.s;
        const lx = 570;
        s += text(lx, 13, "Anthropic safety level", { size: 11, weight: 600 });
        [["ASL-2", "Claude 3 / 3.5", false], ["ASL-3", "Opus 4 onward", true]].forEach(([lvl, d, on], i) => {
          const y = 26 + i * 50;
          s += `<rect x="${lx}" y="${y}" width="150" height="40" rx="8" fill="${on ? C.crimson : "#fff"}" stroke="${on ? C.crimson : C.muted}" />`;
          s += text(lx + 14, y + 17, lvl, { mono: true, weight: 700, fill: on ? "#fff" : C.ink });
          s += text(lx + 14, y + 31, d, { size: 10, fill: on ? "#fbe9e7" : C.text });
        });
        return svgWrap(Math.max(bars.h + 8, 130), s, cfg.title);
      }

      case "gpt5": {
        let s = "";
        s += text(0, 13, "AIME 2025, no tools (%)", { size: 11, weight: 600 });
        s += hbars(cfg.aime.map((r) => ({ ...r, text: `${r.value}%` })), 100, 0, 330, 28).s;
        s += `<line x1="356" y1="4" x2="356" y2="118" stroke="${C.grid}" />`;
        s += text(380, 13, "Factual errors, relative (lower is better)", { size: 11, weight: 600 });
        s += hbars(cfg.errors, 100, 380, W - 380, 28).s;
        return svgWrap(122, s, cfg.title);
      }

      case "astra": {
        let s = "";
        s += text(0, 13, "GDPval v2 (%)", { size: 11, weight: 600 });
        s += hbars(cfg.rows.map((r) => ({ ...r, text: `${r.value}%` })), 60, 0, 340, 28).s;
        s += `<line x1="366" y1="4" x2="366" y2="140" stroke="${C.grid}" />`;
        s += text(390, 13, "Why loss alone misses progress", { size: 11, weight: 600 });
        const box = (x, y, w, h, title, sub, col, dark) =>
          `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" fill="${dark ? C.ink : "#fff"}" stroke="${col}" stroke-width="1.5" />` +
          text(x + w / 2, y + h / 2 - 2, title, { size: 11.5, weight: 700, fill: dark ? "#fff" : col, anchor: "middle" }) +
          text(x + w / 2, y + h / 2 + 13, sub, { size: 10, fill: dark ? "#cfccc0" : C.text, anchor: "middle" });
        s += box(390, 28, 140, 44, "Pretraining loss ↓", "compute + data", C.accent);
        s += box(390, 88, 140, 44, "Post-training RL ↑", "reasoning + agents", C.crimson);
        s += `<path d="M 530 50 C 552 50 552 80 570 80 M 530 110 C 552 110 552 80 570 80" fill="none" stroke="${C.ink}" stroke-width="1.5" />`;
        s += box(570, 52, 150, 56, "ECI 186+", "no plateau", C.ink, true);
        return svgWrap(140, s, cfg.title);
      }
    }
    return "";
  }

  // ---------- Hero map ----------
  function renderHeroMap() {
    const svg = $("#hero-map");
    const n = TIMELINE_DATA.length;
    const xOf = (i) => 36 + (i / (n - 1)) * 644;
    const yOf = (i) => 108 - Math.pow(i / (n - 1), 1.3) * 70;
    const eraRange = { "era-2022": [-0.5, 1.5], "era-2024": [1.5, 5.5], "era-2025": [5.5, 9.5], "era-2026": [9.5, 11.5] };
    let s = "";
    ERAS.forEach((e, k) => {
      const [a, b] = eraRange[e.id];
      const x1 = Math.max(0, xOf(a));
      const x2 = Math.min(W, xOf(b));
      if (k % 2 === 0) s += rect(x1, 0, x2 - x1, 160, "#f7f6f0", 0);
      s += text((x1 + x2) / 2, 154, e.label, { mono: true, size: 10, fill: C.faint, anchor: "middle" });
    });
    const d = TIMELINE_DATA.map((_, i) => `${i ? "L" : "M"} ${xOf(i).toFixed(1)} ${yOf(i).toFixed(1)}`).join(" ");
    s += `<path d="${d}" fill="none" stroke="${C.ink}" stroke-width="1.5" stroke-dasharray="4 3" opacity="0.5" />`;
    TIMELINE_DATA.forEach((m, i) => {
      const x = xOf(i), y = yOf(i);
      const col = m.mood === "concern" ? C.crimson : C.accent;
      const ly = i % 2 === 0 ? y + 22 : y - 13;
      s += `<g class="macro-node" data-target="m-${m.id}"><title>${esc(m.date)} · ${esc(m.model)}</title>`;
      s += `<circle cx="${x}" cy="${y}" r="14" fill="transparent" />`;
      s += `<circle class="node" cx="${x}" cy="${y}" r="5.5" fill="${col}" stroke="#fff" stroke-width="2" />`;
      const labelAnchor = i === n - 1 ? "end" : i === 0 ? "start" : "middle";
      const labelX = i === n - 1 ? x + 6 : i === 0 ? x - 6 : x;
      s += text(labelX, ly, m.short, { size: 10, weight: 600, fill: col, anchor: labelAnchor });
      s += `</g>`;
    });
    svg.innerHTML = s;
    svg.querySelectorAll(".macro-node").forEach((g) =>
      g.addEventListener("click", () => document.getElementById(g.dataset.target)?.scrollIntoView({ behavior: "smooth", block: "start" }))
    );
  }

  // ---------- Quotes ----------
  const VERIFIED = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M22.25 12c0-1.43-.88-2.67-2.19-3.34.46-1.39.2-2.9-.81-3.91s-2.52-1.27-3.91-.81c-.66-1.31-1.91-2.19-3.34-2.19s-2.67.88-3.33 2.19c-1.4-.46-2.91-.2-3.92.81s-1.26 2.52-.8 3.91c-1.31.67-2.2 1.91-2.2 3.34s.89 2.67 2.2 3.34c-.46 1.39-.21 2.9.8 3.91s2.52 1.26 3.91.81c.67 1.31 1.91 2.19 3.34 2.19s2.68-.88 3.34-2.19c1.39.45 2.9.2 3.91-.81s1.27-2.52.81-3.91c1.31-.67 2.19-1.91 2.19-3.34zm-11.71 4.2L6.8 12.46l1.41-1.42 2.26 2.26 4.8-5.23 1.47 1.36-6.2 6.77z"/></svg>`;
  const XLOGO = `<svg class="x-logo" viewBox="0 0 24 24" aria-hidden="true"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>`;

  function quoteHtml(q) {
    if (q.type === "tweet") {
      return `
        <figure class="tweet">
          <div class="tweet-head">
            <span class="avatar" aria-hidden="true">${esc(q.avatar)}</span>
            <div class="tweet-id">
              <div class="tweet-name">${esc(q.author)} ${VERIFIED}</div>
              <div class="tweet-handle">${esc(q.handle)}</div>
            </div>
            ${XLOGO}
          </div>
          <p>${esc(q.text)}</p>
          <a class="src" href="${q.url}" target="_blank" rel="noopener noreferrer">${host(q.url)} ↗</a>
        </figure>`;
    }
    const body = q.summary ? esc(q.text) : `“${esc(q.text)}”`;
    return `
      <blockquote class="excerpt ${q.summary ? "is-summary" : ""}">
        <p>${body}</p>
        <cite><strong>${esc(q.author)}</strong> · ${esc(q.handle)}${q.summary ? '<span class="tag-summary">Summary</span>' : ""}<a href="${q.url}" target="_blank" rel="noopener noreferrer">↗</a></cite>
      </blockquote>`;
  }

  // ---------- Timeline ----------
  function renderTimeline() {
    let html = "";
    ERAS.forEach((era) => {
      html += `<div class="era" id="${era.id}"><span>${era.label}</span><h3>${era.title}</h3></div>`;
      TIMELINE_DATA.filter((m) => m.era === era.id).forEach((m) => {
        const cfg = INLINE_CHARTS[m.chart];
        const concern = m.mood === "concern";
        html += `
          <article class="ms ${concern ? "is-concern" : ""}" id="m-${m.id}">
            <div class="ms-head">
              <div>
                <div class="ms-meta">
                  <span class="ms-date">${esc(m.date)}</span>
                  <span>${esc(m.lab)}</span>
                  <span class="ms-mood">${concern ? "Concern" : "Breakthrough"}</span>
                </div>
                <h3>${esc(m.model)}</h3>
                <p class="ms-take">${esc(m.takeaway)}</p>
                <div class="chips">${m.tags.map((t) => `<span class="chip">${esc(t)}</span>`).join("")}</div>
              </div>
              <div class="ms-metric"><strong>${esc(m.metric.value)}</strong><span>${esc(m.metric.label)}</span></div>
            </div>
            ${cfg ? `
            <figure class="card chart" data-chart="${m.chart}">
              <figcaption class="fig-head">
                <span>${esc(cfg.title)}</span>
                <a href="${cfg.url}" target="_blank" rel="noopener noreferrer">${esc(cfg.source)} ↗</a>
              </figcaption>
              ${buildChart(m.chart)}
            </figure>` : ""}
            <div class="quotes">${m.quotes.map(quoteHtml).join("")}</div>
          </article>`;
      });
    });
    $("#timeline-list").innerHTML = html;

    document.querySelectorAll(".chart").forEach((fig) => {
      fig.addEventListener("click", (e) => {
        if (e.target.closest("a")) return;
        const cfg = INLINE_CHARTS[fig.dataset.chart];
        openLightbox(buildChart(fig.dataset.chart), `${cfg.title} · ${cfg.source}`);
      });
    });
  }

  // ---------- Turning points ----------
  function renderTurningPoints() {
    const svg = $("#risk-matrix");
    const labelW = 200;
    const colW = 130;
    const LABELS = { 1: "Low", 2: "Med", 3: "High" };
    const COLORS = { 1: C.muted, 2: "#c26a5f", 3: C.crimson };
    let s = "";
    RISK_DIMENSIONS.forEach((d, c) => {
      s += text(labelW + c * colW, 13, d, { size: 11, weight: 600 });
    });
    TURNING_POINTS.forEach((t, r) => {
      const y = 30 + r * 37;
      s += text(labelW - 16, y + 11, t.title, { anchor: "end", weight: 600 });
      s += text(labelW - 16, y + 25, t.date, { anchor: "end", mono: true, size: 10, fill: C.faint });
      t.levels.forEach((lvl, c) => {
        const x = labelW + c * colW;
        const col = COLORS[lvl];
        for (let k = 0; k < 3; k++) {
          s += rect(x + k * 22, y + 7, 18, 12, k < lvl ? col : C.track, 3);
        }
        s += text(x + 70, y + 17, LABELS[lvl], { mono: true, size: 10.5, weight: lvl === 3 ? 700 : 500, fill: lvl >= 2 ? col : C.text });
      });
    });
    svg.innerHTML = s;

    $("#turning-grid").innerHTML = TURNING_POINTS.map(
      (t) => `
      <article class="turn">
        <span class="date">${esc(t.date)}</span>
        <h3>${esc(t.title)}</h3>
        <p class="${t.paraphrase ? "is-paraphrase" : ""}">${t.paraphrase ? esc(t.quote) : `“${esc(t.quote)}”`}</p>
        <a href="${t.url}" target="_blank" rel="noopener noreferrer">${esc(t.cite)} ↗</a>
      </article>`
    ).join("");
  }

  // ---------- Official charts ----------
  function renderOfficialCharts() {
    $("#official-charts").innerHTML = OFFICIAL_CHARTS.map(
      (c) => `
      <figure class="card official">
        <figcaption class="fig-head">
          <span><span class="official-lab">${esc(c.lab)}</span>${esc(c.title)}</span>
          <span class="muted">Click to enlarge</span>
        </figcaption>
        <div class="official-img" data-src="${c.img}" data-caption="${esc(c.lab)} · ${esc(c.title)}">
          <img src="${c.img}" alt="${esc(c.lab)}: ${esc(c.title)}" loading="lazy" />
        </div>
        <div class="official-cap">
          <span>${esc(c.caption)}</span>
          <a href="${c.url}" target="_blank" rel="noopener noreferrer">${esc(c.source)} ↗</a>
        </div>
      </figure>`
    ).join("");

    document.querySelectorAll(".official-img").forEach((el) =>
      el.addEventListener("click", () => openLightbox(`<img src="${el.dataset.src}" alt="" />`, el.dataset.caption))
    );
  }

  // ---------- Lightbox ----------
  const lightbox = $("#lightbox");
  function openLightbox(media, caption) {
    $("#lightbox-media").innerHTML = media;
    $("#lightbox-caption").textContent = caption;
    lightbox.hidden = false;
  }
  $("#lightbox-close").addEventListener("click", () => (lightbox.hidden = true));
  lightbox.addEventListener("click", (e) => { if (e.target === lightbox) lightbox.hidden = true; });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") lightbox.hidden = true; });

  // ---------- Scroll-synced TOC ----------
  const spyTargets = []; // { el, item, label, index }

  function renderToc() {
    const nav = $("#toc-nav");
    let html = `<span class="toc-track"></span><span class="toc-fill" id="toc-fill"></span>`;
    const section = (target, num, label) =>
      `<a class="toc-item toc-section" href="#${target}" data-target="${target}">${num ? `<span class="num">${num}</span>` : ""}${label}</a>`;

    html += section("top", "", "Overview");
    html += section("timeline", "01", "Timeline");
    ERAS.forEach((era) => {
      html += `<div class="toc-era">${era.label}</div>`;
      TIMELINE_DATA.filter((m) => m.era === era.id).forEach((m) => {
        html += `
          <a class="toc-item toc-ms ${m.mood === "concern" ? "is-concern" : ""}" href="#m-${m.id}" data-target="m-${m.id}">
            <span class="toc-date">${esc(m.date.replace(/ (\d{2})(\d{2})$/, " ’$2"))}</span>
            <span class="toc-name">${esc(m.short)}</span>
            <span class="toc-metric">${esc(m.metric.value)} · ${esc(m.metric.label)}</span>
          </a>`;
      });
    });
    html += section("turning-points", "02", "Turning points");
    html += section("curves", "03", "The curves");
    nav.innerHTML = html;

    const order = ["top", "timeline", ...TIMELINE_DATA.map((m) => `m-${m.id}`), "turning-points", "curves"];
    order.forEach((id) => {
      const el = id === "timeline" ? document.querySelector('[data-spy="timeline"]') : document.getElementById(id);
      const item = nav.querySelector(`[data-target="${id}"]`);
      const msIndex = TIMELINE_DATA.findIndex((m) => `m-${m.id}` === id);
      const label =
        msIndex >= 0 ? TIMELINE_DATA[msIndex].short : { top: "Overview", timeline: "Timeline", "turning-points": "Turning points", curves: "The curves" }[id];
      if (el && item) spyTargets.push({ el, item, label, msIndex });
    });

    nav.querySelectorAll(".toc-item").forEach((a) =>
      a.addEventListener("click", (e) => {
        e.preventDefault();
        const t = a.dataset.target;
        const el = t === "timeline" ? document.getElementById("timeline") : document.getElementById(t);
        el?.scrollIntoView({ behavior: "smooth", block: "start" });
        history.replaceState(null, "", `#${t}`);
      })
    );
  }

  let activeIdx = -1;
  function updateFill() {
    const fill = $("#toc-fill");
    const cur = spyTargets[activeIdx];
    if (fill && cur) fill.style.height = `${cur.item.offsetTop + 15}px`;
  }

  function onScroll() {
    const doc = document.documentElement;
    const max = doc.scrollHeight - window.innerHeight;
    $("#progress-bar").style.width = `${max > 0 ? (window.scrollY / max) * 100 : 0}%`;

    const line = window.innerHeight * 0.35;
    let idx = 0;
    spyTargets.forEach((t, i) => {
      if (t.el.getBoundingClientRect().top <= line) idx = i;
    });
    if (window.scrollY >= max - 4) idx = spyTargets.length - 1;
    if (idx === activeIdx) return;
    activeIdx = idx;

    spyTargets.forEach((t, i) => {
      t.item.classList.toggle("is-active", i === idx);
      t.item.classList.toggle("is-past", i < idx);
    });
    updateFill();
    setTimeout(updateFill, 300);

    // keep active item visible inside the TOC (desktop only; hidden on mobile)
    const toc = $("#toc");
    const item = spyTargets[idx].item;
    if (toc && item.offsetParent) {
      const top = item.offsetTop + item.offsetParent.offsetTop;
      if (top < toc.scrollTop + 90 || top > toc.scrollTop + toc.clientHeight - 140) {
        toc.scrollTo({ top: top - toc.clientHeight / 2, behavior: "smooth" });
      }
    }

    // mobile bar
    const cur = spyTargets[idx];
    $("#mobile-index").textContent = cur.msIndex >= 0 ? `${String(cur.msIndex + 1).padStart(2, "0")} / ${TIMELINE_DATA.length}` : "—";
    $("#mobile-name").textContent = cur.label;
  }

  let ticking = false;
  const requestUpdate = () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      ticking = false;
      onScroll();
    });
  };

  // ---------- Init ----------
  renderHeroMap();
  renderTimeline();
  renderTurningPoints();
  renderOfficialCharts();
  renderToc();
  onScroll();
  window.addEventListener("scroll", requestUpdate, { passive: true });
  window.addEventListener("resize", () => { activeIdx = -1; requestUpdate(); });
  window.addEventListener("load", () => { activeIdx = -1; requestUpdate(); });
})();
