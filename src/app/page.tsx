import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Emmanuel Ideh | Product & Growth Strategist",
  description:
    "I help founders and teams understand what customers need, explain what makes their product valuable, and decide what to do next to grow.",
};

const waysToHelp = [
  {
    number: "01",
    title: "Make your offer clearer",
    text: "Find the words and position that help the right people understand why your product matters.",
  },
  {
    number: "02",
    title: "Understand your customers",
    text: "Bring customer feedback, campaign activity and business records into one useful picture.",
  },
  {
    number: "03",
    title: "Choose what to do next",
    text: "Turn what you know into a focused plan for reaching, converting and keeping customers.",
  },
];

const selectedWork = [
  {
    title: "Ushay’s World",
    type: "Business evidence review",
    description:
      "A preliminary review of business records and growth assumptions before investment decisions.",
    detail:
      "The work was an initial review of records and growth assumptions. It was not a formal audit, and no investment or growth outcome is claimed.",
  },
  {
    title: "ChopDeck",
    type: "Food and hospitality",
    description:
      "A clearer, more inviting way to present recognizable menu items and meal combinations.",
    detail:
      "The presentation keeps familiar dishes and meal combinations easy to browse. No sales or engagement results are claimed.",
  },
  {
    title: "Search visibility review",
    type: "Product discovery",
    description:
      "A small, directional review of how products appeared in category roundups used by buyers.",
    detail:
      "The review compared two anonymized products across a small set of searches. It surfaced category-description questions to investigate; no results after changes were measured.",
  },
];

