import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import CaseStudiesArchive from "@/components/CaseStudiesArchive";

export const metadata: Metadata = {
  title: "Case Studies & Selected Work",
  description:
    "Evidence-led case studies across product positioning, go-to-market strategy, AI search visibility (AEO/GEO), channel verification, DTC funnel diagnostics, and Power BI analytics.",
};

export default function CaseStudiesPage() {
  return (
    <div>
      {/* Header */}
      <section className="dark-editorial-grid border-b border-navy/20 py-18 text-paper sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <p className="eyebrow text-bronze-light">
            Projects &amp; Case Studies
          </p>
          <h1 className="mt-4 max-w-4xl text-4xl leading-[1.08] text-paper sm:text-5xl lg:text-6xl">
            Evidence first. Decisions with a{" "}
            <span className="italic text-bronze-light">clear trail.</span>
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-paper/80">
            Every case file documents how a business problem was framed, what
            the evidence actually showed, how the strategic recommendation was
            sequenced, and where measurement boundaries sit. Public audits use
            Brand A and Brand B where identifying details are unnecessary to
            demonstrate the method.
          </p>
        </div>
      </section>

      {/* Interactive Case Archive */}
      <section className="border-b border-navy/12 bg-stone py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <CaseStudiesArchive />
        </div>
      </section>

      {/* Conversion Band */}
      <section className="bg-paper py-16 sm:py-20">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-5 sm:flex-row sm:items-center sm:px-8 lg:px-10">
          <div>
            <p className="eyebrow text-bronze">Apply This Approach</p>
            <h2 className="mt-2 text-2xl text-navy sm:text-3xl">
              Working through a positioning, channel, or funnel bottleneck?
            </h2>
          </div>
          <Link href="/contact" className="btn-primary-dark">
            <span>Discuss Your Decision</span>
            <ArrowRight className="h-4 w-4 text-bronze-light" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </div>
  );
}
