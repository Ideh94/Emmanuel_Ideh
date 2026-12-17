import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Selected Work",
  description:
    "Selected work across business review, food and hospitality, and product discovery.",
};

const projects = [
  {
    category: "Business evidence review",
    title: "Ushay’s World",
    summary:
      "A preliminary review of business records and growth assumptions before investment decisions.",
    detail:
      "The scope was preliminary. It was not a formal audit or an independent verification of records. No financial figures or investment outcomes are published.",
  },
  {
    category: "Food and hospitality",
    title: "ChopDeck",
    summary:
      "A clearer, more inviting way to present recognizable menu items and meal combinations.",
    detail:
      "The presentation keeps familiar dishes and meal combinations easy to browse. No sales or engagement results are claimed.",
  },
  {
    category: "Product discovery",
    title: "Search visibility review",
    summary:
      "A small, directional review of how products appeared in category roundups used by buyers.",
    detail:
      "Two products were compared anonymously across a small set of searches. The review surfaced category-description questions to investigate. No changes or outcomes were measured afterward.",
  },
];

export default function CaseStudiesPage() {
  return (
    <div className="min-h-screen bg-paper">
      <section className="border-b border-navy/10 bg-stone">
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20 lg:px-10">
          <p className="eyebrow text-bronze">Selected work</p>
          <h1 className="mt-4 max-w-3xl font-heading text-4xl leading-tight sm:text-5xl">
            What I worked on, and what it helped clarify.
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-ink-secondary">
            Each example starts with a real question. I show the scope of the work and keep conclusions within the evidence available.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-12 sm:px-8 sm:py-16 lg:px-10" aria-label="Project examples">
        <div className="grid gap-5 md:grid-cols-2">
          {projects.map((project) => (
            <article key={project.title} className="surface-card rounded-xl border border-navy/12 bg-white p-6 sm:p-8">
              <p className="eyebrow text-bronze">{project.category}</p>
              <h2 className="mt-4 font-heading text-3xl">{project.title}</h2>
              <p className="mt-4 leading-relaxed text-ink-secondary">{project.summary}</p>
              <details className="mt-6 border-t border-navy/12 pt-4">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-semibold text-navy underline decoration-bronze underline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-bronze">
                  Read what I did
                  <span aria-hidden="true" className="text-lg no-underline">＋</span>
                </summary>
                <p className="mt-3 text-sm leading-6 text-ink-secondary">{project.detail}</p>
              </details>
            </article>
          ))}
        </div>
        <p className="mt-7 max-w-3xl text-sm leading-relaxed text-ink-muted">
          Project details are shared only where they can be shared responsibly. No unmeasured business outcomes are presented as results.
        </p>
      </section>
    </div>
  );
}
