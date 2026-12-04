import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import InsightsShowcase from "@/components/InsightsShowcase";
import { BRAND_PROFILE } from "@/data/portfolioData";

export const metadata: Metadata = {
  title: "Insights & Field Notes",
  description:
    "Editorial essays and practical lessons on product positioning, customer research, AI search visibility, marketing analytics, and funnel diagnostics by Emmanuel Ideh.",
};

export default function InsightsPage() {
  return (
    <div>
      {/* Header */}
      <section className="dark-editorial-grid border-b border-navy/20 py-18 text-paper sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <p className="eyebrow text-bronze-light">
            Insights &amp; Thought Leadership
          </p>
          <h1 className="mt-4 max-w-4xl text-4xl leading-[1.08] text-paper sm:text-5xl lg:text-6xl">
            Notes from the seam between{" "}
            <span className="italic text-bronze-light">
              evidence and execution.
            </span>
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-paper/80">
            Essays, audit observations, and operating principles on product
            positioning, customer discovery, AI-led search visibility, and
            funnel unit economics.
          </p>

          <div className="mt-8">
            <a
              href={BRAND_PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary-light"
            >
              <span>Connect &amp; Read Ongoing Posts on LinkedIn</span>
              <ArrowUpRight className="h-4 w-4 text-bronze-light" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      {/* Insights Archive */}
      <section className="border-b border-navy/12 bg-paper py-18 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <InsightsShowcase defaultOpenFirst={true} showHeaderLink={false} />
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="bg-stone py-16 sm:py-20">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-5 sm:flex-row sm:items-center sm:px-8 lg:px-10">
          <div>
            <p className="eyebrow text-bronze">From Insight to Action</p>
            <h2 className="mt-2 text-2xl text-navy sm:text-3xl">
              Want a second pair of analytical eyes on your positioning or
              funnel?
            </h2>
          </div>
          <Link href="/contact" className="btn-primary-dark">
            <span>Start a Conversation</span>
            <ArrowRight className="h-4 w-4 text-bronze-light" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </div>
  );
}
