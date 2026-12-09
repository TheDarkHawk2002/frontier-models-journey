// A Journey Through the Frontier Models (2022–2026)
// All tweets and article excerpts are kept verbatim in their original language.
// Items marked `summary: true` are condensed paraphrases, not direct quotes.

const ERAS = [
  { id: "era-2022", label: "2022–23", title: "Breakthrough & first alarm" },
  { id: "era-2024", label: "2024", title: "Multimodal, coding & reasoning" },
  { id: "era-2025", label: "2025", title: "DeepSeek shock & agents" },
  { id: "era-2026", label: "2026", title: "Gated models & loss curves" }
];

const TIMELINE_DATA = [
  {
    id: "chatgpt",
    era: "era-2022",
    date: "Nov 2022",
    short: "ChatGPT",
    model: "ChatGPT (GPT-3.5)",
    lab: "OpenAI",
    mood: "hype",
    metric: { value: "2 mo", label: "to 100M users" },
    takeaway: "Fastest-growing consumer app ever. Google reportedly declared a “code red”.",
    tags: ["RLHF chat", "Free web app", "Text & code"],
    chart: "userRace",
    quotes: [
      {
        type: "tweet",
        avatar: "SA",
        author: "Sam Altman",
        handle: "@sama · Dec 5, 2022",
        text: "ChatGPT launched on wednesday. today it crossed 1 million users!",
        url: "https://openai.com/index/chatgpt/"
      },
      {
        type: "press",
        author: "UBS analysts via Reuters",
        handle: "Feb 1, 2023",
        text: "In 20 years following the internet space, we cannot recall a faster ramp in a consumer internet app.",
        url: "https://www.reuters.com/technology/chatgpt-sets-record-fastest-growing-user-base-analyst-note-2023-02-01/"
      }
    ]
  },
  {
    id: "gpt-4",
    era: "era-2022",
    date: "Mar 2023",
    short: "GPT-4",
    model: "GPT-4",
    lab: "OpenAI",
    mood: "concern",
    metric: { value: "90th", label: "percentile, bar exam" },
    takeaway: "From bottom decile to top decile in four months. Eight days later: a call to pause.",
    tags: ["Vision input", "Professional exams", "“Sparks of AGI”"],
    chart: "gpt4Exams",
    quotes: [
      {
        type: "tweet",
        avatar: "SA",
        author: "Sam Altman",
        handle: "@sama · Mar 14, 2023",
        text: "it is still flawed, still limited, and it still seems more impressive on first use than it does after you spend more time with it.",
        url: "https://openai.com/index/gpt-4/"
      },
      {
        type: "paper",
        author: "Microsoft Research",
        handle: "Sparks of AGI · Mar 22, 2023",
        text: "We believe that it could reasonably be viewed as an early (yet still incomplete) version of an artificial general intelligence (AGI) system.",
        url: "https://arxiv.org/abs/2303.12712"
      },
      {
        type: "press",
        author: "Future of Life Institute",
        handle: "Open letter · Mar 22, 2023",
        text: "We call on all AI labs to immediately pause for at least 6 months the training of AI systems more powerful than GPT-4.",
        url: "https://futureoflife.org/open-letter/pause-giant-ai-experiments/"
      }
    ]
  },
  {
    id: "claude-3-opus",
    era: "era-2024",
    date: "Mar 2024",
    short: "Claude 3 Opus",
    model: "Claude 3 Opus",
    lab: "Anthropic",
    mood: "hype",
    metric: { value: "84.9%", label: "HumanEval coding" },
    takeaway: "The first model to clearly beat GPT-4 at launch.",
    tags: ["200k context", "Writing quality", "Eval awareness"],
    chart: "claude3VsGpt4",
    quotes: [
      {
        type: "tweet",
        avatar: "AA",
        author: "Alex Albert",
        handle: "@alexalbert__ · Mar 4, 2024",
        text: "Fun story from our internal testing on Claude 3 Opus. It did something I have never seen before from an LLM when we were running the needle-in-the-haystack eval.",
        url: "https://www.anthropic.com/news/claude-3-family"
      },
      {
        type: "paper",
        author: "Anthropic",
        handle: "Claude 3 launch · Mar 4, 2024",
        text: "Opus, our most intelligent model, outperforms its peers on most of the common evaluation benchmarks for AI systems.",
        url: "https://www.anthropic.com/news/claude-3-family"
      }
    ]
  },
  {
    id: "gpt-4o",
    era: "era-2024",
    date: "May 2024",
    short: "GPT-4o",
    model: "GPT-4o",
    lab: "OpenAI",
    mood: "hype",
    metric: { value: "320 ms", label: "avg. voice latency" },
    takeaway: "One model for text, audio and vision — at human conversational speed.",
    tags: ["Native audio", "Real-time voice", "Free tier"],
    chart: "gpt4oLatency",
    quotes: [
      {
        type: "tweet",
        avatar: "SA",
        author: "Sam Altman",
        handle: "@sama · May 13, 2024",
        text: "her",
        url: "https://openai.com/index/hello-gpt-4o/"
      },
      {
        type: "paper",
        author: "OpenAI",
        handle: "Hello GPT-4o · May 13, 2024",
        text: "It can respond to audio inputs in as little as 232 milliseconds, with an average of 320 milliseconds, which is similar to human response time in a conversation.",
        url: "https://openai.com/index/hello-gpt-4o/"
      }
    ]
  },
  {
    id: "claude-3-5-sonnet",
    era: "era-2024",
    date: "Jun 2024",
    short: "Claude 3.5 Sonnet",
    model: "Claude 3.5 Sonnet",
    lab: "Anthropic",
    mood: "hype",
    metric: { value: "49%", label: "SWE-bench Verified" },
    takeaway: "Kick-started the AI coding boom. Learned to operate a computer in October.",
    tags: ["Agentic coding", "Artifacts", "Computer use"],
    chart: "swebench",
    quotes: [
      {
        type: "paper",
        author: "Anthropic",
        handle: "Claude 3.5 Sonnet · Jun 21, 2024",
        text: "Claude 3.5 Sonnet raises the industry bar for intelligence, outperforming competitor models and Claude 3 Opus on a wide range of evaluations.",
        url: "https://www.anthropic.com/news/claude-3-5-sonnet"
      },
      {
        type: "paper",
        author: "Anthropic",
        handle: "Computer use · Oct 22, 2024",
        text: "Developers can direct Claude to use computers the way people do—by looking at a screen, moving a cursor, clicking buttons, and typing text.",
        url: "https://www.anthropic.com/news/3-5-models-and-computer-use"
      }
    ]
  },
  {
    id: "o1",
    era: "era-2024",
    date: "Sep 2024",
    short: "OpenAI o1",
    model: "OpenAI o1",
    lab: "OpenAI",
    mood: "hype",
    metric: { value: "83%", label: "AIME (GPT-4o: 13%)" },
    takeaway: "Thinking longer became a second axis of scaling.",
    tags: ["RL reasoning", "Chain of thought", "Test-time compute"],
    chart: "o1Reasoning",
    quotes: [
      {
        type: "tweet",
        avatar: "NB",
        author: "Noam Brown",
        handle: "@polynoamial · Sep 12, 2024",
        text: "The longer it thinks, the better it does on reasoning tasks. This opens up a new dimension for scaling. We're no longer bottlenecked by pretraining. We can now scale inference compute too.",
        url: "https://openai.com/index/learning-to-reason-with-llms/"
      },
      {
        type: "paper",
        author: "OpenAI",
        handle: "Learning to Reason with LLMs · Sep 12, 2024",
        text: "We have found that the performance of o1 consistently improves with more reinforcement learning (train-time compute) and with more time spent thinking (test-time compute).",
        url: "https://openai.com/index/learning-to-reason-with-llms/"
      }
    ]
  },
  {
    id: "deepseek-r1",
    era: "era-2025",
    date: "Jan 2025",
    short: "DeepSeek-R1",
    model: "DeepSeek-R1",
    lab: "DeepSeek",
    mood: "concern",
    metric: { value: "−$589B", label: "Nvidia, one day" },
    takeaway: "Open weights, o1-level reasoning, a fraction of the price. Markets panicked.",
    tags: ["Open weights", "Pure RL", "$2.19 / 1M tokens"],
    chart: "deepseekShock",
    quotes: [
      {
        type: "tweet",
        avatar: "MA",
        author: "Marc Andreessen",
        handle: "@pmarca · Jan 26, 2025",
        text: "Deepseek R1 is AI's Sputnik moment.",
        url: "https://en.wikipedia.org/wiki/DeepSeek#Reactions"
      },
      {
        type: "tweet",
        avatar: "SA",
        author: "Sam Altman",
        handle: "@sama · Jan 27, 2025",
        text: "deepseek's r1 is an impressive model, particularly around what they're able to deliver for the price. we will obviously deliver much better models and also it's legit invigorating to have a new competitor!",
        url: "https://x.com/sama/status/1884066337103962416"
      },
      {
        type: "paper",
        author: "DeepSeek-AI",
        handle: "arXiv:2501.12948 · Jan 20, 2025",
        text: "DeepSeek-R1 achieves performance comparable to OpenAI-o1-1217 on reasoning tasks.",
        url: "https://arxiv.org/abs/2501.12948"
      }
    ]
  },
  {
    id: "vibe-coding",
    era: "era-2025",
    date: "Feb 2025",
    short: "Vibe coding",
    model: "Vibe coding, Claude 3.7 & Gemini 2.5",
    lab: "Karpathy · Anthropic · DeepMind",
    mood: "hype",
    metric: { value: "7 mo", label: "task-length doubling" },
    takeaway: "Agents went from seconds-long tasks to hour-long ones.",
    tags: ["Hybrid thinking", "1M-token context", "Long-horizon agents"],
    chart: "metrHorizon",
    quotes: [
      {
        type: "tweet",
        avatar: "AK",
        author: "Andrej Karpathy",
        handle: "@karpathy · Feb 2, 2025",
        text: "There's a new kind of coding I call \"vibe coding\", where you fully give in to the vibes, embrace exponentials, and forget that the code even exists.",
        url: "https://x.com/karpathy/status/1886192184808149383"
      },
      {
        type: "paper",
        author: "METR",
        handle: "Measuring AI Ability to Complete Long Tasks · Mar 19, 2025",
        text: "The length of tasks that generalist autonomous frontier model agents can complete with 50% reliability has been doubling approximately every 7 months for the last 6 years.",
        url: "https://metr.org/blog/2025-03-19-measuring-ai-ability-to-complete-long-tasks/"
      }
    ]
  },
  {
    id: "claude-4",
    era: "era-2025",
    date: "May 2025",
    short: "Claude 4",
    model: "Claude Opus 4 & ASL-3",
    lab: "Anthropic",
    mood: "concern",
    metric: { value: "7 h", label: "autonomous run" },
    takeaway: "Coded unattended for seven hours at Rakuten. First model shipped under ASL-3.",
    tags: ["72.5% SWE-bench", "Tool use while thinking", "ASL-3 safeguards"],
    chart: "claude4Autonomy",
    quotes: [
      {
        type: "paper",
        author: "Anthropic",
        handle: "Introducing Claude 4 · May 22, 2025",
        text: "Claude Opus 4 is the world’s best coding model, with sustained performance on complex, long-running tasks and agent workflows.",
        url: "https://www.anthropic.com/news/claude-4"
      }
    ]
  },
  {
    id: "gpt-5",
    era: "era-2025",
    date: "Aug 2025",
    short: "GPT-5",
    model: "GPT-5",
    lab: "OpenAI",
    mood: "hype",
    metric: { value: "94.6%", label: "AIME 2025, no tools" },
    takeaway: "Reasoning became the invisible default — with far fewer errors.",
    tags: ["Auto router", "74.9% SWE-bench", "Fewer hallucinations"],
    chart: "gpt5",
    quotes: [
      {
        type: "paper",
        author: "OpenAI",
        handle: "Introducing GPT-5 · Aug 7, 2025",
        text: "GPT-5 is a unified system with a smart, efficient model that answers most questions, a deeper reasoning model for harder problems, and a real-time router that quickly decides which to use.",
        url: "https://openai.com/index/introducing-gpt-5/"
      },
      {
        type: "paper",
        author: "OpenAI",
        handle: "Introducing GPT-5 · Aug 7, 2025",
        text: "When thinking, GPT-5’s responses are ~80% less likely to contain a factual error than OpenAI o3.",
        url: "https://openai.com/index/introducing-gpt-5/"
      }
    ]
  },
  {
    id: "mythos",
    era: "era-2026",
    date: "Apr 2026",
    short: "Claude Mythos",
    model: "Claude Mythos Preview",
    lab: "Anthropic",
    mood: "concern",
    metric: { value: "100%", label: "Cybench CTF" },
    takeaway: "Judged too capable for general release. Restricted to cyber defense partners.",
    tags: ["93.9% SWE-bench", "Zero-day discovery", "Project Glasswing"],
    chart: "mythosCyber",
    quotes: [
      {
        type: "paper",
        author: "Anthropic",
        handle: "Claude Mythos Preview · Apr 7, 2026",
        text: "Claude Mythos Preview's large increase in capabilities has led us to decide not to make it generally available. Instead, we are using it as part of a defensive cybersecurity program with a limited set of partners.",
        url: "https://www.anthropic.com/research/measuring-capabilities-pacing-frontier"
      }
    ]
  },
  {
    id: "astra",
    era: "era-2026",
    date: "Nov 2026",
    short: "GPT-6.2 Astra",
    model: "GPT-6.2 Astra & the loss disclosures",
    lab: "OpenAI · Anthropic",
    mood: "concern",
    metric: { value: "186+", label: "Anthropic ECI" },
    takeaway: "Both labs published internal curves. Neither shows a plateau.",
    tags: ["50.4% GDPval v2", "−22% output tokens", "Unreleased models"],
    chart: "astra",
    quotes: [
      {
        type: "paper",
        summary: true,
        author: "Jakub Pachocki, OpenAI",
        handle: "Perplexity and Intelligence · Nov 2026",
        text: "Published OpenAI's pretraining loss curve, GPT-3.5 through an unreleased model, and proposed loss thresholds as shared industry limits.",
        url: "https://openai.com/index/perplexity-and-intelligence/"
      },
      {
        type: "paper",
        summary: true,
        author: "Jared Kaplan, Anthropic",
        handle: "Pacing the Frontier · Dec 4, 2026",
        text: "Answered with Anthropic's own loss and ECI curves, arguing that post-training RL produces capability jumps that loss alone cannot see.",
        url: "https://www.anthropic.com/research/measuring-capabilities-pacing-frontier"
      }
    ]
  }
];

