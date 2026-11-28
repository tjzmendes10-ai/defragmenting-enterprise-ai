# Defragmenting enterprise AI

**Live site: https://tjzmendes10-ai.github.io/defragmenting-enterprise-ai/**

A one-page site for enterprise leaders, such as a utility CIO, about why AI pilots stall and how to move them into production. It ends with an invitation to book a 30-minute pilot review.

## The problem

Teams are trialling Claude, Copilot, Gemini, customer-service agents and dozens of other tools. Most of those experiments never become part of how the business runs: MIT NANDA's 2025 research found that only about 5% of enterprise AI systems evaluated made it to production.

The cause is rarely the model. Each department runs its own pilot with its own tool and its own data, the systems don't talk to each other, and risk and legal teams can't approve what they can't see. The site calls this fragmentation, and the fix defragmenting: a layer inside the organisation's own environment that connects the tools teams already use.

## What the site does

It walks one reader from the problem to a next step:

1. **The tools are brilliant. The results aren't.** One person in a swirl of AI tools, and the MIT figures.
2. **Why pilots stall.** The same setup with its break points marked.
3. **One pilot: a day at a utility.** Storm fault triage, before and after.
4. **Now multiply it.** The same pattern across teams and sectors.
5. **Defragmented.** A shared data layer with human review, and the approach: lighthouse, connect, scale.
6. **What applied AI really means.**
7. **Where do your pilots stand?** The call to book a pilot review (marked "Coming soon" until the booking link is added).

## Stack

- Next.js 16 (App Router) and TypeScript, exported as static HTML
- Tailwind CSS 4
- GitHub Pages, deployed by GitHub Actions on every push to `main`
- No UI or animation libraries. Runtime dependencies are `next`, `react` and `react-dom`.

## Design decisions

- **One brand with [thomas-mendes.com](https://thomas-mendes.com).** The colours, fonts, buttons, nav and eyebrow labels use the portfolio's own design tokens: deep blue-black `#02070a`, off-white `#ecf2f5`, coral `#fc734d`, secondary blue `#0297de` and mint `#b9deed`, with 3px button corners. The hero has a faint, static version of the portfolio's blue glow. There is no stock imagery.
- **Type.** Manrope (weight 500, tight tracking) for headlines and DM Sans for body text, matching the portfolio. Both are self-hosted through `next/font`. Body text sits in a reading column about 38rem wide.
- **One diagram language.** Every visual is inline SVG drawn from the same few shapes (box, app window, data store, person) at the same 1.25px line weight. Lines use the portfolio's diagram blue, and key nodes and break points are coral. The shared shapes live in `src/components/diagrams/parts.tsx`. Diagram labels get larger on phones so they stay readable.
- **Tool names as text only.** The Section 1 illustration names real AI tools in generic windows, with no logos.
- **Motion kept small.** The hero blocks slide into order once, and sections fade in as they scroll into view. Both switch off under `prefers-reduced-motion`, and without JavaScript the page shows everything in its final state.
- **Honest numbers.** The only figures are the two MIT NANDA findings, each with its source on the card. The utility timings are labelled illustrative.
- **Accessible.** Semantic sections and headings, a skip link, alt text on every diagram, visible focus styles and AA contrast on the dark background.

## Things to change

All in `src/site.config.ts`:

- `bookingUrl`: paste a booking link and the "Coming soon" buttons in the nav and Section 7 turn into live links.
- `contactEmail`: currently a placeholder.
- `portfolioUrl`: the About link and the footer.

Every colour, radius and letter-spacing value is a token at the top of `src/app/globals.css`, and the fonts are set in `src/app/layout.tsx`.

## Run it locally

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # static site in ./out
```

## How I built this

I wrote the brief and the copy (`docs/BUILD_PROMPT.md` and `docs/copy.md`) and directed Claude Code to build and ship the site, acting as my head of engineering. It scaffolded the project, drew the SVG diagrams, checked the layout in screenshots at desktop and phone widths, fixed lint and build errors, set up the GitHub repo and the Pages deployment, and committed in small steps. I set the direction, the content and the design constraints.

## Sources

- MIT NANDA, [The GenAI Divide: State of AI in Business 2025](https://mlq.ai/media/quarterly_decks/v0.1_State_of_AI_in_Business_2025_Report.pdf)
- Forbes Technology Council, 2026: [Why the next decade belongs to the utility enterprise that operates as one](https://www.forbes.com/councils/forbestechcouncil/2026/07/10/why-the-next-decade-belongs-to-the-utility-enterprise-that-operates-as-one/)