export default function HomePage() {
  return (
    <div className="bg-paper">
      <section className="dark-editorial-grid relative overflow-hidden border-b border-paper/10 text-paper">
        <div className="mx-auto grid max-w-6xl gap-12 px-5 py-16 sm:px-8 sm:py-24 lg:grid-cols-[1.2fr_0.8fr] lg:items-center lg:gap-16 lg:px-10">
          <div>
            <p className="eyebrow text-bronze-light">Product &amp; Growth Strategist</p>
            <h1 className="mt-5 max-w-3xl font-heading text-5xl leading-[1.04] sm:text-6xl">
              Make your next move clearer.
            </h1>
            <p className="mt-7 max-w-2xl text-lg leading-8 text-paper/80 sm:text-xl">
              I help founders and teams understand what customers need, explain what makes their product valuable, and decide what to do next to grow.
            </p>
            <p className="mt-5 text-sm font-medium tracking-wide text-paper/65">
              Evidence over assumption. Strategy before tactics.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link href="/contact" className="btn-primary-light">
                Let’s talk <span aria-hidden="true">↗</span>
              </Link>
              <a href="#work" className="btn-secondary-light">
                See selected work <span aria-hidden="true">↓</span>
              </a>
            </div>
          </div>

          <aside
            className="rounded-xl border border-bronze-light/35 bg-navy-deep/45 p-5 sm:p-6"
            aria-label="A clear way forward"
          >
            <p className="eyebrow text-paper/65">A clear way forward</p>
            <ol className="mt-5 space-y-5">
              <li className="flex gap-4 border-b border-paper/10 pb-5">
                <span className="font-mono text-xs text-bronze-light">01</span>
                <div>
                  <h2 className="text-lg font-semibold text-paper">Listen</h2>
                  <p className="mt-1 text-sm leading-relaxed text-paper/70">
                    Start with your customers and what you already know.
                  </p>
                </div>
              </li>
              <li className="flex gap-4 border-b border-paper/10 pb-5">
                <span className="font-mono text-xs text-bronze-light">02</span>
                <div>
                  <h2 className="text-lg font-semibold text-paper">Find the focus</h2>
                  <p className="mt-1 text-sm leading-relaxed text-paper/70">
                    Work out what matters most and why.
                  </p>
                </div>
              </li>
              <li className="flex gap-4">
                <span className="font-mono text-xs text-bronze-light">03</span>
                <div>
                  <h2 className="text-lg font-semibold text-paper">Move with purpose</h2>
                  <p className="mt-1 text-sm leading-relaxed text-paper/70">
                    Choose a practical next step and how to learn from it.
                  </p>
                </div>
              </li>
            </ol>
          </aside>
        </div>
      </section>

      <section
        className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20 lg:px-10"
        aria-labelledby="help-heading"
      >
        <div className="grid gap-4 sm:grid-cols-[1fr_0.7fr] sm:items-end">
          <div>
            <p className="eyebrow text-bronze">How I can help</p>
            <h2 id="help-heading" className="mt-3 max-w-2xl font-heading text-3xl sm:text-4xl">
              Good strategy starts with a useful question.
            </h2>
          </div>
          <p className="text-sm leading-relaxed text-ink-secondary sm:text-base">
            The work is practical: understand the situation, find the real decision, and give the team a way forward.
          </p>
        </div>
        <div className="mt-9 grid gap-4 md:grid-cols-3">
          {waysToHelp.map((item) => (
            <article
              key={item.number}
              className="surface-card-interactive h-full rounded-xl border border-navy/12 bg-white p-6 transition duration-200 hover:-translate-y-1 hover:border-bronze/50 hover:shadow-lg"
            >
              <p className="font-mono text-xs font-semibold tracking-wider text-bronze">
                {item.number}
              </p>
              <h3 className="mt-5 font-heading text-2xl leading-snug">{item.title}</h3>
              <p className="mt-3 text-sm leading-6 text-ink-secondary">{item.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section
        id="work"
        className="scroll-mt-20 border-y border-navy/10 bg-stone"
        aria-labelledby="work-heading"
      >
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20 lg:px-10">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="eyebrow text-bronze">Selected work</p>
              <h2 id="work-heading" className="mt-3 font-heading text-3xl sm:text-4xl">
                A few examples of the work.
              </h2>
            </div>
            <Link
              href="/case-studies"
              className="inline-flex w-fit items-center gap-1.5 text-sm font-semibold text-navy underline decoration-bronze underline-offset-4 hover:text-bronze"
            >
              Explore all projects <span aria-hidden="true">↗</span>
            </Link>
          </div>

          <div className="mt-9 grid gap-4 md:grid-cols-3">
            {selectedWork.map((item) => (
              <article
                key={item.title}
                className="flex h-full flex-col rounded-xl border border-navy/12 bg-paper p-6 shadow-sm transition duration-200 hover:-translate-y-1 hover:border-bronze/50 hover:shadow-lg"
              >
                <p className="eyebrow text-bronze">{item.type}</p>
                <h3 className="mt-5 font-heading text-2xl">{item.title}</h3>
                <p className="mt-3 text-sm leading-6 text-ink-secondary">
                  {item.description}
                </p>
                <details className="mt-5 border-t border-navy/12 pt-4">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-semibold text-navy underline decoration-bronze underline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-bronze">
                    Read what I did
                    <span aria-hidden="true" className="text-lg no-underline">＋</span>
                  </summary>
                  <p className="mt-3 text-sm leading-6 text-ink-secondary">{item.detail}</p>
                </details>
              </article>
            ))}
          </div>
          <p className="mt-5 max-w-3xl text-xs leading-5 text-ink-muted">
            Each example is clear about its evidence and limits. Project details are shared only where they can be shared responsibly.
          </p>
        </div>
      </section>

      <section className="mx-auto flex max-w-6xl flex-col gap-5 px-5 py-16 sm:flex-row sm:items-center sm:justify-between sm:px-8 sm:py-20 lg:px-10">
        <div>
          <p className="eyebrow text-bronze">Have a decision in front of you?</p>
          <h2 className="mt-3 max-w-2xl font-heading text-3xl sm:text-4xl">
            Let’s make the next step easier to see.
          </h2>
          <p className="mt-3 text-ink-secondary">
            Tell me what you’re working through. We can start there.
          </p>
        </div>
        <Link href="/contact" className="btn-primary-dark w-fit">
          Get in touch <span aria-hidden="true">↗</span>
        </Link>
      </section>
    </div>
  );
}
