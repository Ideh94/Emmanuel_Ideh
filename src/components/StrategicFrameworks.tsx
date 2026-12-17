"use client";

import { useState } from "react";

const FRAMEWORKS = [
  {
    id: "operating-loop",
    tabCode: "01 // OPERATING SYSTEM",
    tabTitle: "Diagnose → Position → Grow",
  },
  {
    id: "spend-signal",
    tabCode: "02 // FUNNEL DIAGNOSTIC",
    tabTitle: "CVR → CAC → Journey → ROAS",
  },
  {
    id: "aeo-workflow",
    tabCode: "03 // AI VISIBILITY (9-STEP)",
    tabTitle: "9-Step Citation Audit",
  },
  {
    id: "evidence-protocol",
    tabCode: "04 // GOVERNANCE",
    tabTitle: "Evidence-Labeling System",
  },
] as const;

const DTC_GATES = [
  {
    gate: "GATE 01",
    metric: "CVR — Conversion Rate",
    headline: "Does qualified traffic convert once it arrives?",
    diagnosticQuestion:
      "Where does conversion break across device type, landing page template, or traffic intent cohort?",
    dataCheck:
      "Segment store/funnel CVR by high-intent vs. cold entry pages, mobile vs. desktop, and checkout step completion.",
    commonMistake:
      "Increasing ad spend or testing ten new hooks while mobile product pages bury proof or complicate checkout.",
    strategicMove:
      "Fix page hierarchy, offer clarity, and checkout drop-off first—every 10% lift in CVR lowers effective CAC across all channels.",
  },
  {
    gate: "GATE 02",
    metric: "CAC — Customer Acquisition Cost",
    headline: "Do the unit economics work on contribution margin?",
    diagnosticQuestion:
      "Is blended and channel-specific CAC sustainable against first-order gross margin and 60/90-day repeat behavior?",
    dataCheck:
      "Join campaign spend with order margin, discount depth, refund rate, and cohort repeat rate in SQL / Excel / Power BI.",
    commonMistake:
      "Celebrating top-line revenue growth while heavy discounting and rising CPA quietly turn first orders margin-negative.",
    strategicMove:
      "Set clear allowable-CAC guardrails by product tier before approving incremental media budgets.",
  },
  {
    gate: "GATE 03",
    metric: "Customer Journey & Channel Role",
    headline: "Do the ad, landing page, and trust signals tell one story?",
    diagnosticQuestion:
      "When a buyer clicks an ad or searches your brand name, does every touchpoint reinforce the same promise?",
    dataCheck:
      "Audit message continuity from ad creative → landing headline → third-party reviews (G2/Trustpilot) → onboarding.",
    commonMistake:
      "Running sharp problem-led ads that dump visitors onto a generic homepage—or neglecting zero-review directory profiles.",
    strategicMove:
      "Align landing copy to campaign intent and activate Credibility Channels at the final comparison moment.",
  },
  {
    gate: "GATE 04",
    metric: "ROAS — Return on Ad Spend",
    headline: "Now that leaks are sealed, where should capital scale?",
    diagnosticQuestion:
      "Which campaigns and audiences generate incremental, margin-healthy return once funnel friction is removed?",
    dataCheck:
      "Evaluate marginal ROAS and MER (Marketing Efficiency Ratio) alongside verified conversion baselines.",
    commonMistake:
      "Treating ROAS as the starting diagnostic metric instead of the final scoreboard of product, positioning, and funnel health.",
    strategicMove:
      "Scale winning creative and channels with confidence, backed by clean attribution and conversion fundamentals.",
  },
];

const NINE_STEPS = [
  { step: "01", name: "Define Brand & Category", detail: "Lock exact commercial category and core buyer problem." },
  { step: "02", name: "Map Buying Queries", detail: "Select high-intent evaluation & comparison search queries." },
  { step: "03", name: "Classify Query Intent", detail: "Tag commercial shortlist vs. informational vs. navigational intent." },
  { step: "04", name: "Query Answer Engines", detail: "Run structured prompts across ChatGPT, Perplexity & Claude (or documented proxy)." },
  { step: "05", name: "Extract Citations", detail: "Normalize every cited domain, roundup URL, and directory source." },
  { step: "06", name: "Verify Full Pages", detail: "Inspect full source articles to rule out snippet truncation artifacts." },
  { step: "07", name: "Control Benchmark", detail: "Compare against an incumbent control brand to confirm method validity." },
  { step: "08", name: "Rank Visibility Gaps", detail: "Score omissions by buyer impact and speed of remediation." },
  { step: "09", name: "Sequence 30-Day Plan", detail: "Fix directory taxonomy → roundup outreach → schema comparison page." },
];

