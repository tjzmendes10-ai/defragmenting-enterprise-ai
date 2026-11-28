import type { ReactNode } from "react";
import { BookButton } from "@/components/BookButton";
import { FadeIn } from "@/components/FadeIn";
import { Aurora } from "@/components/aurora/Aurora";
import { Nav } from "@/components/Nav";
import { Approach } from "@/components/diagrams/Approach";
import { DefragGrid } from "@/components/diagrams/DefragGrid";
import { Defragmented } from "@/components/diagrams/Defragmented";
import { Fragmented, Sectors } from "@/components/diagrams/Fragmented";
import { OverwhelmedDesk } from "@/components/diagrams/OverwhelmedDesk";
import { PilotSetup, breakPoints } from "@/components/diagrams/PilotSetup";
import { UtilityAfter, UtilityBefore } from "@/components/diagrams/Utility";
import { site, sources } from "@/site.config";

const mit = sources[0];
const forbes = sources[1];

function Section({
  id,
  n,
  title,
  children,
}: {
  id: string;
  n: number;
  title: string;
  children: ReactNode;
}) {
  // Section 1 has no top rule, so the hero's aurora can flow into it.
  const rule = n === 1 ? "" : "border-t border-line";
  return (
    <section id={id} aria-labelledby={`${id}-h`} className={`${rule} px-4 py-24 sm:px-6 sm:py-32`}>
      <div className="mx-auto max-w-5xl">
        <FadeIn className="mx-auto max-w-[38rem]">
          <p className="eyebrow mb-5" aria-hidden="true">
            {String(n).padStart(2, "0")}
          </p>
          <h2 id={`${id}-h`} className="font-heading text-[2rem] leading-[1.1] font-medium text-heading text-balance sm:text-[2.9rem]">
            <span className="sr-only">{n}. </span>
            {title}
          </h2>
        </FadeIn>
        {children}
      </div>
    </section>
  );
}

function Prose({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <FadeIn className={`mx-auto mt-8 max-w-[38rem] space-y-6 text-[1.075rem] leading-[1.75] text-muted ${className}`}>
      {children}
    </FadeIn>
  );
}

function Figure({ children, caption, className = "" }: { children: ReactNode; caption?: ReactNode; className?: string }) {
  return (
    <FadeIn className={`mx-auto mt-14 ${className}`}>
      <figure>
        {children}
        {caption && <figcaption className="mt-5 text-center text-sm text-faint">{caption}</figcaption>}
      </figure>
    </FadeIn>
  );
}

function StatCard({ figure, text, cite }: { figure: string; text: string; cite: string }) {
  return (
    <div className="rounded-[var(--radius-card)] border border-line bg-surface p-6">
      <p className="font-heading text-5xl leading-none font-medium tracking-[-0.05em] text-accent">{figure}</p>
      <p className="mt-3 leading-snug text-ink">{text}</p>
      <p className="mt-4 text-xs text-faint">
        Source:{" "}
        <a href={mit.href} className="underline hover:text-muted">
          {cite}
        </a>
      </p>
    </div>
  );
}

