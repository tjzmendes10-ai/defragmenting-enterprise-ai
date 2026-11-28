You are my head of engineering. Build and ship a one-page website called "Defragmenting enterprise AI".

AUDIENCE
Enterprise clients (e.g. a utility CIO). Goal: make the problem clear and get them to book a 30-minute pilot review.

CONTENT
Use docs/copy.md exactly as written: Hero, sections 1-7, About. copy.md is the ONLY structure: do not add, merge or reorder sections. Don't invent facts, numbers or client names.

STACK
Next.js (App Router) + TypeScript + Tailwind CSS, static export, hosted on GitHub Pages. Minimal dependencies.

VISUAL STYLE (dark but warm)
- Near-black, slightly warm background; off-white text; ONE muted accent colour.
- Serif headlines (e.g. Fraunces or Newsreader), clean sans-serif body (e.g. Inter).
- Generous white space, narrow reading column, calm and minimal. No neon, no heavy gradients, no stock robot imagery.
- Inline SVG diagrams only: thin lines, the accent colour, the same shapes and line weight throughout, readable on mobile.
- Subtle fade-in on scroll only. Responsive, accessible (semantic HTML, alt text, good contrast), fast.

VISUALS, ONE PER SECTION
- Hero: a quiet nod to disk defragmentation. A loose grid of small thin-outlined blocks, scattered at first, that slide into neat order once, slowly, as the page loads or on first scroll. One accent colour, no retro or pixel styling, no looping. Respect prefers-reduced-motion (show the ordered state).
- Section 1 opener: a simple thin-line illustration of one person at a desk (keep the figure minimal: a simple outline of head, shoulders and hands raised, no facial detail), overwhelmed by a swirl of floating app windows and chat bubbles representing many AI pilots (generic window shapes, no real logos or known characters). Label the windows with real tool names as plain text only: in front and readable, Claude, ChatGPT, Microsoft Copilot, Gemini; behind them, smaller and progressively faded into the background, Perplexity, Mistral Le Chat, Meta AI, Grok, DeepSeek, GitHub Copilot, Cursor, Salesforce Agentforce, ServiceNow AI, Glean, Zapier, UiPath, Midjourney, a contact-centre bot and "+ dozens more", so it feels endless. Calm and slightly humorous, in the same line style and accent colour as the diagrams.
- Section 1: "Your setup today" - departments each running their own AI pilot with its own tool and data store, all disconnected. Beside the MIT sentence, a stat card: "5% of enterprise AI systems evaluated reached production" (MIT NANDA, The GenAI Divide, 2025). Optional second card: external partnerships reached deployment ~67% of the time vs ~33% for internal builds. Cite each card. Do not use any other figures.
- Section 2: "Why pilots fail" - the same picture with break points marked: siloed data, no integration, governance blockers, no path to production. Style the Forbes quote as a large pull quote attributed "Forbes Technology Council, 2026".
- Section 3: before/after of the utility fault triage: manual data gathering across systems vs agents assembling the picture, engineer reviews and decides. Label times as illustrative.
- Section 4: "Fragmented" - separate boxes (Fault triage, Contact centre, Asset management), not connected. Below it, a row of small sector icons (bank, hospital, telco, government) with the same disconnected pattern, to show it applies to every organisation.
- Section 5: "Defragmented" - the same boxes connected through a shared data layer inside the client's own environment, with a "Human review" step, plus a 3-step flow: Lighthouse -> Connect -> Scale. Show the "Secure by design" line as a highlighted note.
- Section 7: a prominent "Book a 30-minute pilot review" button labelled "Coming soon", not clickable yet, built so I can add a booking link later. Repeat a small version of this button in the nav.

ALSO
- Sticky minimal nav with anchor links; footer with a link to thomas-mendes.com and a placeholder contact email.
- Footer "Sources" list linking the MIT NANDA 2025 report and the Forbes article.
- SEO: title, description, Open Graph tags.

STEPS
1. Scaffold, build every section, run locally, fix errors and lint issues.
2. Initialise git, create a new GitHub repo "defragmenting-enterprise-ai" with the gh CLI (ask me to log in if needed), push.
3. Deploy to GitHub Pages with a GitHub Actions workflow (set the Next.js basePath to the repo name), enable Pages, give me the live URL.
4. Write a strong README.md: live link at the top, the problem, what the site does, the stack, design decisions, and "How I built this" (I directed Claude Code to build and ship it). Small, meaningful commits throughout.
5. Finish with a short summary: what you built, the URL, and what I need to replace (booking link, email, accent colour, fonts).

Ask me before anything that costs money or changes existing repos.
