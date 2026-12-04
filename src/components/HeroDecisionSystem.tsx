"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, CheckCircle2, Layers, GitBranch, BarChart3 } from "lucide-react";

interface LensMode {
  id: string;
  code: string;
  tabLabel: string;
  badge: string;
  title: string;
  question: string;
  inputs: { label: string; detail: string }[];
  verificationStep: string;
  decisionOutput: string;
  proofRef: { label: string; href: string };
}

const LENSES: LensMode[] = [
  {
    id: "positioning",
    code: "LENS 01 // POSITIONING & DISCOVERY",
    tabLabel: "Positioning",
    badge: "DIRECTIONAL · VERIFIED",
    title: "Customer & Search Evidence → Category Positioning",
    question:
      "Why does a live product rank on keywords yet miss buyer shortlists?",
    inputs: [
      {
        label: "Commercial Buyer Queries",
        detail: "High-intent comparison & category evaluation terms",
      },
      {
        label: "Directory & Roundup Framing",
        detail: "G2, Capterra, Crunchbase & independent software lists",
      },
      {
        label: "Competitor Control Check",
        detail: "Benchmarking Brand A against incumbent Brand B",
      },
    ],
    verificationStep:
      "Full-page source inspection rules out snippet truncation and isolates category taxonomy drift.",
    decisionOutput:
      "Re-align third-party category tags first → close roundup gaps → ship structured comparison page.",
    proofRef: {
      label: "Inspect 9-Step AI Visibility Case File",
      href: "/case-studies#ai-visibility-audit",
    },
  },
  {
    id: "funnel",
    code: "LENS 02 // FUNNEL & SPEND SIGNAL",
    tabLabel: "Growth & DTC",
    badge: "DIAGNOSTIC SEQUENCE",
    title: "Find the Friction Before Buying More Traffic",
    question:
      "Where is margin leaking between ad click, product page, and repeat order?",
    inputs: [
      {
        label: "Gate 01 → 02: CVR then CAC",
        detail: "Check store conversion baselines before blaming media cost",
      },
      {
        label: "Gate 03: Customer Journey",
        detail: "Audit message match from ad hook to landing offer & checkout",
      },
      {
        label: "Gate 04: ROAS Allocation",
        detail: "Scale paid spend only after post-click leaks are resolved",
      },
    ],
    verificationStep:
      "Separates Reach Channels (discovery) from Credibility Channels (decision-point proof).",
    decisionOutput:
      "Fix conversion bottlenecks and activate dormant review assets before raising acquisition spend.",
    proofRef: {
      label: "Explore MIOS · The Spend Signal",
      href: "/case-studies#mios-spend-signal",
    },
  },
  {
    id: "analytics",
    code: "LENS 03 // BI & DECISION LEDGER",
    tabLabel: "Analytics & BI",
    badge: "MEASURED · SQL / POWER BI",
    title: "Multi-Source Telemetry → Executive Clarity",
    question:
      "What do operational, financial, and campaign datasets actually justify?",
    inputs: [
      {
        label: "SQL & Python ETL",
        detail: "Clean, join, and validate multi-source operational & market tables",
      },
      {
        label: "Power BI KPI Architecture",
        detail: "Decision-ready dashboards built around leading indicators",
      },
      {
        label: "Evidence Classification",
        detail: "Every claim tagged: Measured · Benchmark · Directional · Estimate",
      },
    ],
    verificationStep:
      "Cross-checks assumptions against live source records before recommendations enter a deck.",
    decisionOutput:
      "Commercial feasibility briefs, GTM launch plans, and KPI systems stakeholders can defend.",
    proofRef: {
      label: "View BI & Positioning Work",
      href: "/case-studies#cva-business-intelligence",
    },
  },
];