const EVIDENCE_TIERS = [
  {
    tag: "MEASURED",
    tone: "border-emerald-400/45 text-emerald-300 bg-emerald-950/40",
    definition:
      "Directly observed in verified first-party datasets, SQL/Power BI queries, or live source inspection.",
    example:
      "\"Full-page HTML check confirmed Brand A was absent from both top-ranking category roundups, and its claimed G2 profile held 0 reviews.\"",
    decisionUse: "Safe to anchor immediate execution and resource allocation.",
  },
  {
    tag: "SUPPORTED / BENCHMARK",
    tone: "border-sky-400/45 text-sky-300 bg-sky-950/40",
    definition:
      "Grounded in checked primary documentation or cited industry research with transparent methodology.",
    example:
      "\"Verified existing directory taxonomy across Crunchbase and software comparison listings against competitor category tags.\"",
    decisionUse: "Strong context for framing market standards and channel expectations.",
  },
  {
    tag: "DIRECTIONAL",
    tone: "border-bronze-light/55 text-bronze-light bg-bronze-light/10",
    definition:
      "Consistent signal observed in a bounded sample or documented proxy—valuable for prioritizing next moves, with stated limits.",
    example:
      "\"Two commercial queries per brand run via live-search proxy indicate a category-framing citation gap worth remediating before scaling content.\"",
    decisionUse: "Use to prioritize low-regret fixes and design targeted validation tests.",
  },
  {
    tag: "ESTIMATE / HYPOTHESIS",
    tone: "border-paper/30 text-paper/80 bg-paper/5",
    definition:
      "Structured commercial projection or strategic hypothesis awaiting post-launch measurement.",
    example:
      "\"Expected conversion uplift from activating customer reviews on the claimed directory listing—to be measured over 60 days.\"",
    decisionUse: "Treat explicitly as a testable assumption with pre-defined success metrics.",
  },
];