// One chart per milestone
const INLINE_CHARTS = {
  userRace: {
    type: "hbar",
    title: "Months to reach 100 million users",
    source: "UBS / Similarweb / Statista",
    url: "https://www.reuters.com/technology/chatgpt-sets-record-fastest-growing-user-base-analyst-note-2023-02-01/",
    max: 80,
    rows: [
      { label: "ChatGPT", value: 2, text: "2 mo", hi: true },
      { label: "TikTok", value: 9, text: "9 mo" },
      { label: "Instagram", value: 30, text: "30 mo" },
      { label: "WhatsApp", value: 42, text: "42 mo" },
      { label: "Spotify", value: 55, text: "55 mo" },
      { label: "Google Translate", value: 78, text: "78 mo" }
    ]
  },
  gpt4Exams: {
    type: "dumbbell",
    title: "Exam percentile, GPT-3.5 → GPT-4",
    source: "GPT-4 Technical Report",
    url: "https://arxiv.org/abs/2303.08774",
    rows: [
      { label: "Uniform Bar Exam", from: 10, to: 90 },
      { label: "Biology Olympiad", from: 31, to: 99 },
      { label: "GRE Quantitative", from: 25, to: 80 },
      { label: "GRE Verbal", from: 63, to: 99 },
      { label: "SAT Math", from: 70, to: 89 }
    ]
  },
  claude3VsGpt4: {
    type: "paired",
    title: "Claude 3 Opus vs. GPT-4 (%)",
    source: "Anthropic model card",
    url: "https://www.anthropic.com/news/claude-3-family",
    a: { name: "Claude 3 Opus", color: "accent" },
    b: { name: "GPT-4", color: "muted" },
    rows: [
      { label: "HumanEval", a: 84.9, b: 67.0 },
      { label: "GPQA Diamond", a: 50.4, b: 35.7 },
      { label: "GSM8K", a: 95.0, b: 92.0 },
      { label: "MMLU", a: 86.8, b: 86.4 }
    ]
  },
  gpt4oLatency: {
    type: "hbar",
    title: "Voice response latency (ms, lower is better)",
    source: "OpenAI · Hello GPT-4o",
    url: "https://openai.com/index/hello-gpt-4o/",
    max: 5600,
    rows: [
      { label: "GPT-4 voice", value: 5400, text: "5,400 ms", tone: "crimson" },
      { label: "GPT-3.5 voice", value: 2800, text: "2,800 ms" },
      { label: "GPT-4o", value: 320, text: "320 ms", hi: true },
      { label: "Human", value: 300, text: "~300 ms", tone: "ink" }
    ]
  },
  swebench: {
    type: "hbar",
    title: "SWE-bench Verified: real GitHub issues solved (%)",
    source: "swebench.com / system cards",
    url: "https://www.swebench.com/",
    max: 100,
    rows: [
      { label: "GPT-4 (2024)", value: 22, text: "~22%" },
      { label: "Claude 3.5 Sonnet", value: 49.0, text: "49.0%", hi: true },
      { label: "DeepSeek-R1", value: 49.2, text: "49.2%", tone: "crimson" },
      { label: "Claude 3.7 Sonnet", value: 62.3, text: "62.3%" },
      { label: "Claude Opus 4", value: 72.5, text: "72.5%" },
      { label: "GPT-5", value: 74.9, text: "74.9%" },
      { label: "Claude Mythos", value: 93.9, text: "93.9%", tone: "ink" }
    ]
  },
  o1Reasoning: {
    type: "o1",
    title: "GPT-4o → o1 (%)",
    source: "OpenAI · Learning to Reason",
    url: "https://openai.com/index/learning-to-reason-with-llms/",
    rows: [
      { label: "AIME 2024", a: 83.3, b: 13.4 },
      { label: "Codeforces pct.", a: 89.0, b: 11.0 },
      { label: "GPQA Diamond", a: 78.0, b: 56.1 }
    ]
  },
  deepseekShock: {
    type: "deepseek",
    title: "Price collapse and market shock",
    source: "DeepSeek API · Bloomberg",
    url: "https://arxiv.org/abs/2501.12948",
    stocks: [
      { label: "Nvidia, Jan 27 '25", loss: 589, hi: true },
      { label: "Nvidia, Sep 3 '24", loss: 279 },
      { label: "Meta, Feb 3 '22", loss: 232 },
      { label: "Amazon, Apr 29 '22", loss: 190 }
    ]
  },
  metrHorizon: {
    type: "metr",
    title: "Length of tasks AI agents complete autonomously (50% success, log scale)",
    source: "METR · arXiv:2503.14499",
    url: "https://metr.org/blog/2025-03-19-measuring-ai-ability-to-complete-long-tasks/",
    points: [
      { label: "GPT-2", year: "'19", minutes: 0.04, text: "2 s" },
      { label: "GPT-3.5", year: "'22", minutes: 0.6, text: "36 s" },
      { label: "GPT-4", year: "'23", minutes: 5.4, text: "5 min" },
      { label: "Claude 3.5", year: "'24", minutes: 29, text: "29 min" },
      { label: "Claude 3.7", year: "'25", minutes: 50, text: "50 min" },
      { label: "o3", year: "'25", minutes: 95, text: "1.6 h" },
      { label: "Frontier", year: "'26", minutes: 270, text: "4.5 h" }
    ]
  },
  claude4Autonomy: {
    type: "autonomy",
    title: "Longest unattended agent run (hours)",
    source: "Anthropic · Claude 4",
    url: "https://www.anthropic.com/news/claude-4",
    rows: [
      { label: "2023 · GPT-4", value: 0.15, text: "~10 min" },
      { label: "2024 · Claude 3.5", value: 0.75, text: "~45 min" },
      { label: "Mar 2025 · Claude 3.7", value: 1.5, text: "~1.5 h" },
      { label: "May 2025 · Opus 4", value: 7, text: "7 h", hi: true }
    ]
  },
  gpt5: {
    type: "gpt5",
    title: "Math and factual reliability",
    source: "OpenAI · Introducing GPT-5",
    url: "https://openai.com/index/introducing-gpt-5/",
    aime: [
      { label: "GPT-4o", value: 16.0 },
      { label: "o3", value: 88.9 },
      { label: "GPT-5", value: 94.6, hi: true }
    ],
    errors: [
      { label: "GPT-4o", value: 100, text: "baseline" },
      { label: "GPT-5", value: 55, text: "−45%" },
      { label: "GPT-5 thinking", value: 20, text: "−80% vs o3", hi: true }
    ]
  },
  mythosCyber: {
    type: "paired",
    title: "Claude Mythos Preview vs. Opus 4.6 (%)",
    source: "Mythos system card · UK AISI",
    url: "https://www.anthropic.com/research/measuring-capabilities-pacing-frontier",
    a: { name: "Mythos Preview", color: "crimson" },
    b: { name: "Opus 4.6", color: "muted" },
    rows: [
      { label: "Cybench CTF", a: 100.0, b: 71.4 },
      { label: "SWE-bench Verified", a: 93.9, b: 80.8 },
      { label: "CyberGym", a: 83.1, b: 66.6 },
      { label: "SWE-bench Pro", a: 77.8, b: 53.4 }
    ]
  },
  astra: {
    type: "astra",
    title: "Real-world knowledge work (GDPval v2, %)",
    source: "OpenAI · GPT-6.2 Astra",
    url: "https://openai.com/index/perplexity-and-intelligence/",
    rows: [
      { label: "GPT-5", value: 34.8 },
      { label: "GPT-6 Astra", value: 44.2 },
      { label: "GPT-6.2 Astra", value: 50.4, hi: true }
    ]
  }
};

