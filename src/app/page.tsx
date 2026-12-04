import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  ShieldCheck,
  CheckCircle2,
  FileCheck2,
  Award,
} from "lucide-react";
import {
  BRAND_PROFILE,
  BRAND_PRINCIPLES,
  CREDIBILITY_SNAPSHOT,
  ABOUT_NARRATIVE,
  CAPABILITIES,
  CASE_STUDIES,
  COLLABORATION_SERVICES,
} from "@/data/portfolioData";
import HeroDecisionSystem from "@/components/HeroDecisionSystem";
import StrategicFrameworks from "@/components/StrategicFrameworks";
import CaseStudyVisual from "@/components/CaseStudyVisual";
import InsightsShowcase from "@/components/InsightsShowcase";
import ContactSection from "@/components/ContactSection";
import Reveal from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Emmanuel Ideh | Product & Growth Strategist",
  description:
    "I help businesses understand their customers, position their products effectively, and build growth strategies grounded in evidence rather than assumptions.",
};

export default function HomePage() {
  const featuredCases = CASE_STUDIES.slice(0, 4);

  return (
    <div>
      {/* =========================================================
          B. HERO SECTION
          ========================================================= */}
      <section
        aria-labelledby="hero-heading"
        className="dark-editorial-grid relative overflow-hidden border-b border-navy/20 text-paper"
      >
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-24 lg:px-10 lg:py-28">
          <div className="grid items-center gap-12 lg:grid-cols-[1.16fr_0.84fr] lg:gap-14">
            {/* Left Column: Core Positioning & Actions */}
            <div>
              <div className="inline-flex flex-wrap items-center gap-2.5 border border-bronze-light/35 bg-navy-mid/60 px-3.5 py-1.5">
                <span
                  className="signal-dot h-2 w-2 rounded-full bg-bronze-light"
                  aria-hidden="true"
                />
                <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-bronze-light">
                  Emmanuel Ideh (EI) · Product &amp; Growth Strategist
                </span>
              </div>

              <h1
                id="hero-heading"
                className="mt-6 text-4xl leading-[1.06] text-paper sm:text-5xl lg:text-[3.65rem]"
              >
                Evidence over assumption.{" "}
                <span className="italic text-bronze-light">
                  Strategy before tactics.
                </span>
              </h1>

              <p className="mt-6 max-w-2xl text-lg leading-relaxed text-paper/85 sm:text-xl">
                {BRAND_PROFILE.centralThesis}
              </p>

              <p className="mt-4 max-w-2xl text-sm leading-relaxed text-paper/68 sm:text-base">
                Working with ambitious founders, product teams, and growth-led
                businesses at the intersection of{" "}
                <strong className="font-medium text-paper">
                  customer research, product positioning, go-to-market strategy,
                  and data analytics
                </strong>
                —turning what your customers, campaigns, and numbers already show
                into commercial decisions your team can defend.
              </p>

              {/* Primary CTAs */}
              <div className="mt-9 flex flex-wrap items-center gap-4">
                <Link href="/case-studies" className="btn-primary-light">
                  <span>Explore My Work</span>
                  <ArrowUpRight className="h-4 w-4 text-navy" aria-hidden="true" />
                </Link>
                <Link href="/contact" className="btn-secondary-light">
                  <span>Let&apos;s Work Together</span>
                  <ArrowRight className="h-4 w-4 text-bronze-light" aria-hidden="true" />
                </Link>
              </div>

              {/* Discipline Strip */}
              <div className="mt-10 grid grid-cols-2 gap-4 border-t border-paper/14 pt-6 sm:grid-cols-4">
                {[
                  { code: "01", label: "Product Positioning" },
                  { code: "02", label: "Customer Research" },
                  { code: "03", label: "GTM & Growth Systems" },
                  { code: "04", label: "SQL · Python · Power BI" },
                ].map((item) => (
                  <div key={item.code}>
                    <span className="font-mono text-[10px] text-bronze-light">
                      {item.code} {"//"}
                    </span>
                    <p className="mt-0.5 text-xs font-medium text-paper/85">
                      {item.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Column: Interactive Decision Architecture System */}
            <HeroDecisionSystem />
          </div>
        </div>
      </section>

      {/* =========================================================
          C. CREDIBILITY & PROFESSIONAL SNAPSHOT
          ========================================================= */}
      <section
        aria-labelledby="credibility-heading"
        className="border-b border-navy/12 bg-stone py-14 sm:py-18"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="flex flex-col justify-between gap-4 border-b border-navy/12 pb-6 sm:flex-row sm:items-end">
            <div>
              <p className="eyebrow text-bronze">
                Verified Professional Snapshot
              </p>
              <h2 id="credibility-heading" className="mt-2 text-2xl sm:text-3xl">
                Analytical foundation. Commercial execution. Zero inflated claims.
              </h2>
            </div>
            <Link
              href="/about#credentials"
              className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-navy hover:text-bronze"
            >
              <span>Full Experience &amp; Certifications</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>

          {/* 4 Verified Snapshot Figures */}
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {CREDIBILITY_SNAPSHOT.metrics.map((metric, idx) => (
              <Reveal key={metric.label} delayMs={idx * 60}>
                <div className="surface-card h-full p-5">
                  <p className="font-heading text-3xl text-navy sm:text-4xl">
                    {metric.value}
                  </p>
                  <p className="mt-2 text-xs font-semibold uppercase tracking-wider text-bronze">
                    {metric.label}
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-ink-secondary">
                    {metric.detail}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>

          {/* Verified Organizations Ledger */}
          <div className="mt-8 border border-navy/12 bg-paper p-5 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-muted">
                Organizations &amp; Operating Context
              </span>
              <span className="font-mono text-[11px] text-bronze">
                [VERIFIED CAREER LEDGER]
              </span>
            </div>
            <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
              {CREDIBILITY_SNAPSHOT.organizations.map((org) => (
                <div
                  key={org.name}
                  className="border-l-2 border-navy/20 pl-3.5 transition-colors hover:border-bronze"
                >
                  <p className="text-sm font-semibold text-navy">{org.name}</p>
                  <p className="mt-0.5 text-xs text-ink-secondary">{org.role}</p>
                  <p className="mt-1 font-mono text-[10px] text-ink-muted">
                    {org.period}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          D. ABOUT EMMANUEL & BRAND PRINCIPLES
          ========================================================= */}
      <section
        id="about"
        aria-labelledby="about-heading"
        className="editorial-grid-bg border-b border-navy/12 py-20 sm:py-28"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid gap-12 lg:grid-cols-[1.08fr_0.92fr] lg:gap-16">
            <Reveal>
              <p className="eyebrow text-bronze">{ABOUT_NARRATIVE.eyebrow}</p>
              <h2
                id="about-heading"
                className="mt-3 text-3xl sm:text-4xl lg:text-[2.6rem]"
              >
                {ABOUT_NARRATIVE.headline}
              </h2>

              <p className="mt-6 text-base font-medium leading-relaxed text-navy sm:text-lg">
                {ABOUT_NARRATIVE.lead}
              </p>

              <div className="mt-5 space-y-4 text-sm leading-relaxed text-ink-secondary sm:text-base">
                {ABOUT_NARRATIVE.paragraphs.slice(0, 2).map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link href="/about" className="btn-secondary-dark">
                  <span>Read Full Story &amp; Background</span>
                  <ArrowRight className="h-4 w-4 text-bronze" aria-hidden="true" />
                </Link>
                <a
                  href={BRAND_PROFILE.cvPath}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-2 py-2 font-mono text-xs uppercase tracking-wider text-bronze hover:text-navy"
                >
                  <span>Download CV (PDF)</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </Reveal>

            {/* Right: Three Brand Principles (Authority, Authenticity, Audacity) */}
            <div className="flex flex-col justify-between gap-4">
              {BRAND_PRINCIPLES.map((principle, idx) => (
                <Reveal key={principle.code} delayMs={idx * 80}>
                  <div className="surface-card p-6 sm:p-7">
                    <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-bronze">
                      {principle.code}
                    </p>
                    <h3 className="mt-2 text-xl text-navy sm:text-2xl">
                      {principle.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-ink-secondary">
                      {principle.description}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          E. EXPERTISE & CAPABILITIES
          ========================================================= */}
      <section
        id="expertise"
        aria-labelledby="expertise-heading"
        className="border-b border-navy/12 bg-paper py-20 sm:py-28"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <p className="eyebrow text-bronze">Expertise &amp; Capabilities</p>
              <h2
                id="expertise-heading"
                className="mt-3 text-3xl sm:text-4xl lg:text-[2.65rem]"
              >
                Six interconnected disciplines built to turn insight into growth.
              </h2>
            </div>
            <div className="max-w-md">
              <p className="text-sm leading-relaxed text-ink-secondary">
                Every capability follows the same commercial logic: identify the
                underlying business problem, apply a rigorous analytical approach,
                and ship practical deliverables.
              </p>
              <Link
                href="/expertise"
                className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-navy hover:text-bronze"
              >
                <span>Deep-dive into capabilities &amp; deliverables</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {CAPABILITIES.map((cap, idx) => (
              <Reveal key={cap.id} delayMs={idx * 50}>
                <article className="surface-card surface-card-interactive flex h-full flex-col justify-between p-6 sm:p-7">
                  <div>
                    <div className="flex items-center justify-between border-b border-navy/10 pb-3.5">
                      <span className="font-mono text-xs font-semibold text-bronze">
                        {cap.number} {"//"} CAPABILITY
                      </span>
                      <Link
                        href={`/expertise#${cap.id}`}
                        aria-label={`Explore ${cap.title}`}
                        className="text-ink-muted hover:text-navy"
                      >
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </Link>
                    </div>

                    <h3 className="mt-4 text-2xl leading-snug text-navy">
                      {cap.title}
                    </h3>
                    <p className="mt-1.5 text-xs font-medium text-bronze">
                      {cap.subtitle}
                    </p>

                    <div className="mt-5 space-y-3.5 text-xs leading-relaxed text-ink-secondary">
                      <div>
                        <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-navy">
                          Business Problem:{" "}
                        </span>
                        <span>{cap.problem}</span>
                      </div>
                      <div>
                        <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-navy">
                          Strategic Approach:{" "}
                        </span>
                        <span>{cap.approach}</span>
                      </div>
                    </div>

                    <div className="mt-5 border-t border-navy/10 pt-4">
                      <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-ink-muted">
                        Key Deliverables
                      </p>
                      <ul className="mt-2 space-y-1.5 text-xs text-navy">
                        {cap.deliverables.slice(0, 3).map((d) => (
                          <li key={d} className="flex items-start gap-2">
                            <span className="mt-1.5 h-1 w-1 shrink-0 bg-bronze" />
                            <span>{d}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="mt-5 border-t border-navy/10 bg-stone/60 p-3.5">
                    <p className="font-mono text-[10px] uppercase tracking-wider text-bronze">
                      Target Outcome
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-ink">
                      {cap.outcome}
                    </p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================
          F. FEATURED PROJECTS & CASE STUDIES
          ========================================================= */}
      <section
        id="projects"
        aria-labelledby="projects-heading"
        className="border-b border-navy/12 bg-stone py-20 sm:py-28"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <p className="eyebrow text-bronze">
                Featured Projects &amp; Case Studies
              </p>
              <h2
                id="projects-heading"
                className="mt-3 text-3xl sm:text-4xl lg:text-[2.65rem]"
              >
                Real work, documented methods, and explicit boundaries.
              </h2>
            </div>
            <div className="max-w-md">
              <p className="text-sm leading-relaxed text-ink-secondary">
                Each case file separates completed audits, ongoing roles, and
                diagnostic systems—stating both what the evidence showed and
                where measurement stops.
              </p>
              <Link
                href="/case-studies"
                className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-navy hover:text-bronze"
              >
                <span>View all 6 Case Files &amp; Interactive Audit Tool</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="mt-12 space-y-8">
            {featuredCases.map((project, idx) => (
              <Reveal key={project.id} delayMs={idx * 60}>
                <article className="surface-card p-6 sm:p-8 lg:p-10">
                  {/* Top Metadata Row */}
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-navy/12 pb-4">
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="font-mono text-xs font-semibold text-bronze">
                        CASE {project.number}
                      </span>
                      <span className="text-navy/25">|</span>
                      <span className="font-mono text-xs uppercase tracking-wider text-ink-secondary">
                        {project.pillar}
                      </span>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      <span className="border border-navy/20 bg-paper px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-navy">
                        {project.status}
                      </span>
                      <span className="evidence-pill border-bronze/45 bg-bronze/8 text-bronze">
                        {project.evidenceTag}
                      </span>
                    </div>
                  </div>

                  {/* Title & Context */}
                  <div className="mt-6 grid gap-8 lg:grid-cols-[1.05fr_0.95fr]">
                    <div>
                      <p className="font-mono text-xs text-ink-muted">
                        {project.organization} · {project.timeframe}
                      </p>
                      <h3 className="mt-2 text-2xl text-navy sm:text-3xl">
                        {project.title}
                      </h3>
                      <p className="mt-3 text-sm leading-relaxed text-ink-secondary sm:text-base">
                        {project.summary}
                      </p>

                      <div className="mt-5 space-y-3 text-xs leading-relaxed text-ink-secondary sm:text-sm">
                        <p>
                          <strong className="font-semibold text-navy">
                            Problem / Opportunity:{" "}
                          </strong>
                          {project.problem}
                        </p>
                        <p>
                          <strong className="font-semibold text-navy">
                            Research &amp; Strategic Approach:{" "}
                          </strong>
                          {project.research}
                        </p>
                      </div>
                    </div>

                    {/* Execution & Status Column */}
                    <div className="flex flex-col justify-between border-t border-navy/10 pt-5 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
                      <div>
                        <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-navy">
                          Execution &amp; Deliverables
                        </p>
                        <ul className="mt-3 space-y-2 text-xs leading-relaxed text-ink-secondary sm:text-sm">
                          {project.execution.slice(0, 3).map((step) => (
                            <li key={step} className="flex items-start gap-2.5">
                              <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-bronze" />
                              <span>{step}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="mt-6 border-l-2 border-bronze bg-paper p-4">
                        <p className="font-mono text-[10px] uppercase tracking-wider text-bronze">
                          Results, Scope &amp; Honest Limits
                        </p>
                        <p className="mt-1 text-xs leading-relaxed text-ink-secondary">
                          {project.progressAndLimits}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Bespoke Visual Schematic */}
                  <div className="mt-8">
                    <CaseStudyVisual type={project.visualType} />
                  </div>

                  {/* Tooling & Deep-Dive Link */}
                  <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-navy/10 pt-4">
                    <div className="flex flex-wrap gap-2">
                      {project.tools.map((tool) => (
                        <span
                          key={tool}
                          className="border border-navy/14 bg-paper px-2.5 py-1 font-mono text-[11px] text-ink-secondary"
                        >
                          {tool}
                        </span>
                      ))}
                    </div>

                    <Link
                      href={`/case-studies#${project.id}`}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-navy hover:text-bronze"
                    >
                      <span>Open full case file</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border border-navy/15 bg-paper p-6">
            <div>
              <p className="font-heading text-xl text-navy">
                Also documented in the full archive: Enterprise BI at CVA Multi
                Services &amp; Weighted Positioning Matrix
              </p>
              <p className="mt-1 text-xs text-ink-secondary">
                Plus an interactive Citation Snapshot prototype for testing
                buying-intent queries.
              </p>
            </div>
            <Link href="/case-studies" className="btn-primary-dark">
              <span>Explore All 6 Case Studies</span>
              <ArrowUpRight className="h-4 w-4 text-bronze-light" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* =========================================================
          G. STRATEGIC FRAMEWORKS & METHODOLOGIES
          ========================================================= */}
      <StrategicFrameworks />

      {/* =========================================================
          H. INSIGHTS & THOUGHT LEADERSHIP
          ========================================================= */}
      <section
        id="insights"
        aria-labelledby="insights-heading"
        className="border-b border-navy/12 bg-paper py-20 sm:py-28"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="max-w-2xl">
            <p className="eyebrow text-bronze">
              Insights &amp; Thought Leadership
            </p>
            <h2
              id="insights-heading"
              className="mt-3 text-3xl sm:text-4xl lg:text-[2.65rem]"
            >
              Field notes on positioning, search discovery, and growth economics.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-ink-secondary sm:text-base">
              Practical lessons drawn from real audits, campaign reviews, and BI
              engagements—written for founders and operators who prefer clear
              reasoning over marketing clichés.
            </p>
          </div>

          <div className="mt-10">
            <InsightsShowcase />
          </div>
        </div>
      </section>

      {/* =========================================================
          I. VERIFICATION & CREDIBILITY LEDGER
          (Honest Credibility Alternative to Fictional Testimonials)
          ========================================================= */}
      <section
        aria-labelledby="verification-heading"
        className="border-b border-navy/12 bg-stone py-20 sm:py-24"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-center">
            <div>
              <p className="eyebrow text-bronze">
                Credibility &amp; Operating Standards
              </p>
              <h2
                id="verification-heading"
                className="mt-3 text-3xl sm:text-4xl"
              >
                Proof over fabricated praise: how every deliverable is held
                accountable.
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-ink-secondary sm:text-base">
                You will not find anonymous quote cards or unverifiable
                &ldquo;340% growth&rdquo; banners here. Credibility is earned
                by showing exact methods, naming sample boundaries, and
                connecting every recommendation to checkable evidence.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href={BRAND_PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary-dark"
                >
                  <span>Verify Profile on LinkedIn</span>
                  <ArrowUpRight className="h-4 w-4 text-bronze" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {[
                {
                  icon: ShieldCheck,
                  title: "Explicit Evidence Classification",
                  detail:
                    "Every strategic claim in my briefs and case files is tagged as Measured, Supported, Directional, or Estimate—eliminating silent guesswork.",
                },
                {
                  icon: FileCheck2,
                  title: "Documented Methodological Limits",
                  detail:
                    "Public audits disclose sample sizes, proxy methods, and unmeasured post-handoff outcomes so you can judge analytical rigor directly.",
                },
                {
                  icon: CheckCircle2,
                  title: "Live Source Verification Gate",
                  detail:
                    "AI workflows accelerate synthesis, never replace verification. Directory listings, roundups, and datasets are checked at the primary source.",
                },
                {
                  icon: Award,
                  title: "Verified Credentials & Code",
                  detail:
                    "B.Sc. Mathematics & Computer Science (UniPort), 3+ years BI practice, 9 Anthropic AI Fluency certificates, and inspectable repositories.",
                },
              ].map((anchor) => {
                const Icon = anchor.icon;
                return (
                  <div key={anchor.title} className="surface-card p-6">
                    <Icon className="h-5 w-5 text-bronze" aria-hidden="true" />
                    <h3 className="mt-3 text-lg text-navy">{anchor.title}</h3>
                    <p className="mt-2 text-xs leading-relaxed text-ink-secondary">
                      {anchor.detail}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          J. COLLABORATION & SERVICES
          ========================================================= */}
      <section
        id="services"
        aria-labelledby="services-heading"
        className="border-b border-navy/12 bg-paper py-20 sm:py-28"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <p className="eyebrow text-bronze">Collaboration &amp; Services</p>
              <h2
                id="services-heading"
                className="mt-3 text-3xl sm:text-4xl lg:text-[2.65rem]"
              >
                Ways we can work together on positioning, research, and growth.
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-ink-secondary">
              Available for focused consulting sprints, ongoing strategic
              advisory, and full-time Product Marketing, Growth Strategy, or
              Marketing Analytics roles.
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {COLLABORATION_SERVICES.map((service, idx) => (
              <Reveal key={service.id} delayMs={idx * 60}>
                <div className="surface-card surface-card-interactive flex h-full flex-col justify-between p-6 sm:p-8">
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs font-semibold text-bronze">
                        ENGAGEMENT {service.number}
                      </span>
                      <span className="font-mono text-[10px] uppercase tracking-wider text-ink-muted">
                        Consulting · Advisory · Embedded
                      </span>
                    </div>

                    <h3 className="mt-3 text-2xl text-navy">{service.title}</h3>
                    <p className="mt-2 text-xs font-medium text-bronze">
                      Best for: {service.bestFor}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
                      {service.problemSolved}
                    </p>

                    <ul className="mt-5 space-y-2 border-t border-navy/10 pt-4 text-xs text-navy">
                      {service.scope.map((s) => (
                        <li key={s} className="flex items-start gap-2">
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-bronze" />
                          <span>{s}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 pt-4">
                    <Link
                      href={`/contact?topic=${encodeURIComponent(
                        service.inquiryPreset
                      )}`}
                      className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-navy transition-colors hover:text-bronze"
                    >
                      <span>Discuss this scope</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================
          K. CONTACT & CONVERSION SECTION
          ========================================================= */}
      <section
        id="contact"
        aria-label="Contact and inquiry form"
        className="editorial-grid-bg py-20 sm:py-28"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <ContactSection />
        </div>
      </section>
    </div>
  );
}