export default function StrategicFrameworks() {
  const [activeTab, setActiveTab] = useState<(typeof FRAMEWORKS)[number]["id"]>(
    "operating-loop"
  );
  const [selectedGate, setSelectedGate] = useState(0);

  return (
    <section
      id="frameworks"
      aria-labelledby="frameworks-heading"
      className="dark-editorial-grid py-20 text-paper sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="eyebrow text-bronze-light">
              Strategic Frameworks &amp; Methodologies
            </p>
            <h2
              id="frameworks-heading"
              className="mt-3 text-3xl text-paper sm:text-4xl lg:text-[2.65rem]"
            >
              How I structure messy commercial problems into clear decisions.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-paper/72">
            Tools change; disciplined thinking compounds. Explore the four
            operating frameworks I use to diagnose bottlenecks, audit visibility,
            and keep recommendations honest.
          </p>
        </div>

        {/* Interactive Framework Tabs */}
        <div
          role="tablist"
          aria-label="Strategic frameworks"
          className="mt-10 grid gap-2 sm:grid-cols-2 lg:grid-cols-4"
        >
          {FRAMEWORKS.map((fw) => {
            const active = fw.id === activeTab;
            return (
              <button
                key={fw.id}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => setActiveTab(fw.id)}
                className={`flex flex-col items-start border p-4 text-left transition-all ${
                  active
                    ? "border-bronze-light bg-navy-mid/90 shadow-lg"
                    : "border-paper/14 bg-navy-deep/60 hover:border-paper/35"
                }`}
              >
                <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-bronze-light">
                  {fw.tabCode}
                </span>
                <span className="mt-1.5 font-heading text-lg text-paper">
                  {fw.tabTitle}
                </span>
              </button>
            );
          })}
        </div>

        {/* Tab Panel Content */}
        <div className="mt-6 border border-paper/15 bg-[#0E1B33]/90 p-6 sm:p-8 lg:p-10">
          {activeTab === "operating-loop" && (
            <div>
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-paper/12 pb-5">
                <div>
                  <p className="eyebrow text-bronze-light">
                    Framework 01 // End-to-End Decision Loop
                  </p>
                  <h3 className="mt-1 text-2xl text-paper sm:text-3xl">
                    Diagnose Reality → Choose Positioning → Sequence Growth
                  </h3>
                </div>
                <span className="border border-paper/20 px-3 py-1 font-mono text-xs text-paper/75">
                  Core Operating Principle
                </span>
              </div>

              <div className="mt-8 grid gap-6 lg:grid-cols-3">
                {[
                  {
                    phase: "PHASE 01 // DIAGNOSE",
                    title: "Interrogate existing customer, product & campaign evidence",
                    inputs: [
                      "SQL / Power BI operational & campaign performance pulls",
                      "Commercial search intent & third-party review checks",
                      "Product capability vs. market perception teardown",
                    ],
                    output: "Verified Problem Statement & Bottleneck Map",
                  },
                  {
                    phase: "PHASE 02 // POSITION & DECIDE",
                    title: "Select the positioning & channel thesis that fits the evidence",
                    inputs: [
                      "Weighted scoring of candidate value propositions",
                      "Category framing alignment across owned & directory assets",
                      "Separation of Reach Channels vs. Credibility Channels",
                    ],
                    output: "Positioning Hierarchy & GTM Campaign Brief",
                  },
                  {
                    phase: "PHASE 03 // GROW & MEASURE",
                    title: "Execute focused experiments tied to commercial metrics",
                    inputs: [
                      "Dated 30/60/90-day prioritized execution sequence",
                      "Funnel gate tracking (CVR → CAC → Journey → ROAS)",
                      "Executive KPI reporting with explicit evidence labels",
                    ],
                    output: "Compounding, Defensible Commercial Growth",
                  },
                ].map((stage, i) => (
                  <div
                    key={stage.phase}
                    className="relative flex flex-col justify-between border border-paper/14 bg-navy-deep/65 p-6"
                  >
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-xs font-semibold text-bronze-light">
                          {stage.phase}
                        </span>
                        <span className="font-mono text-xs text-paper/35">
                          0{i + 1}/03
                        </span>
                      </div>
                      <h4 className="mt-3 font-heading text-xl text-paper">
                        {stage.title}
                      </h4>
                      <ul className="mt-4 space-y-2.5 text-xs leading-relaxed text-paper/75">
                        {stage.inputs.map((item) => (
                          <li key={item} className="flex items-start gap-2">
                            <span className="mt-1 h-1.5 w-1.5 shrink-0 bg-bronze-light" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-6 border-t border-paper/12 pt-4">
                      <span className="block font-mono text-[10px] uppercase tracking-wider text-paper/50">
                        Deliverable Gate
                      </span>
                      <span className="mt-1 block text-xs font-semibold text-emerald-300">
                        → {stage.output}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === "spend-signal" && (
            <div>
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-paper/12 pb-5">
                <div>
                  <p className="eyebrow text-bronze-light">
                    Framework 02 // MIOS · The Spend Signal
                  </p>
                  <h3 className="mt-1 text-2xl text-paper sm:text-3xl">
                    Interactive Funnel Audit: Click Each Gate in Causal Order
                  </h3>
                </div>
                <span className="border border-bronze-light/40 bg-bronze-light/10 px-3 py-1 font-mono text-xs text-bronze-light">
                  Select a gate below to inspect
                </span>
              </div>

              <div className="mt-7 grid gap-3 sm:grid-cols-4">
                {DTC_GATES.map((item, index) => {
                  const isCurrent = index === selectedGate;
                  return (
                    <button
                      key={item.gate}
                      type="button"
                      onClick={() => setSelectedGate(index)}
                      className={`border p-4 text-left transition-all ${
                        isCurrent
                          ? "border-bronze-light bg-navy-mid text-paper"
                          : "border-paper/15 bg-navy-deep/60 text-paper/70 hover:border-paper/35"
                      }`}
                    >
                      <span className="font-mono text-[11px] text-bronze-light">
                        {item.gate}
                      </span>
                      <p className="mt-1 font-heading text-base text-paper">
                        {item.metric}
                      </p>
                    </button>
                  );
                })}
              </div>

              <div className="mt-5 grid gap-6 border border-paper/14 bg-navy-deep/75 p-6 md:grid-cols-2">
                <div>
                  <span className="font-mono text-xs uppercase tracking-wider text-bronze-light">
                    {DTC_GATES[selectedGate].gate} {"//"}{" "}
                    {DTC_GATES[selectedGate].metric}
                  </span>
                  <h4 className="mt-2 font-heading text-2xl text-paper">
                    {DTC_GATES[selectedGate].headline}
                  </h4>
                  <p className="mt-3 text-sm leading-relaxed text-paper/80">
                    <strong className="text-paper">Core Question: </strong>
                    {DTC_GATES[selectedGate].diagnosticQuestion}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-paper/75">
                    <strong className="text-paper">Analytical Pull: </strong>
                    {DTC_GATES[selectedGate].dataCheck}
                  </p>
                </div>

                <div className="flex flex-col justify-between gap-4 border-t border-paper/12 pt-4 md:border-l md:border-t-0 md:pl-6 md:pt-0">
                  <div className="border-l-2 border-[#E07A5F] bg-paper/[0.03] p-3.5">
                    <p className="font-mono text-[10px] uppercase tracking-wider text-[#F2A68D]">
                      Expensive Mistake Avoided
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-paper/80">
                      {DTC_GATES[selectedGate].commonMistake}
                    </p>
                  </div>
                  <div className="border-l-2 border-emerald-400 bg-emerald-950/25 p-3.5">
                    <p className="font-mono text-[10px] uppercase tracking-wider text-emerald-300">
                      Recommended Action
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-paper/90">
                      {DTC_GATES[selectedGate].strategicMove}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === "aeo-workflow" && (
            <div>
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-paper/12 pb-5">
                <div>
                  <p className="eyebrow text-bronze-light">
                    Framework 03 // AI Search Visibility (AEO / GEO)
                  </p>
                  <h3 className="mt-1 text-2xl text-paper sm:text-3xl">
                    9-Step Templated Citation &amp; Category Framing Audit
                  </h3>
                </div>
                <span className="border border-paper/20 px-3 py-1 font-mono text-xs text-paper/75">
                  Validated on Target vs. Control Brand
                </span>
              </div>

              <div className="mt-7 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {NINE_STEPS.map((node) => (
                  <div
                    key={node.step}
                    className="border border-paper/14 bg-navy-deep/65 p-4"
                  >
                    <div className="flex items-center gap-2.5">
                      <span className="flex h-6 w-6 items-center justify-center border border-bronze-light/50 bg-bronze-light/10 font-mono text-[11px] font-semibold text-bronze-light">
                        {node.step}
                      </span>
                      <h4 className="font-heading text-base text-paper">
                        {node.name}
                      </h4>
                    </div>
                    <p className="mt-2.5 text-xs leading-relaxed text-paper/72">
                      {node.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === "evidence-protocol" && (
            <div>
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-paper/12 pb-5">
                <div>
                  <p className="eyebrow text-bronze-light">
                    Framework 04 // Epistemic Honesty in Strategy
                  </p>
                  <h3 className="mt-1 text-2xl text-paper sm:text-3xl">
                    The 4-Tier Evidence-Labeling Standard
                  </h3>
                </div>
                <span className="border border-paper/20 px-3 py-1 font-mono text-xs text-paper/75">
                  Applied Across Audits &amp; Briefs
                </span>
              </div>

              <div className="mt-7 grid gap-4 md:grid-cols-2">
                {EVIDENCE_TIERS.map((tier) => (
                  <div
                    key={tier.tag}
                    className="flex flex-col justify-between border border-paper/14 bg-navy-deep/65 p-5"
                  >
                    <div>
                      <span
                        className={`inline-block border px-2.5 py-1 font-mono text-[11px] font-semibold tracking-wider ${tier.tone}`}
                      >
                        [{tier.tag}]
                      </span>
                      <p className="mt-3 text-sm leading-relaxed text-paper/90">
                        {tier.definition}
                      </p>
                      <p className="mt-3 border-l-2 border-paper/20 pl-3 text-xs italic leading-relaxed text-paper/68">
                        {tier.example}
                      </p>
                    </div>
                    <p className="mt-4 border-t border-paper/10 pt-3 font-mono text-[11px] text-bronze-light">
                      Decision Rule: {tier.decisionUse}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
