"use client";

import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { CASE_STUDIES, ProjectStatus } from "@/data/portfolioData";
import CaseStudyVisual from "@/components/CaseStudyVisual";
import CitationSnapshot from "@/components/CitationSnapshot";

const STATUS_FILTERS: ("All" | ProjectStatus)[] = [
  "All",
  "Completed Audit",
  "Ongoing Role",
  "Active Methodology",
  "Production System",
];

export default function CaseStudiesArchive() {
  const [selectedStatus, setSelectedStatus] = useState<"All" | ProjectStatus>(
    "All"
  );

  const visibleCases =
    selectedStatus === "All"
      ? CASE_STUDIES
      : CASE_STUDIES.filter((c) => c.status === selectedStatus);

  return (
    <div>
      {/* Status Filter Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-navy/12 pb-6">
        <div
          role="group"
          aria-label="Filter projects by status"
          className="flex flex-wrap gap-2"
        >
          {STATUS_FILTERS.map((st) => {
            const active = st === selectedStatus;
            return (
              <button
                key={st}
                type="button"
                onClick={() => setSelectedStatus(st)}
                className={`px-3.5 py-2 font-mono text-xs uppercase tracking-wider transition-colors ${
                  active
                    ? "border border-navy bg-navy text-paper"
                    : "border border-navy/18 bg-white text-ink-secondary hover:border-navy hover:text-navy"
                }`}
              >
                {st}
              </button>
            );
          })}
        </div>

        <p className="font-mono text-xs text-ink-muted">
          Showing {visibleCases.length} of {CASE_STUDIES.length} documented case
          files
        </p>
      </div>

      {/* Case Files */}
      <div className="mt-10 space-y-12">
        {visibleCases.map((project) => (
          <article
            key={project.id}
            id={project.id}
            className="surface-card scroll-mt-28 p-6 sm:p-9 lg:p-11"
          >
            {/* Header Bar */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-navy/12 pb-4">
              <div className="flex flex-wrap items-center gap-3">
                <span className="font-mono text-xs font-semibold text-bronze">
                  CASE FILE {project.number}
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
                <span className="evidence-pill border-bronze/45 bg-bronze/10 text-bronze">
                  {project.evidenceTag}
                </span>
              </div>
            </div>

            {/* Title & Organization */}
            <div className="mt-6">
              <p className="font-mono text-xs text-ink-muted">
                {project.organization} · {project.timeframe}
              </p>
              <h2 className="mt-2 max-w-4xl text-2xl text-navy sm:text-3xl lg:text-4xl">
                {project.title}
              </h2>
              <p className="mt-3 max-w-3xl text-base leading-relaxed text-ink-secondary">
                {project.summary}
              </p>
            </div>

            {/* Structured 6-Part Case File Breakdown */}
            <div className="mt-8 grid gap-8 border-t border-navy/10 pt-8 lg:grid-cols-2">
              <div className="space-y-6">
                <div>
                  <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-bronze">
                    01 // Business Context
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                    {project.context}
                  </p>
                </div>

                <div>
                  <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-bronze">
                    02 // Problem or Opportunity
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                    {project.problem}
                  </p>
                </div>

                <div>
                  <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-bronze">
                    03 // Research &amp; Verified Insights
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                    {project.research}
                  </p>
                </div>
              </div>

              <div className="space-y-6 lg:border-l lg:border-navy/10 lg:pl-8">
                <div>
                  <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-bronze">
                    04 // Strategic Approach
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                    {project.strategy}
                  </p>
                </div>

                <div>
                  <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-bronze">
                    05 // Execution &amp; Deliverables
                  </h3>
                  <ul className="mt-2.5 space-y-2 text-sm leading-relaxed text-ink">
                    {project.execution.map((step) => (
                      <li key={step} className="flex items-start gap-2.5">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-bronze" />
                        <span>{step}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="border-l-2 border-bronze bg-paper p-4">
                  <h3 className="font-mono text-[11px] font-semibold uppercase tracking-wider text-bronze">
                    06 // Results, Progress &amp; Methodological Limits
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-ink-secondary">
                    {project.progressAndLimits}
                  </p>
                  <p className="mt-2 font-mono text-[11px] text-ink-muted">
                    Basis: {project.evidenceBasis}
                  </p>
                </div>
              </div>
            </div>

            {/* Bespoke Schematic Visualization */}
            <div className="mt-8">
              <CaseStudyVisual type={project.visualType} />
            </div>

            {/* Interactive Citation Snapshot embedded right under the AI Visibility Audit */}
            {project.id === "ai-visibility-audit" && (
              <div className="mt-6">
                <CitationSnapshot />
              </div>
            )}

            {/* Footer Tools & External Reference */}
            <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-navy/10 pt-5">
              <div className="flex flex-wrap gap-2">
                {project.tools.map((tool) => (
                  <span
                    key={tool}
                    className="border border-navy/15 bg-paper px-2.5 py-1 font-mono text-[11px] text-ink-secondary"
                  >
                    {tool}
                  </span>
                ))}
              </div>

              {project.externalLink && (
                <a
                  href={project.externalLink.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-navy hover:text-bronze"
                >
                  <span>{project.externalLink.label}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              )}
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
