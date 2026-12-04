import { CaseStudyItem } from "@/data/portfolioData";

interface CaseStudyVisualProps {
  type: CaseStudyItem["visualType"];
}

export default function CaseStudyVisual({ type }: CaseStudyVisualProps) {
  if (type === "ai-citation") {
    return (
      <div className="border border-navy/15 bg-stone/70 p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-navy/12 pb-3">
          <span className="eyebrow text-bronze">
            Audit Schematic // Brand A vs. Brand B (Control)
          </span>
          <span className="font-mono text-[11px] text-ink-muted">
            Full-Page HTML Checked · 2 Commercial Queries / Brand
          </span>
        </div>

        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          <div className="border border-navy/15 bg-white p-4">
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs font-semibold text-navy">
                BRAND A (TARGET)
              </span>
              <span className="border border-bronze/40 bg-bronze/10 px-2 py-0.5 font-mono text-[10px] text-bronze">
                GAP CONFIRMED
              </span>
            </div>
            <ul className="mt-3 space-y-2 text-xs text-ink-secondary">
              <li className="flex justify-between border-b border-navy/8 pb-1.5">
                <span>Classic Web Presence</span>
                <span className="font-mono text-navy">Indexed / Active</span>
              </li>
              <li className="flex justify-between border-b border-navy/8 pb-1.5">
                <span>Category Roundups (2)</span>
                <span className="font-mono font-semibold text-[#9E3333]">
                  0 / 2 Cited
                </span>
              </li>
              <li className="flex justify-between">
                <span>Directory Taxonomy</span>
                <span className="font-mono text-bronze">
                  Misaligned Category
                </span>
              </li>
            </ul>
          </div>

          <div className="border border-navy/15 bg-white p-4">
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs font-semibold text-navy">
                BRAND B (CONTROL)
              </span>
              <span className="border border-emerald-signal/40 bg-emerald-signal/10 px-2 py-0.5 font-mono text-[10px] text-emerald-signal">
                BENCHMARK VALIDATED
              </span>
            </div>
            <ul className="mt-3 space-y-2 text-xs text-ink-secondary">
              <li className="flex justify-between border-b border-navy/8 pb-1.5">
                <span>Classic Web Presence</span>
                <span className="font-mono text-navy">Category Incumbent</span>
              </li>
              <li className="flex justify-between border-b border-navy/8 pb-1.5">
                <span>Category Roundups (2)</span>
                <span className="font-mono font-semibold text-emerald-signal">
                  2 / 2 Cited
                </span>
              </li>
              <li className="flex justify-between">
                <span>Directory Taxonomy</span>
                <span className="font-mono text-emerald-signal">
                  Aligned &amp; Redundant
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-4 grid gap-2 sm:grid-cols-3">
          {[
            {
              step: "Days 1–10",
              action: "Correct category tags on G2, Capterra & SaaSWorthy",
            },
            {
              step: "Days 11–20",
              action: "Outreach to the 2 verified roundup omissions",
            },
            {
              step: "Days 21–30",
              action: "Publish owned comparison page + schema markup",
            },
          ].map((item) => (
            <div
              key={item.step}
              className="border border-navy/12 bg-paper px-3.5 py-2.5"
            >
              <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-bronze">
                {item.step}
              </p>
              <p className="mt-1 text-xs leading-snug text-navy">{item.action}</p>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (type === "channel-verification") {
    return (
      <div className="border border-navy/15 bg-stone/70 p-5 sm:p-6">
        <p className="eyebrow text-bronze">
          Verification Pivot // Premise Check vs. Strategic Action
        </p>
        <div className="mt-4 grid gap-3 md:grid-cols-3">
          <div className="border border-navy/15 bg-white p-4">
            <p className="font-mono text-[10px] uppercase tracking-wider text-ink-muted">
              01 // Unverified Premise
            </p>
            <p className="mt-2 font-heading text-base text-navy">
              &ldquo;No G2 presence—create a profile for new traffic.&rdquo;
            </p>
            <p className="mt-2 text-xs text-ink-secondary">
              Plausible-sounding AI draft assumption treating software directories as cold acquisition channels.
            </p>
          </div>

          <div className="border-2 border-bronze/55 bg-paper p-4">
            <p className="font-mono text-[10px] uppercase tracking-wider text-bronze">
              02 // Live Source Check
            </p>
            <p className="mt-2 font-heading text-base text-navy">
              Claimed G2 profile found—sitting at 0 reviews.
            </p>
            <p className="mt-2 text-xs text-ink-secondary">
              Direct inspection overturned the factual premise and reframed the channel&apos;s job around buyer trust.
            </p>
          </div>

          <div className="border border-navy/15 bg-navy text-paper p-4">
            <p className="font-mono text-[10px] uppercase tracking-wider text-bronze-light">
              03 // Corrected Strategy
            </p>
            <p className="mt-2 font-heading text-base text-paper">
              Activate decision-point credibility via review generation.
            </p>
            <p className="mt-2 text-xs text-paper/75">
              Classify channels strictly by role: Reach (awareness) vs. Credibility (closing shortlists).
            </p>
          </div>
        </div>
      </div>
    );
  }

  if (type === "dtc-signal") {
    const gates = [
      {
        num: "01",
        metric: "CVR",
        name: "Conversion Rate",
        check: "Audit store & landing conversion before blaming ad cost.",
      },
      {
        num: "02",
        metric: "CAC",
        name: "Acquisition Cost",
        check: "Test unit cost against contribution margin & repeat rate.",
      },
      {
        num: "03",
        metric: "JOURNEY",
        name: "Customer Journey",
        check: "Verify ad-to-page message continuity & checkout friction.",
      },
      {
        num: "04",
        metric: "ROAS",
        name: "Return on Spend",
        check: "Scale media budgets only once upstream gates hold.",
      },
    ];
    return (
      <div className="border border-navy/15 bg-navy-deep p-5 text-paper sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-paper/12 pb-3">
          <span className="eyebrow text-bronze-light">
            MIOS · The Spend Signal // Diagnostic Order
          </span>
          <span className="font-mono text-[11px] text-paper/60">
            Rule: Fix Friction Before Buying Traffic
          </span>
        </div>
        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {gates.map((g) => (
            <div
              key={g.num}
              className="border border-paper/14 bg-navy/70 p-4"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-[11px] text-bronze-light">
                  GATE {g.num}
                </span>
                <span className="font-mono text-xs font-semibold text-paper">
                  {g.metric}
                </span>
              </div>
              <p className="mt-2 font-heading text-base text-paper">{g.name}</p>
              <p className="mt-1.5 text-xs leading-relaxed text-paper/70">
                {g.check}
              </p>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (type === "positioning-gtm") {
    return (
      <div className="border border-navy/15 bg-stone/70 p-5 sm:p-6">
        <p className="eyebrow text-bronze">
          Product-to-Market Architecture // Aixicoils Workflow
        </p>
        <div className="mt-4 grid gap-3 sm:grid-cols-4">
          {[
            {
              stage: "01 // Evidence",
              title: "Market & Competitive Signals",
              desc: "Customer pain points, competitor claims & live campaign telemetry.",
            },
            {
              stage: "02 // Positioning",
              title: "Value Proposition Hierarchy",
              desc: "Translate software features into commercial buyer outcomes.",
            },
            {
              stage: "03 // Brief",
              title: "Structured Campaign Briefs",
              desc: "Connect target segment, message, channel job & launch KPIs.",
            },
            {
              stage: "04 // Feedback",
              title: "Live Campaign Analytics",
              desc: "Measure response, spot messaging drift & refine GTM execution.",
            },
          ].map((node) => (
            <div key={node.stage} className="border border-navy/12 bg-white p-4">
              <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-bronze">
                {node.stage}
              </p>
              <p className="mt-2 font-heading text-base text-navy">
                {node.title}
              </p>
              <p className="mt-1.5 text-xs leading-relaxed text-ink-secondary">
                {node.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (type === "bi-operations") {
    return (
      <div className="border border-navy/15 bg-stone/70 p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-navy/12 pb-3">
          <span className="eyebrow text-bronze">
            Enterprise &amp; Agribusiness BI Architecture // CVA Multi Services
          </span>
          <span className="font-mono text-[11px] text-ink-muted">
            Power BI · SQL · Excel · Feasibility Research
          </span>
        </div>
        <div className="mt-4 grid gap-3 sm:grid-cols-3">
          <div className="border border-navy/12 bg-white p-4">
            <p className="font-mono text-[10px] uppercase tracking-wider text-bronze">
              Layer 01 // Data Hygiene
            </p>
            <p className="mt-1.5 font-heading text-base text-navy">
              Multi-Source ETL &amp; Cleaning
            </p>
            <p className="mt-1.5 text-xs text-ink-secondary">
              Consolidate field agriculture logs, financial records, and external market datasets into validated tables.
            </p>
          </div>
          <div className="border border-navy/12 bg-white p-4">
            <p className="font-mono text-[10px] uppercase tracking-wider text-bronze">
              Layer 02 // Visibility
            </p>
            <p className="mt-1.5 font-heading text-base text-navy">
              Power BI KPI Dashboards
            </p>
            <p className="mt-1.5 text-xs text-ink-secondary">
              Track operational throughput, cost variance, and unit trends in executive-ready visual views.
            </p>
          </div>
          <div className="border border-navy/12 bg-white p-4">
            <p className="font-mono text-[10px] uppercase tracking-wider text-bronze">
              Layer 03 // Commercial Action
            </p>
            <p className="mt-1.5 font-heading text-base text-navy">
              Feasibility &amp; Capital Decisions
            </p>
            <p className="mt-1.5 text-xs text-ink-secondary">
              Pair internal trendlines with market demand studies to guide project planning and process improvements.
            </p>
          </div>
        </div>
      </div>
    );
  }

  // positioning-matrix
  const criteria = [
    { label: "Commercial Clarity (Understood in <5s)", weight: "25%" },
    { label: "Problem Urgency for Founders & Teams", weight: "25%" },
    { label: "Traceability to Verified Proof Pillars", weight: "20%" },
    { label: "Differentiation vs. Generic Marketers", weight: "15%" },
    { label: "Alignment Across Product, Growth & BI", weight: "15%" },
  ];

  return (
    <div className="border border-navy/15 bg-stone/70 p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-navy/12 pb-3">
        <span className="eyebrow text-bronze">
          Weighted Positioning Matrix // 10 Candidates Evaluated
        </span>
        <span className="font-mono text-[11px] text-ink-muted">
          5 Decision Criteria · CTA Ladder Architecture
        </span>
      </div>
      <div className="mt-4 grid gap-2.5 sm:grid-cols-5">
        {criteria.map((c) => (
          <div key={c.label} className="border border-navy/12 bg-white p-3.5">
            <span className="font-mono text-sm font-semibold text-bronze">
              {c.weight}
            </span>
            <p className="mt-1.5 text-xs leading-snug text-navy">{c.label}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
