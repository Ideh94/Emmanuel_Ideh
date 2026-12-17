"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";

const STARTING_POINTS = [
  {
    id: "positioning",
    label: "Clarify my product",
    title: "Make it easier for the right people to understand your offer.",
    description: "We can look at what customers need, how they describe the problem, and whether your message makes the value clear.",
    steps: ["Listen to customer language", "Review how the offer is framed", "Choose the clearest next change"],
    outcome: "A sharper product story and practical positioning priorities.",
    href: "/case-studies#ai-visibility-audit",
    linkLabel: "See positioning work",
  },
  {
    id: "growth",
    label: "Improve growth",
    title: "Find where the customer journey is losing momentum.",
    description: "Before adding more activity or spend, understand what happens from first interest through purchase and return.",
    steps: ["Review the customer journey", "Check the offer and conversion signals", "Prioritise the biggest opportunity"],
    outcome: "A focused set of growth actions, grounded in what the journey shows.",
    href: "/case-studies#mios-spend-signal",
    linkLabel: "See growth work",
  },
  {
    id: "measurement",
    label: "Make sense of data",
    title: "Turn scattered numbers into a decision your team can use.",
    description: "Start with the business question, check the quality of the information, and make the useful signals easy to understand.",
    steps: ["Agree on the question", "Check the underlying information", "Connect measures to a decision"],
    outcome: "Clear measures and reporting that help the team decide what to do next.",
    href: "/case-studies#cva-business-intelligence",
    linkLabel: "See analytics work",
  },
];

export default function HeroDecisionSystem() {
  const [activeIndex, setActiveIndex] = useState(0);
  const active = STARTING_POINTS[activeIndex];

  return (
    <aside aria-label="Ways I can help" className="rounded-2xl bg-paper p-5 text-navy shadow-[0_24px_60px_-24px_rgba(0,0,0,0.55)] sm:p-7">
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-bronze">A good place to start</p>
      <h2 className="mt-2 text-xl sm:text-2xl">What are you working through?</h2>
      <p className="mt-2 text-sm leading-relaxed text-ink-secondary">Choose a topic to see how I approach it.</p>

      <div role="tablist" aria-label="Choose a topic" className="mt-5 grid grid-cols-1 gap-2 sm:grid-cols-3">
        {STARTING_POINTS.map((item, index) => {
          const selected = index === activeIndex;
          return (
            <button
              key={item.id}
              id={"starting-point-tab-" + item.id}
              type="button"
              role="tab"
              aria-selected={selected}
              aria-controls="starting-point-panel"
              onClick={() => setActiveIndex(index)}
              className={"min-h-11 rounded-lg border px-3 py-2.5 text-left text-sm font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bronze sm:text-center " + (selected ? "border-navy bg-navy text-paper" : "border-navy/15 bg-white text-navy hover:border-bronze hover:bg-stone")}
            >
              {item.label}
            </button>
          );
        })}
      </div>

      <div id="starting-point-panel" role="tabpanel" aria-labelledby={"starting-point-tab-" + active.id} aria-live="polite" className="mt-6 rounded-xl border border-navy/10 bg-white p-4 sm:p-5">
        <h3 className="text-lg font-semibold leading-snug sm:text-xl">{active.title}</h3>
        <p className="mt-2 text-sm leading-relaxed text-ink-secondary">{active.description}</p>
        <ul className="mt-4 grid gap-2 sm:grid-cols-3">
          {active.steps.map((step) => (
            <li key={step} className="flex items-start gap-2 text-xs leading-relaxed text-ink-secondary">
              <Check className="mt-0.5 h-4 w-4 shrink-0 text-bronze" aria-hidden="true" />
              <span>{step}</span>
            </li>
          ))}
        </ul>
        <p className="mt-4 border-l-2 border-bronze bg-stone px-3 py-2.5 text-sm font-medium leading-relaxed">{active.outcome}</p>
        <Link href={active.href} className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-navy underline decoration-bronze underline-offset-4 hover:text-bronze">
          <span>{active.linkLabel}</span>
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    </aside>
  );
}