// Turning points (section 02) — qualitative 3-step scale: 1 = Low, 2 = Medium, 3 = High
const TURNING_POINTS = [
  {
    date: "Mar–May 2023",
    title: "Pause & extinction letters",
    quote: "Mitigating the risk of extinction from AI should be a global priority alongside other societal-scale risks such as pandemics and nuclear war.",
    cite: "Center for AI Safety · signed by Altman, Amodei, Hassabis, Hinton",
    url: "https://www.safe.ai/work/statement-on-ai-risk",
    levels: [1, 2, 3, 1]
  },
  {
    date: "Jan 2025",
    title: "DeepSeek-R1",
    quote: "Deepseek R1 is AI's Sputnik moment.",
    cite: "Marc Andreessen · Nvidia −17% the next day",
    url: "https://en.wikipedia.org/wiki/DeepSeek#Reactions",
    levels: [3, 3, 2, 1]
  },
  {
    date: "Apr 2026",
    title: "Claude Mythos withheld",
    quote: "…not to make it generally available.",
    cite: "Anthropic · Project Glasswing",
    url: "https://www.anthropic.com/research/measuring-capabilities-pacing-frontier",
    levels: [1, 2, 3, 3]
  },
  {
    date: "Dec 2026",
    title: "Loss limits vs. RL",
    quote: "Pretraining loss can't see what post-training RL adds.",
    paraphrase: true,
    cite: "Anthropic's reply to OpenAI · paraphrased",
    url: "https://www.anthropic.com/research/measuring-capabilities-pacing-frontier",
    levels: [2, 3, 3, 3]
  }
];

