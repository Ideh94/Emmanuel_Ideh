import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { CAPABILITIES, COLLABORATION_SERVICES } from "@/data/portfolioData";
import StrategicFrameworks from "@/components/StrategicFrameworks";
import Reveal from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Expertise & Capabilities",
  description:
    "Product marketing, customer research, go-to-market strategy, Power BI & SQL analytics, conversion optimization, and AI search visibility workflows.",
};

export default function ExpertisePage() {
  return (
    <div>
      {/* Header */}
      <section className="dark-editorial-grid border-b border-navy/20 py-18 text-paper sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <p className="eyebrow text-bronze-light">
            Expertise &amp; Capabilities
          </p>
          <h1 className="mt-4 max-w-4xl text-4xl leading-[1.08] text-paper sm:text-5xl lg:text-6xl">
            Strategy grounded in customer truth and{" "}
            <span className="italic text-bronze-light">
              verified numbers.
            </span>
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-paper/80">
            Six core practice areas designed to solve commercial bottlenecks—from
            unclear positioning and category drift to leaky funnels and
            fragmented operational data.
          </p>
        </div>
      </section>

      {/* Detailed 6 Capabilities */}
      <section className="border-b border-navy/12 bg-paper py-20 sm:py-26">
        <div className="mx-auto max-w-7xl space-y-8 px-5 sm:px-8 lg:px-10">
          {CAPABILITIES.map((cap, idx) => (
            <Reveal key={cap.id} delayMs={idx * 45}>
              <article
                id={cap.id}
                className="surface-card scroll-mt-28 p-6 sm:p-8 lg:p-10"
              >
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-navy/10 pb-4">
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-xs font-semibold text-bronze">
                      PRACTICE AREA {cap.number}
                    </span>
                    <span className="text-navy/25">|</span>
                    <span className="text-xs font-medium text-ink-muted">
                      {cap.subtitle}
                    </span>
                  </div>
                  <Link
                    href={`/contact?topic=${encodeURIComponent(cap.title)}`}
                    className="inline-flex items-center gap-1 font-mono text-xs uppercase tracking-wider text-navy hover:text-bronze"
                  >
                    <span>Inquire about this area</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>

                <h2 className="mt-5 text-2xl text-navy sm:text-3xl">
                  {cap.title}
                </h2>

                <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
                  <div className="border-l-2 border-navy/20 pl-4">
                    <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-bronze">
                      01 // Business Problem
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                      {cap.problem}
                    </p>
                  </div>

                  <div className="border-l-2 border-navy/20 pl-4">
                    <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-bronze">
                      02 // Strategic Approach
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                      {cap.approach}
                    </p>
                  </div>

                  <div className="border-l-2 border-navy/20 pl-4">
                    <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-bronze">
                      03 // Practical Deliverables
                    </p>
                    <ul className="mt-2 space-y-1.5 text-xs leading-relaxed text-navy">
                      {cap.deliverables.map((d) => (
                        <li key={d} className="flex items-start gap-2">
                          <span className="mt-1.5 h-1 w-1 shrink-0 bg-bronze" />
                          <span>{d}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="border-l-2 border-bronze bg-stone/60 p-4">
                    <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-bronze">
                      04 // Business Outcome
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-ink">
                      {cap.outcome}
                    </p>
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap gap-2 border-t border-navy/10 pt-4">
                  {cap.tools.map((t) => (
                    <span
                      key={t}
                      className="border border-navy/14 bg-paper px-2.5 py-1 font-mono text-[11px] text-ink-secondary"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Strategic Frameworks Interactive Section */}
      <StrategicFrameworks />

      {/* Engagement Scopes */}
      <section className="bg-stone py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="eyebrow text-bronze">Engagement Models</p>
              <h2 className="mt-2 text-3xl text-navy sm:text-4xl">
                Ready to apply these capabilities to a live decision?
              </h2>
            </div>
            <Link href="/contact" className="btn-primary-dark">
              <span>Discuss Your Project</span>
              <ArrowRight className="h-4 w-4 text-bronze-light" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {COLLABORATION_SERVICES.map((svc) => (
              <div key={svc.id} className="surface-card flex flex-col justify-between p-5">
                <div>
                  <span className="font-mono text-xs text-bronze">
                    {svc.number} {"//"}
                  </span>
                  <h3 className="mt-2 text-lg text-navy">{svc.title}</h3>
                  <p className="mt-2 text-xs leading-relaxed text-ink-secondary">
                    {svc.problemSolved}
                  </p>
                </div>
                <Link
                  href={`/contact?topic=${encodeURIComponent(
                    svc.inquiryPreset
                  )}`}
                  className="mt-4 inline-flex items-center gap-1 font-mono text-[11px] uppercase tracking-wider text-navy hover:text-bronze"
                >
                  <span>Start conversation</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