export default function Home() {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded focus:bg-ink focus:px-3 focus:py-2 focus:text-bg"
      >
        Skip to content
      </a>
      <Aurora />
      <Nav />

      <main id="main">
        {/* Hero */}
        <section
          id="top"
          aria-labelledby="hero-h"
          className="relative overflow-hidden px-4 pt-20 pb-24 sm:px-6 sm:pt-28 sm:pb-32"
        >
          <div className="hero-shadow relative mx-auto max-w-5xl text-center">
            <h1
              id="hero-h"
              className="font-heading text-[2.9rem] leading-[1.08] font-medium text-ink text-balance sm:text-[4.9rem]"
            >
              Defragmenting enterprise AI
            </h1>
            <p className="mx-auto mt-6 max-w-xl font-heading text-xl font-medium tracking-[-0.035em] text-mint sm:text-[1.75rem]">
              From scattered pilots to AI that works together.
            </p>
            <div className="mx-auto mt-16 max-w-3xl">
              <DefragGrid />
            </div>
          </div>
        </section>

        {/* 1 */}
        <Section id="tools" n={1} title="The tools are brilliant. The results aren't.">
          <Figure className="max-w-2xl">
            <OverwhelmedDesk />
          </Figure>
          <Prose>
            <p>
              There&apos;s never been a better time to experiment with AI. Teams are trialling Claude, Copilot,
              Gemini, customer-service agents and dozens of other tools.
            </p>
          </Prose>
          <FadeIn className="relative mx-auto mt-6 max-w-[38rem]">
            <p className="text-[1.075rem] leading-[1.75] text-muted">
              But most of those experiments never become part of how the business runs. MIT&apos;s 2025 research
              found that only about 5% of enterprise AI systems evaluated made it to production.
            </p>
            {/* Stat cards: below the sentence on smaller screens, beside it as side notes on wide ones. */}
            <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:absolute xl:top-0 xl:left-full xl:mt-0 xl:ml-12 xl:w-60 xl:grid-cols-1">
              <StatCard
                figure="5%"
                text="of enterprise AI systems evaluated reached production"
                cite="MIT NANDA, The GenAI Divide, 2025"
              />
              <StatCard
                figure="~67%"
                text="of external partnerships reached deployment, versus ~33% of internal builds"
                cite="MIT NANDA, The GenAI Divide, 2025"
              />
            </div>
          </FadeIn>
          <Figure className="max-w-xl" caption="Your setup today">
            <PilotSetup />
          </Figure>
        </Section>

        {/* 2 */}
        <Section id="why" n={2} title="Why pilots stall">
          <Prose>
            <p>The problem usually isn&apos;t the model. It&apos;s everything around it.</p>
            <ul className="space-y-4">
              <li>
                <strong className="font-semibold text-ink">Pilot sprawl:</strong> every department runs its own
                trial, with its own tool and its own data.
              </li>
              <li>
                <strong className="font-semibold text-ink">Disconnected data:</strong> the information already
                exists, but it sits in systems that were never built to talk to each other.
              </li>
              <li>
                <strong className="font-semibold text-ink">Security and governance:</strong> risk and legal teams
                can&apos;t approve what they can&apos;t see.
              </li>
            </ul>
          </Prose>
          <Figure className="max-w-xl">
            <PilotSetup breaks />
            <figcaption>
              <ol className="mx-auto mt-6 grid max-w-md grid-cols-1 gap-x-8 gap-y-2 text-sm text-muted sm:grid-cols-2">
                {breakPoints.map((b, i) => (
                  <li key={b} className="flex items-center gap-3">
                    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-accent text-[0.7rem] font-semibold text-bg">
                      {i + 1}
                    </span>
                    {b}
                  </li>
                ))}
              </ol>
            </figcaption>
          </Figure>
          <FadeIn className="mx-auto mt-20 max-w-3xl">
            <figure className="border-l-2 border-accent pl-6 sm:pl-10">
              <blockquote className="font-heading text-2xl leading-snug font-medium text-ink text-balance sm:text-4xl">
                <p>
                  &ldquo;Bolt AI onto a fragmented enterprise, and you do not modernize it. You automate the
                  dysfunction, and you scale it.&rdquo;
                </p>
              </blockquote>
              <figcaption className="mt-6 text-sm text-muted">
                <a href={forbes.href} className="underline hover:text-ink">
                  Forbes Technology Council, 2026
                </a>
              </figcaption>
            </figure>
          </FadeIn>
        </Section>

        {/* 3 */}
        <Section id="utility" n={3} title="One pilot: a day at a utility">
          <Prose>
            <p>
              It&apos;s 2am and a storm is moving through. Fault reports flood in, and somewhere a street of homes
              has lost power. Before the engineer can send a crew, they spend around 30 minutes per fault pulling
              asset history, maintenance records and weather data from separate systems. Every minute of that is a
              household in the dark, and a guess made too fast can send a crew to the wrong place.
            </p>
          </Prose>
          <FadeIn className="mx-auto mt-14 grid max-w-4xl gap-12 md:grid-cols-2 md:gap-16">
            <figure>
              <p className="mb-6 text-center"><span className="eyebrow before:bg-faint!">Before</span></p>
              <UtilityBefore />
            </figure>
            <figure>
              <p className="mb-6 text-center"><span className="eyebrow">After</span></p>
              <UtilityAfter />
            </figure>
          </FadeIn>
          <Prose>
            <p>
              With AI agents, that picture is assembled in minutes: the asset&apos;s history, its last repair and
              the wind on that line, side by side. The engineer reviews it and makes the call. Crews go to the right
              place sooner. Humans stay in charge; the heavy lifting is done for them. (Times are illustrative, not
              measured.)
            </p>
          </Prose>
        </Section>

        {/* 4 */}
        <Section id="multiply" n={4} title="Now multiply it">
          <Prose>
            <p>
              That&apos;s one pilot. Down the hall, the contact centre is trialling a different tool. Asset
              management has another. Each one works on its own, and none of them share what they know.
            </p>
          </Prose>
          <Figure className="max-w-2xl" caption="Fragmented">
            <Fragmented />
          </Figure>
          <Prose>
            <p>
              That&apos;s fragmentation: lots of smart pieces, no joined-up result. And it isn&apos;t just
              utilities. Banks, hospitals, telcos and government agencies all show the same pattern.
            </p>
          </Prose>
          <Figure className="max-w-xl">
            <Sectors />
          </Figure>
        </Section>

        {/* 5 */}
        <Section id="defragmented" n={5} title="Defragmented">
          <Prose>
            <p>
              Defragmenting doesn&apos;t mean ripping out the tools teams already use. It means building a layer
              inside the organisation&apos;s own environment that connects them, so every team draws on the same
              data and every pilot strengthens the next.
            </p>
          </Prose>
          <Figure className="max-w-xl" caption="Defragmented">
            <Defragmented />
          </Figure>
          <FadeIn className="mx-auto mt-14 max-w-[38rem]">
            <aside className="rounded-[var(--radius-card)] border border-accent/50 bg-accent-soft p-6 sm:p-7">
              <p className="text-[1.05rem] leading-[1.7] text-ink">
                <strong className="font-semibold text-accent">Secure by design.</strong> The layer runs inside your
                own tenant, reads from systems you already approve, and never touches operational control. Your
                security, risk and legal teams can see and sign off every step.
              </p>
            </aside>
          </FadeIn>
          <FadeIn className="mx-auto mt-14 max-w-4xl">
            <h3 className="mx-auto mb-6 max-w-[38rem] font-heading text-xl font-medium text-ink">The approach:</h3>
            <Approach />
          </FadeIn>
        </Section>

        {/* 6 */}
        <Section id="applied" n={6} title="What applied AI really means">
          <Prose>
            <p className="font-heading text-2xl leading-snug font-medium tracking-[-0.035em] text-mint">
              Applied AI isn&apos;t another tool. It&apos;s making the tools you already have work together, inside
              your business, with people still in charge.
            </p>
            <p>
              Back to that engineer at 2am. Next storm, the fault picture is ready before the coffee is. The contact
              centre already knows which streets are affected and tells customers before they call. Asset
              management sees which part failed and plans its replacement. Same people, same tools, now working as
              one.
            </p>
          </Prose>
        </Section>

        {/* 7 */}
        <Section id="review" n={7} title="Where do your pilots stand?">
          <Prose>
            <p>
              In 30 minutes, we map the AI pilots you&apos;re running today, where the data breaks down, and which
              one process could become your first lighthouse. No cost, no commitment. You leave with a one-page map
              of your pilots and a shortlist of lighthouse candidates.
            </p>
          </Prose>
          <FadeIn className="mt-12 text-center">
            <BookButton />
          </FadeIn>
        </Section>

        {/* About */}
        <section id="about" aria-labelledby="about-h" className="border-t border-line px-4 py-24 sm:px-6">
          <FadeIn className="mx-auto max-w-[38rem]">
            <h2 id="about-h" className="font-heading text-2xl font-medium text-heading">
              About
            </h2>
            <p className="mt-6 text-[1.075rem] leading-[1.75] text-muted">
              I&apos;m Tom Mendes, an enterprise sales leader in Sydney who helps risk-averse organisations adopt
              emerging technology. I build working AI prototypes myself, and I&apos;m focused on helping Australian
              enterprises move AI from pilots to production.{" "}
              <a href={site.portfolioUrl} className="text-ink underline hover:text-accent">
                Portfolio and contact
              </a>
            </p>
          </FadeIn>
        </section>
      </main>

      <footer className="border-t border-line px-4 py-14 text-sm text-faint sm:px-6">
        <div className="mx-auto grid max-w-5xl gap-10 md:grid-cols-[2fr_1fr]">
          <div>
            <h2 className="eyebrow mb-4">Sources</h2>
            <ul className="space-y-2">
              {sources.map((s) => (
                <li key={s.id}>
                  <a href={s.href} className="underline hover:text-muted">
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div className="space-y-2 md:text-right">
            <p>
              <a href={site.portfolioUrl} className="underline hover:text-muted">
                {site.portfolioLabel}
              </a>
            </p>
            <p>
              <a href={`mailto:${site.contactEmail}`} className="underline hover:text-muted">
                {site.contactEmail}
              </a>
            </p>
          </div>
        </div>
      </footer>
    </>
  );
}