export default function HeroDecisionSystem() {
  const [activeIndex, setActiveIndex] = useState(0);
  const active = LENSES[activeIndex];

  return (
    <aside
      aria-label="Interactive strategic decision system"
      className="relative border border-paper/16 bg-[#101E38]/90 p-5 shadow-[0_28px_70px_-24px_rgba(0,0,0,0.65)] backdrop-blur-sm sm:p-6"
    >
      {/* Top Architectural Header Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-paper/12 pb-4">
        <div className="flex items-center gap-2">
          <span
            className="signal-dot h-2 w-2 rounded-full bg-bronze-light"
            aria-hidden="true"
          />
          <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-paper/75">
            EI Decision Architecture
          </span>
        </div>
        <span className="border border-bronze-light/40 bg-bronze-light/10 px-2 py-0.5 font-mono text-[10px] uppercase tracking-widest text-bronze-light">
          {active.badge}
        </span>
      </div>

      {/* Interactive Lens Selector */}
      <div
        role="tablist"
        aria-label="Strategic diagnostic lenses"
        className="mt-4 grid grid-cols-3 gap-1.5 bg-navy-deep/80 p-1"
      >
        {LENSES.map((lens, idx) => {
          const selected = idx === activeIndex;
          const Icon =
            idx === 0 ? Layers : idx === 1 ? GitBranch : BarChart3;
          return (
            <button
              key={lens.id}
              role="tab"
              type="button"
              aria-selected={selected}
              onClick={() => setActiveIndex(idx)}
              className={`flex items-center justify-center gap-1.5 px-2.5 py-2 text-xs font-medium transition-all ${
                selected
                  ? "border border-bronze-light/45 bg-navy-mid text-paper shadow-sm"
                  : "border border-transparent text-paper/60 hover:text-paper"
              }`}
            >
              <Icon className="h-3.5 w-3.5 text-bronze-light" aria-hidden="true" />
              <span>{lens.tabLabel}</span>
            </button>
          );
        })}
      </div>

      {/* Active Lens Body */}
      <div className="mt-5">
        <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-bronze-light">
          {active.code}
        </p>
        <h2 className="mt-1.5 font-heading text-xl leading-snug text-paper sm:text-2xl">
          {active.title}
        </h2>
        <p className="mt-1.5 text-xs leading-relaxed text-paper/70">
          {active.question}
        </p>

        {/* Input Nodes */}
        <div className="mt-4 space-y-2">
          {active.inputs.map((inp, idx) => (
            <div
              key={inp.label}
              className="flex items-start gap-3 border border-paper/10 bg-navy-deep/55 px-3.5 py-2.5"
            >
              <span className="mt-0.5 font-mono text-[10px] font-semibold text-bronze-light">
                0{idx + 1}
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-xs font-semibold text-paper">{inp.label}</p>
                <p className="text-[11px] leading-snug text-paper/65">
                  {inp.detail}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* SVG Connector Pipeline */}
        <div className="my-2.5 flex items-center justify-center" aria-hidden="true">
          <svg width="220" height="22" viewBox="0 0 220 22" className="overflow-visible">
            <line
              x1="110"
              y1="0"
              x2="110"
              y2="22"
              stroke="#D69E5C"
              strokeWidth="1.5"
              className="animate-dash-flow"
            />
            <circle cx="110" cy="11" r="3.5" fill="#D69E5C" />
          </svg>
        </div>

        {/* Verification Gate */}
        <div className="border-l-2 border-bronze-light bg-paper/[0.05] px-3.5 py-2.5">
          <div className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-bronze-light">
            <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Verification Gate</span>
          </div>
          <p className="mt-1 text-xs leading-relaxed text-paper/85">
            {active.verificationStep}
          </p>
        </div>

        {/* Strategic Action Output */}
        <div className="mt-3 border border-emerald-400/25 bg-emerald-950/30 px-3.5 py-3">
          <p className="font-mono text-[10px] uppercase tracking-wider text-emerald-300">
            Decision Output
          </p>
          <p className="mt-1 text-xs font-medium leading-relaxed text-paper">
            {active.decisionOutput}
          </p>
        </div>

        {/* Footer Proof Link */}
        <div className="mt-4 flex items-center justify-between border-t border-paper/12 pt-3.5 text-xs">
          <span className="font-mono text-[10px] text-paper/55">
            SQL · Python · Power BI · GTM
          </span>
          <Link
            href={active.proofRef.href}
            className="inline-flex items-center gap-1 font-medium text-bronze-light transition-colors hover:text-paper"
          >
            <span>{active.proofRef.label}</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </aside>
  );
}
