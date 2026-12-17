import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, FileText, GraduationCap, Award } from "lucide-react";
import {
  BRAND_PROFILE,
  BRAND_PRINCIPLES,
  ABOUT_NARRATIVE,
  EXPERIENCE_TIMELINE,
  CREDIBILITY_SNAPSHOT,
} from "@/data/portfolioData";
import Reveal from "@/components/Reveal";

export const metadata: Metadata = {
  title: "About",
  description:
    "The story, analytical background, experience, and verified credentials of Emmanuel Ideh—Product & Growth Strategist.",
};

export default function AboutPage() {
  return (
    <div>
      {/* Editorial Header */}
      <section className="dark-editorial-grid border-b border-navy/20 py-18 text-paper sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <p className="eyebrow text-bronze-light">About Emmanuel Ideh</p>
          <h1 className="mt-4 max-w-4xl text-4xl leading-[1.08] text-paper sm:text-5xl lg:text-6xl">
            Technical rigor meets{" "}
            <span className="italic text-bronze-light">
              commercial decision-making.
            </span>
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-paper/80">
            {BRAND_PROFILE.centralThesis}
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <Link href="/contact" className="btn-primary-light">
              <span>Work With Emmanuel</span>
              <ArrowRight className="h-4 w-4 text-navy" aria-hidden="true" />
            </Link>
            <a
              href={BRAND_PROFILE.cvPath}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary-light"
            >
              <FileText className="h-4 w-4 text-bronze-light" aria-hidden="true" />
              <span>Download Full CV (PDF)</span>
            </a>
          </div>
        </div>
      </section>

      {/* Full Professional Story */}
      <section className="border-b border-navy/12 bg-paper py-20 sm:py-24">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16 lg:px-10">
          <div>
            <p className="eyebrow text-bronze">Professional Evolution</p>
            <h2 className="mt-3 text-3xl sm:text-4xl">
              {ABOUT_NARRATIVE.headline}
            </h2>
            <p className="mt-6 text-lg font-medium leading-relaxed text-navy">
              {ABOUT_NARRATIVE.lead}
            </p>
            <div className="mt-6 space-y-5 text-base leading-relaxed text-ink-secondary">
              {ABOUT_NARRATIVE.paragraphs.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>
          </div>

          <aside className="space-y-4">
            <div className="border border-navy/15 bg-stone p-6 sm:p-7">
              <p className="eyebrow text-bronze">Operating Rules</p>
              <div className="mt-5 space-y-5">
                {ABOUT_NARRATIVE.workingRules.map((rule) => (
                  <div
                    key={rule.number}
                    className="border-l-2 border-bronze pl-4"
                  >
                    <p className="font-mono text-xs font-semibold text-bronze">
                      {rule.number} {"//"} {rule.title}
                    </p>
                    <p className="mt-1 text-sm leading-relaxed text-ink-secondary">
                      {rule.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {BRAND_PRINCIPLES.map((p) => (
              <div key={p.code} className="surface-card p-6">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-bronze">
                  {p.code}
                </p>
                <h3 className="mt-1.5 text-lg text-navy">{p.title}</h3>
                <p className="mt-2 text-xs leading-relaxed text-ink-secondary">
                  {p.description}
                </p>
              </div>
            ))}
          </aside>
        </div>
      </section>

      {/* Experience Timeline */}
      <section
        id="credentials"
        className="border-b border-navy/12 bg-stone py-20 sm:py-24"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="max-w-2xl">
            <p className="eyebrow text-bronze">Verified Career Ledger</p>
            <h2 className="mt-3 text-3xl sm:text-4xl">
              Experience across product marketing, AI strategy, and business
              intelligence.
            </h2>
          </div>

          <div className="mt-12 space-y-6">
            {EXPERIENCE_TIMELINE.map((role, idx) => (
              <Reveal key={`${role.organization}-${role.role}`} delayMs={idx * 50}>
                <article className="surface-card p-6 sm:p-8">
                  <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-navy/10 pb-4">
                    <div>
                      <span className="font-mono text-[11px] uppercase tracking-wider text-bronze">
                        {role.domain}
                      </span>
                      <h3 className="mt-1 text-2xl text-navy">{role.role}</h3>
                      <p className="mt-0.5 text-sm font-semibold text-ink-secondary">
                        {role.organization}{" "}
                        <span className="font-normal text-ink-muted">
                          · {role.locationOrMode}
                        </span>
                      </p>
                    </div>
                    <span className="border border-navy/15 bg-paper px-3 py-1 font-mono text-xs text-navy">
                      {role.period}
                    </span>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-ink-secondary">
                    {role.summary}
                  </p>

                  <ul className="mt-4 space-y-2 text-sm text-ink">
                    {role.highlights.map((h) => (
                      <li key={h} className="flex items-start gap-2.5">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-bronze" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Education, Technical Stack & Certifications */}
      <section className="border-b border-navy/12 bg-paper py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid gap-10 lg:grid-cols-2">
            {/* Education & Stack */}
            <div className="space-y-8">
              <div className="surface-card p-6 sm:p-8">
                <div className="flex items-center gap-2.5 text-bronze">
                  <GraduationCap className="h-5 w-5" aria-hidden="true" />
                  <span className="eyebrow">Academic Foundation</span>
                </div>
                <h2 className="mt-3 text-2xl text-navy">
                  B.Sc. Mathematics &amp; Computer Science
                </h2>
                <p className="mt-1 text-sm font-medium text-ink-secondary">
                  University of Port Harcourt, Rivers State, Nigeria · 2021
                </p>
                <p className="mt-3 text-xs leading-relaxed text-ink-muted">
                  Quantitative training in mathematical modeling, algorithms,
                  database structure, and formal reasoning—forming the
                  analytical backbone behind every market and funnel analysis.
                </p>
              </div>

              <div className="surface-card p-6 sm:p-8">
                <p className="eyebrow text-bronze">
                  Skills &amp; Technical Stack
                </p>
                <div className="mt-5 space-y-6">
                  {CREDIBILITY_SNAPSHOT.technicalStack.map((group) => (
                    <div key={group.group}>
                      <h3 className="font-heading text-lg text-navy">
                        {group.group}
                      </h3>
                      <div className="mt-2.5 flex flex-wrap gap-2">
                        {group.items.map((skill) => (
                          <span
                            key={skill}
                            className="border border-navy/15 bg-paper px-3 py-1 font-mono text-xs text-ink-secondary"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Verified Certifications */}
            <div className="surface-card p-6 sm:p-8">
              <div className="flex items-center gap-2.5 text-bronze">
                <Award className="h-5 w-5" aria-hidden="true" />
                <span className="eyebrow">
                  Professional Development &amp; Certifications
                </span>
              </div>
              <h2 className="mt-3 text-2xl text-navy">
                AI Fluency, Business &amp; Enterprise Systems
              </h2>
              <p className="mt-2 text-sm text-ink-secondary">
                Verified completions spanning Anthropic&apos;s AI Fluency
                curriculum (9 certificates across technical, small-business, and
                workflow tracks), GABI business training, and IT administration.
              </p>

              <ul className="mt-6 divide-y divide-navy/10">
                {CREDIBILITY_SNAPSHOT.certifications.map((cert) => (
                  <li
                    key={cert.title}
                    className="flex flex-wrap items-center justify-between gap-2 py-3.5"
                  >
                    <div>
                      <p className="text-sm font-semibold text-navy">
                        {cert.title}
                      </p>
                      <p className="text-xs text-ink-secondary">
                        {cert.issuer}
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="border border-navy/15 bg-paper px-2 py-0.5 font-mono text-[10px] text-ink-muted">
                        {cert.category}
                      </span>
                      <span className="font-mono text-xs text-bronze">
                        {cert.year}
                      </span>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="bg-stone py-16 sm:py-20">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-5 sm:flex-row sm:items-center sm:px-8 lg:px-10">
          <div>
            <p className="eyebrow text-bronze">Next Step</p>
            <h2 className="mt-2 text-2xl text-navy sm:text-3xl">
              See how this background translates into strategic deliverables.
            </h2>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link href="/case-studies" className="btn-primary-dark">
              <span>Explore Case Studies</span>
              <ArrowUpRight className="h-4 w-4 text-bronze-light" aria-hidden="true" />
            </Link>
            <Link href="/contact" className="btn-secondary-dark">
              <span>Get in Touch</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