const RISK_DIMENSIONS = ["Markets", "Geopolitics", "Autonomy", "Release gating"];

// Official lab charts (section 03)
const OFFICIAL_CHARTS = [
  {
    id: "openai-loss",
    lab: "OpenAI",
    title: "Pretraining loss over time",
    img: "assets/openai-pretraining-loss.png",
    caption: "GPT-3.5 → GPT-6.2 Astra, plus one unreleased model. The drop accelerates in 2026.",
    source: "Perplexity and Intelligence",
    url: "https://openai.com/index/perplexity-and-intelligence/"
  },
  {
    id: "anthropic-loss",
    lab: "Anthropic",
    title: "Pretraining loss over time",
    img: "assets/anthropic-pretraining-loss.png",
    caption: "Claude 1 → Mythos Preview, plus three internal models.",
    source: "Measuring Capabilities for Pacing the Frontier",
    url: "https://www.anthropic.com/research/measuring-capabilities-pacing-frontier"
  },
  {
    id: "eci",
    lab: "Anthropic & OpenAI",
    title: "Anthropic ECI over time",
    img: "assets/anthropic-openai-eci.jpg",
    caption: "Capability index climbs from ~120 (GPT-4, Claude 2) past 186 (internal models).",
    source: "Measuring Capabilities for Pacing the Frontier",
    url: "https://www.anthropic.com/research/measuring-capabilities-pacing-frontier"
  }
];
