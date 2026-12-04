export type ProjectStatus =
  | "Ongoing Role"
  | "Completed Audit"
  | "Active Methodology"
  | "Production System";

export type EvidenceLabel =
  | "MEASURED"
  | "SUPPORTED"
  | "DIRECTIONAL"
  | "CLIENT-CONFIDENTIAL"
  | "DIAGNOSTIC SYSTEM";

export interface CapabilityItem {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  problem: string;
  approach: string;
  deliverables: string[];
  outcome: string;
  tools: string[];
}

export interface CaseStudyItem {
  id: string;
  number: string;
  pillar: string;
  title: string;
  organization: string;
  timeframe: string;
  status: ProjectStatus;
  evidenceTag: EvidenceLabel;
  evidenceBasis: string;
  summary: string;
  context: string;
  problem: string;
  research: string;
  strategy: string;
  execution: string[];
  progressAndLimits: string;
  tools: string[];
  visualType: "ai-citation" | "channel-verification" | "dtc-signal" | "positioning-gtm" | "bi-operations" | "positioning-matrix";
  externalLink?: { label: string; href: string };
}

export interface ExperienceItem {
  role: string;
  organization: string;
  locationOrMode: string;
  period: string;
  domain: string;
  summary: string;
  highlights: string[];
}

export interface InsightArticle {
  id: string;
  category: string;
  readTime: string;
  date: string;
  evidenceTag: string;
  title: string;
  standfirst: string;
  keyTakeaway: string;
  sections: {
    heading: string;
    paragraphs: string[];
  }[];
}

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  bestFor: string;
  problemSolved: string;
  scope: string[];
  inquiryPreset: string;
}

export const BRAND_PROFILE = {
  monogram: "EI",
  fullName: "Emmanuel Ideh",
  formalName: "Emmanuel A. Ideh",
  headlineRole: "Product & Growth Strategist",
  positioningLine:
    "Product & Growth Strategist | Customer Research | Marketing Strategy | Data Analytics",
  centralThesis:
    "I help businesses understand their customers, position their products effectively, and build growth strategies grounded in evidence rather than assumptions.",
  operatingRule: "Evidence over assumption. Strategy before tactics.",
  location: "Port Harcourt, Nigeria · Working Globally (Remote)",
  email: "emmanuel.ideh@10x.ai",
  calendly: "https://calendly.com/idehanechilexemmanuel/30min",
  linkedin: "https://www.linkedin.com/in/emmanuel-ideh",
  github: "https://github.com/Ideh94/Emmanuel_Ideh",
  cvPath: "/Emmanuel_Ideh_CV.pdf",
  siteUrl: "https://emmanuel-ideh.vercel.app",
};

export const BRAND_PRINCIPLES = [
  {
    code: "01 // AUTHORITY",
    title: "Authority through analytical rigor",
    description:
      "Good strategy leaves an audit trail. Whether sizing a market opportunity, diagnosing campaign drop-off, or rewriting product positioning, every recommendation traces back to customer behavior, market structure, and verified numbers.",
  },
  {
    code: "02 // AUTHENTICITY",
    title: "Authenticity about what the evidence proves",
    description:
      "Most marketing decks blur confirmed results, industry benchmarks, and educated guesses into the same confident tone. I label every claim by its actual evidentiary weight—and state sample limits openly.",
  },
  {
    code: "03 // AUDACITY",
    title: "Audacity to challenge the starting premise",
    description:
      "Teams frequently ask for new traffic channels when the real bottleneck is conversion friction, category framing, or unactivated trust signals. Checking the premise first prevents expensive execution in the wrong direction.",
  },
];

export const CREDIBILITY_SNAPSHOT = {
  metrics: [
    {
      value: "3+ Yrs",
      label: "Analytics, BI & Market Research",
      detail: "Turning multi-source operational, market, and campaign data into commercial decisions.",
    },
    {
      value: "5 Orgs",
      label: "Cross-Sector Operating Context",
      detail: "B2B software, AI search marketing, agribusiness & enterprise BI, IT systems, and public planning.",
    },
    {
      value: "B.Sc.",
      label: "Mathematics & Computer Science",
      detail: "University of Port Harcourt (2021) — quantitative foundation in logic, systems, and data.",
    },
    {
      value: "11 Certs",
      label: "AI Fluency, Business & IT",
      detail: "Including 9 Anthropic AI Fluency credentials (with CodePath, PayPal & GivingTuesday), GABI & Dolph IT.",
    },
  ],
  organizations: [
    {
      name: "Aixilcoils NextGenSoft",
      role: "Product Marketing",
      period: "2026 – Present",
    },
    {
      name: "FlyRank",
      role: "AI Marketing & Strategy (Dual Track)",
      period: "2026 – Present",
    },
    {
      name: "CVA Multi Services",
      role: "Business Intelligence Analyst",
      period: "2023 – Present",
    },
    {
      name: "Dolph Technology",
      role: "IT Support & Data Integrity (NYSC)",
      period: "2024 – 2025",
    },
    {
      name: "Fed. Ministry of Budget & National Planning",
      role: "National Planning Research Intern",
      period: "2018",
    },
  ],
  technicalStack: [
    {
      group: "Product & Growth Strategy",
      items: [
        "Product Positioning & Messaging",
        "Go-to-Market (GTM) Planning",
        "Campaign Brief Architecture",
        "Customer & Competitive Research",
        "DTC Funnel Diagnostics (CVR → ROAS)",
        "Channel Role Architecture",
      ],
    },
    {
      group: "Data Analytics & BI",
      items: [
        "Power BI Dashboard Design",
        "SQL & SQL Server",
        "Python (Analysis & Web Scraping)",
        "Advanced Microsoft Excel",
        "ETL & Multi-Source Data Cleaning",
        "KPI & Commercial Feasibility Modeling",
      ],
    },
    {
      group: "AI Systems & Modern Web",
      items: [
        "AI Search Visibility (AEO / GEO)",
        "9-Step Prompt-Chain Workflows",
        "Claude · ChatGPT · Perplexity Audits",
        "Evidence-Labeling Frameworks",
        "Next.js · TypeScript · Vercel",
        "Conversion & UX Content Architecture",
      ],
    },
  ],
  certifications: [
    {
      title: "AI Fluency for Builders",
      issuer: "Anthropic × CodePath.org",
      year: "Aug 2026",
      category: "AI Systems",
    },
    {
      title: "AI Fluency: Framework & Foundations",
      issuer: "Anthropic",
      year: "Jul 2026",
      category: "AI Strategy",
    },
    {
      title: "AI Fluency: AI Capabilities & Limitations",
      issuer: "Anthropic",
      year: "Jul 2026",
      category: "Verification",
    },
    {
      title: "AI Fluency for Small Businesses",
      issuer: "Anthropic × PayPal",
      year: "Jul 2026",
      category: "Commercial AI",
    },
    {
      title: "Claude 101 & Teaching the AI Fluency Framework",
      issuer: "Anthropic (plus Nonprofits, Educators & Students tracks)",
      year: "Jul 2026",
      category: "Workflow Design",
    },
    {
      title: "Information Technology (IT) Certificate",
      issuer: "Dolph Technology",
      year: "2024",
      category: "Systems & Data",
    },
    {
      title: "Business Certificate",
      issuer: "Global American Business Institute (GABI)",
      year: "2022",
      category: "Commercial Foundations",
    },
  ],
};

export const ABOUT_NARRATIVE = {
  eyebrow: "About Emmanuel",
  headline:
    "Trained in mathematics and computer science. Grounded in business intelligence. Focused on product positioning and measurable growth.",
  lead: "When a product is live and campaigns are running, underperformance rarely looks like a single clean failure. It looks like busy activity that is not pulling in one direction: ads promising one thing, directory listings describing another, landing pages speaking in product features, and dashboards tracking vanity totals that nobody uses to make Tuesday’s decision.",
  paragraphs: [
    "My path into product and growth strategy started with numbers and systems rather than slogans. Studying Mathematics and Computer Science at the University of Port Harcourt trained me to care about structure, boundary conditions, and whether an argument actually holds up when tested. Early research work at the Federal Ministry of Budget & National Planning and enterprise systems support at Dolph Technology reinforced a practical lesson: bad inputs quietly corrupt downstream decisions.",
    "Over more than three years as a Business Intelligence Analyst at CVA Multi Services Nigeria Limited, I moved closer to commercial decision-making—cleaning multi-source operational data, building Power BI dashboards for management, and running market research and feasibility analyses for agriculture and enterprise initiatives. Watching executives weigh capital and operational choices taught me that analytics only matters when it clarifies what a business should do next.",
    "Today, across product marketing work at Aixilcoils NextGenSoft and AI marketing strategy at FlyRank, I bring that BI-grade verification habit directly into positioning, go-to-market planning, campaign analysis, and AI-era search visibility. I use SQL, Python, Excel, Power BI, and structured multi-step AI research workflows not as party tricks, but to check the story behind a commercial decision before a team commits budget to it.",
  ],
  workingRules: [
    {
      number: "01",
      title: "Diagnose before prescribing",
      detail:
        "Inspect what customers, live campaigns, search intent, and operational numbers already show before proposing new channels or creative.",
    },
    {
      number: "02",
      title: "Separate fact from assumption",
      detail:
        "Classify every claim as Measured, Supported, Published Benchmark, Directional, or Estimate so stakeholders know exactly where risk sits.",
    },
    {
      number: "03",
      title: "Align product truth with market language",
      detail:
        "Translate technical capabilities into positioning, category framing, and campaign briefs that match how real buyers compare options.",
    },
  ],
};

export const CAPABILITIES: CapabilityItem[] = [
  {
    id: "product-positioning",
    number: "01",
    title: "Product Marketing & Positioning",
    subtitle: "Aligning what you built with how buyers evaluate the category.",
    problem:
      "Products often stall not because the capability is weak, but because messaging describes internal features while buyers search, compare, and buy around a specific commercial problem.",
    approach:
      "Evaluate candidate positioning angles against weighted buyer, competitive, and category criteria—checking how third-party directories, search roundups, and sales touchpoints frame the product.",
    deliverables: [
      "Weighted Positioning Matrix & Value Proposition Hierarchy",
      "Messaging Frameworks by Buyer Segment & Decision Stage",
      "Category Alignment & Directory Framing Audit",
      "Product-to-Campaign Messaging Briefs",
    ],
    outcome:
      "Clearer market differentiation, consistent language across product and acquisition, and stronger qualification from high-intent prospects.",
    tools: ["Competitive Matrix", "Weighted Scoring", "Buyer Intent Analysis", "Messaging Architecture"],
  },
  {
    id: "customer-research",
    number: "02",
    title: "Customer Research & Market Intelligence",
    subtitle: "Replacing internal guesswork with verified buyer and market signals.",
    problem:
      "Founders and marketing teams routinely inherit untested assumptions about why customers convert, which competitors matter, and where trust is won or lost.",
    approach:
      "Combine commercial search-intent analysis, review and directory mining, competitive teardowns, and structured market feasibility studies—verifying every source directly rather than relying on summaries.",
    deliverables: [
      "Commercial Buying-Query & Intent Classification Maps",
      "Competitive & Category Landscape Teardowns",
      "Review, Directory & Decision-Point Trust Audits",
      "Market Feasibility & Commercial Opportunity Briefs",
    ],
    outcome:
      "Product and marketing roadmaps anchored in documented customer reality rather than the loudest opinion in the room.",
    tools: ["Python Scraping", "Live Source Verification", "Market Feasibility", "Review Mining"],
  },
  {
    id: "gtm-growth-strategy",
    number: "03",
    title: "Growth Marketing & GTM Strategy",
    subtitle: "Sequencing channels by the exact commercial job they need to perform.",
    problem:
      "Go-to-market plans frequently treat all channels as interchangeable traffic faucets, burning budget on awareness when buyers actually lack decision-point proof.",
    approach:
      "Distinguish reach channels from credibility channels, connect audience segments to sharp value propositions, and build phased launch and content roadmaps tied to measurable milestones.",
    deliverables: [
      "End-to-End Go-to-Market (GTM) Launch Plans",
      "Channel Role Architecture (Reach vs. Credibility)",
      "Structured Campaign Briefs & Execution Sequencers",
      "30/60/90-Day Prioritized Growth & Content Roadmaps",
    ],
    outcome:
      "Focused go-to-market execution where product, content, and paid/organic channels reinforce a single commercial objective.",
    tools: ["GTM Blueprints", "Channel Role Modeling", "Campaign Briefs", "CTA Ladder Design"],
  },
  {
    id: "data-analytics-bi",
    number: "04",
    title: "Data Analytics & Business Intelligence",
    subtitle: "Turning fragmented operational and marketing data into decision-ready clarity.",
    problem:
      "Growing businesses accumulate spreadsheets, ad platform exports, and operational logs that report what happened last month without explaining why—or what to change.",
    approach:
      "Clean and join multi-source datasets using SQL, Python, and Excel; design executive Power BI dashboards around leading indicators and operational bottlenecks rather than decorative charts.",
    deliverables: [
      "Executive & Operational Power BI KPI Dashboards",
      "SQL & Python Data Cleaning / ETL Pipelines",
      "Campaign & Cohort Performance Analysis",
      "Stakeholder Decision Reports with Evidence Labels",
    ],
    outcome:
      "Faster, higher-confidence management decisions backed by clean data pipelines and transparent KPI definitions.",
    tools: ["Power BI", "SQL / SQL Server", "Python", "Advanced Excel", "ETL"],
  },
  {
    id: "conversion-revenue",
    number: "05",
    title: "Conversion Optimization & Revenue Growth",
    subtitle: "Finding and fixing journey friction before scaling acquisition spend.",
    problem:
      "When revenue slows, the default reflex is buying more traffic or blaming ROAS—amplifying customer acquisition cost while underlying conversion friction goes unexamined.",
    approach:
      "Apply a disciplined diagnostic sequence—inspecting Conversion Rate (CVR) first, Customer Acquisition Cost (CAC) second, end-to-end Customer Journey friction third, and ROAS fourth.",
    deliverables: [
      "DTC & Funnel Friction Diagnostic Audits",
      "Landing Page & CTA Architecture Reviews",
      "Offer-to-Page Message Match Evaluations",
      "Prioritized Conversion Hypothesis Backlog",
    ],
    outcome:
      "Improved unit economics and healthier return on spend by resolving leaky conversion steps prior to media scale.",
    tools: ["CVR → CAC → Journey → ROAS", "Funnel Diagnostics", "UX / CTA Architecture"],
  },
  {
    id: "growth-systems-ai",
    number: "06",
    title: "Business Process, AI Workflows & Growth Systems",
    subtitle: "Building repeatable analytical and AI-era visibility workflows.",
    problem:
      "Ad-hoc research and unverified AI outputs create inconsistent strategy documents—and brands ranking in classic search are increasingly invisible inside AI answer engines.",
    approach:
      "Engineer templated, multi-step AI prompt-chain workflows with human verification gates, AEO/GEO citation audits across ChatGPT, Perplexity, and Claude, and standardized evidence-labeling libraries.",
    deliverables: [
      "9-Step AI Search Visibility (AEO / GEO) Citation Audits",
      "Templated Multi-Step Research & Prompt Workflows",
      "Evidence-Classification & Governance Frameworks",
      "Digital Transformation & Operational Reporting Systems",
    ],
    outcome:
      "Repeatable strategic workflows that scale research speed without sacrificing factual accuracy, plus stronger brand discovery in AI-led buying journeys.",
    tools: ["AEO / GEO Audits", "Claude · ChatGPT · Perplexity", "Prompt Chains", "Next.js Systems"],
  },
];

export const CASE_STUDIES: CaseStudyItem[] = [
  {
    id: "ai-visibility-audit",
    number: "01",
    pillar: "AI Search Visibility (AEO / GEO) & Category Positioning",
    title: "Finding the AI Citation Gap Before Choosing the Fix",
    organization: "FlyRank Internship · Validated on Brand A vs. Brand B",
    timeframe: "2026",
    status: "Completed Audit",
    evidenceTag: "DIRECTIONAL",
    evidenceBasis:
      "9-step templated audit across 2 brands (Brand A target vs. Brand B incumbent control), 2 commercial queries per brand, full-page source verification.",
    summary:
      "Designed and validated a repeatable 9-step audit workflow to uncover why a software brand can hold classic search equity yet disappear when buyers ask AI engines commercial comparison questions.",
    context:
      "Software buyers increasingly shortlist vendors through AI answer engines (ChatGPT, Perplexity, Claude) and independent category roundups rather than clicking ten blue links. Yet most marketing teams only track classic keyword rank and have no systematic way to test AI citation presence.",
    problem:
      "Could a product hold legitimate search equity and still be absent from the comparison sources AI engines rely on—and how do you distinguish a genuine visibility gap from a tool artifact?",
    research:
      "Tested Brand A against Brand B (an established incumbent used as a methodological control). For Brand A, two commercial-intent buying queries failed to surface the brand across matching category roundups. Instead of trusting search snippets, I inspected the full source HTML/articles to rule out snippet truncation. Deeper inspection uncovered the root structural cause: Brand A’s existing directory profiles (such as Crunchbase and software directories) categorized it alongside generic AI writing tools rather than AI-search-visibility platforms.",
    strategy:
      "Sequence fixes by leverage and speed of control rather than jumping straight into high-volume blog publishing: fix third-party category taxonomy first, close specific roundup omissions second, and build structured comparison assets third.",
    execution: [
      "Engineered a modular 9-step prompt-chain workflow: Query Definition → Intent Classification → Answer Capture → Citation Extraction → Source Verification → Control Comparison → Gap Ranking → Content Mapping → 30-Day Sequencing.",
      "Validated the workflow against Brand B (incumbent control), confirming strong redundant citations and proving the audit does not invent false-positive gaps.",
      "Delivered a dated 30-day remediation plan: (1) re-align category tags on Capterra, G2, and SaaSWorthy; (2) targeted outreach to the two verified roundup omissions; (3) publish an owned comparison page with structured schema markup.",
      "Built an interactive Citation Snapshot prototype (/api/citation-snapshot) to run directional buying-query checks on demand.",
    ],
    progressAndLimits:
      "Status: COMPLETED AUDIT (DIRECTIONAL). Direct ChatGPT/Perplexity API access was unavailable in the test environment, so live web search was documented as an explicit proxy, and 2 queries per brand were run (versus the full 3–5 specification). Post-implementation lift was not measured and is not claimed.",
    tools: [
      "9-Step Prompt Chain",
      "AEO / GEO Analysis",
      "Claude · ChatGPT · Perplexity",
      "Full-Page Verification",
      "Next.js API Prototype",
    ],
    visualType: "ai-citation",
  },
  {
    id: "channel-verification-audit",
    number: "02",
    pillar: "Marketing Strategy & Verification-Led Research",
    title: "Reach vs. Credibility: Rewriting a Channel Audit Through Live Verification",
    organization: "FlyRank · Channel & Directory Strategy Audit",
    timeframe: "2026",
    status: "Completed Audit",
    evidenceTag: "SUPPORTED",
    evidenceBasis:
      "Live directory verification and channel-role evaluation; process verified against live web sources, no post-launch channel lift claimed.",
    summary:
      "What began as a search for 'untapped traffic channels' exposed a sharper strategic distinction—reach versus decision-point credibility—and caught a critical factual error before a flawed recommendation shipped.",
    context:
      "Early-stage and growth-stage SaaS teams routinely look for 'new channels' when pipeline feels constrained, treating directories, communities, and content networks as pure traffic plays.",
    problem:
      "An initial AI-assisted channel brainstorm asserted that the brand had no presence on G2 and recommended creating a listing from scratch to capture new traffic. Accepting that premise unverified would have misdiagnosed both the asset state and the channel's true job.",
    research:
      "Live manual verification against G2 revealed the claim was false: the company already owned a claimed G2 profile, but it sat dormant with zero customer reviews. At the same time, analyzing buyer behavior clarified that software directories rarely act as top-of-funnel traffic hoses—they function as high-intent credibility checks right before a demo or purchase.",
    strategy:
      "Reframe channel selection around the specific job required in the buyer journey (Reach vs. Decision-Point Credibility), and establish a non-negotiable verification gate for all AI-assisted market research.",
    execution: [
      "Shifted the strategic recommendation from 'launch a new directory presence' to 'activate the existing claimed G2 asset through a structured customer review generation workflow.'",
      "Separated candidate channels by functional role: awareness/reach channels versus high-intent social-proof and comparison checkpoints.",
      "Instituted a mandatory source-verification protocol and internal Evidence-Labeling standard (MEASURED / PUBLISHED BENCHMARK / ESTIMATE) across subsequent strategy deliverables.",
    ],
    progressAndLimits:
      "Status: SUPPORTED RESEARCH PROCESS. The verification audit corrected a factual blind spot and sharpened the channel thesis prior to submission. Downstream conversion lift from review activation has not yet been measured.",
    tools: [
      "Channel Role Modeling",
      "Live Source Verification",
      "G2 / Directory Ecosystem Audit",
      "Evidence-Labeling Protocol",
    ],
    visualType: "channel-verification",
  },
  {
    id: "mios-spend-signal",
    number: "03",
    pillar: "DTC Growth & Campaign Evidence Systems",
    title: "MIOS · The Spend Signal: Finding Funnel Friction Before Buying Traffic",
    organization: "Growth Diagnostic Framework · DTC & Revenue Teams",
    timeframe: "2026 – Ongoing",
    status: "Active Methodology",
    evidenceTag: "DIAGNOSTIC SYSTEM",
    evidenceBasis:
      "Sequential unit-economics and funnel audit architecture connecting store conversion, acquisition cost, journey drop-off, and media efficiency.",
    summary:
      "A structured diagnostic sequence designed for DTC and performance-led teams whose campaigns are spending, metrics are noisy, and scaling ad budget keeps eroding margin.",
    context:
      "In direct-to-consumer and growth-stage commerce, teams often obsess over ROAS inside ad manager first. When ROAS dips, creative gets swapped or budgets shift—even when the real leak sits on the product page, checkout flow, or post-click message mismatch.",
    problem:
      "Evaluating ad efficiency (ROAS) before checking conversion health (CVR) and customer journey continuity leads teams to buy expensive traffic into a high-friction store.",
    research:
      "Mapped how campaign signals and store behavior interact across four sequential gates: if conversion rate is suppressed, CAC inflates mechanically; if the customer journey breaks between ad promise and landing offer, no bidding strategy can rescue return on spend.",
    strategy:
      "Enforce a strict four-step diagnostic order—01 CVR → 02 CAC → 03 Customer Journey → 04 ROAS—connecting campaign telemetry directly to the product or positioning decision that must happen next.",
    execution: [
      "Gate 01 (CVR): Audit store, landing page, and checkout conversion baselines by traffic intent and device cohort.",
      "Gate 02 (CAC): Decompose customer acquisition cost against gross margin and first-order / repeat unit economics.",
      "Gate 03 (Customer Journey): Trace message match from ad hook → landing page framing → cart → retention touchpoints.",
      "Gate 04 (ROAS): Only after friction is isolated and resolved, re-allocate and scale paid spend against verified return thresholds.",
    ],
    progressAndLimits:
      "Status: ACTIVE DIAGNOSTIC SYSTEM. Used as the operating audit sequence for evaluating DTC and paid-growth funnels without fabricating blanket percentage guarantees.",
    tools: [
      "CVR → CAC → Journey → ROAS",
      "Unit Economics Analysis",
      "SQL / Excel Cohort Checks",
      "Funnel Friction Mapping",
    ],
    visualType: "dtc-signal",
  },
  {
    id: "aixicoils-positioning-gtm",
    number: "04",
    pillar: "Product Marketing, Positioning & Go-to-Market",
    title: "Evidence-Led Product Positioning, Campaign Briefs & GTM Execution",
    organization: "Aixilcoils NextGenSoft Limited (Aixicoils)",
    timeframe: "Jan 2026 – Present",
    status: "Ongoing Role",
    evidenceTag: "CLIENT-CONFIDENTIAL",
    evidenceBasis:
      "Verified ongoing Product Marketing role (Jan 2026 – Present). Proprietary internal metrics, unreleased roadmap details, and commercial figures remain confidential.",
    summary:
      "Translating technical software capabilities into customer-centered positioning, structured campaign briefs, go-to-market launch plans, and live campaign performance diagnostics.",
    context:
      "Technical product teams often build strong functional capabilities while market-facing communication remains fragmented across product development, marketing campaigns, and customer touchpoints.",
    problem:
      "Without a shared positioning backbone and structured campaign briefs, launch execution drifts into disconnected tactics—making it difficult to tell whether underperformance stems from audience targeting, messaging, or channel choice.",
    research:
      "Conduct ongoing market, competitive, and live campaign performance research to identify audience opportunities, competitive differentiation angles, and messaging gaps across active funnels.",
    strategy:
      "Anchor every go-to-market initiative in a unified chain: verified customer problem → differentiated positioning → structured campaign brief → channel execution → post-launch performance feedback.",
    execution: [
      "Develop product positioning and messaging frameworks translating technical capabilities into clear customer value propositions.",
      "Author end-to-end campaign briefs connecting target audience, value proposition, core messaging, channel selection, objectives, and execution specs.",
      "Support go-to-market (GTM) launch planning across audience definition, positioning alignment, and multi-channel rollout.",
      "Run performance marketing analytics on live campaigns to surface messaging gaps and optimization opportunities with cross-functional stakeholders.",
    ],
    progressAndLimits:
      "Status: ONGOING ENGAGEMENT. Scope and responsibilities are documented from verified role records; confidential client performance numbers and internal product artifacts are intentionally withheld.",
    tools: [
      "Positioning Frameworks",
      "GTM Launch Planning",
      "Campaign Brief Architecture",
      "Live Campaign Analytics",
      "Competitive Intelligence",
    ],
    visualType: "positioning-gtm",
  },
  {
    id: "cva-business-intelligence",
    number: "05",
    pillar: "Business Intelligence, Market Feasibility & Digital Systems",
    title: "Multi-Source KPI Dashboards, Market Feasibility & Enterprise Analytics",
    organization: "CVA Multi Services Nigeria Limited",
    timeframe: "Jun 2023 – Present",
    status: "Ongoing Role",
    evidenceTag: "MEASURED",
    evidenceBasis:
      "3+ years ongoing Business Intelligence & Commercial Analysis across agriculture and enterprise operations, plus deployed corporate web presence.",
    summary:
      "Building the analytical backbone for enterprise and agribusiness decision-making—from raw multi-source ETL and Power BI executive dashboards to commercial feasibility studies.",
    context:
      "Multi-unit operations across agriculture and enterprise services generate scattered financial, operational, and market datasets that leadership must synthesize before committing capital or changing field processes.",
    problem:
      "Raw operational spreadsheets and disconnected unit reports slow down executive visibility, obscuring efficiency trends and making investment feasibility harder to evaluate objectively.",
    research:
      "Collect, clean, validate, and join multi-source operational and market datasets; pair internal performance trends with external market research to evaluate commercial viability.",
    strategy:
      "Standardize KPI definitions, automate recurring management visibility in Power BI, and pair quantitative dashboards with plain-language stakeholder recommendations.",
    execution: [
      "Design and maintain Power BI dashboards monitoring operational KPIs, financial trends, and unit performance for management review.",
      "Execute market research and commercial feasibility analyses supporting project planning and capital allocation decisions.",
      "Identify operational bottlenecks and performance patterns to guide process efficiency and digital transformation initiatives across business units.",
      "Contributed to modernizing the organization's digital footprint, including web deployment architecture.",
    ],
    progressAndLimits:
      "Status: ONGOING PRODUCTION ROLE (3+ YEARS). Internal financial figures remain proprietary to CVA Multi Services Nigeria Limited.",
    tools: [
      "Power BI",
      "SQL & Database Management",
      "Advanced Excel",
      "ETL & Data Cleaning",
      "Market Feasibility Modeling",
    ],
    visualType: "bi-operations",
    externalLink: {
      label: "View CVA Web Presence",
      href: "https://cva-website-one.vercel.app",
    },
  },
  {
    id: "positioning-architecture-system",
    number: "06",
    pillar: "Brand Strategy, Positioning Matrix & Conversion UX",
    title: "Weighted Positioning Selection & Evidence-Labeled Brand System",
    organization: "Personal Brand & Strategic Portfolio Architecture (EI)",
    timeframe: "2026",
    status: "Production System",
    evidenceTag: "MEASURED",
    evidenceBasis:
      "10 candidate value propositions scored against 5 weighted commercial criteria; deployed production Next.js system on Vercel.",
    summary:
      "Treating personal brand positioning with the exact rigor of a client GTM engagement—scoring ten candidate positioning theses against weighted buyer criteria and building an accessible editorial system.",
    context:
      "Strategists spanning data analytics, product marketing, and growth often fall into one of two traps: listing twenty disconnected tools without a point of view, or adopting vague consulting buzzwords.",
    problem:
      "How do you unify BI analytical depth, product marketing, and growth strategy into a single, commercially clear positioning system for founders and hiring leaders?",
    research:
      "Audited target audience decision criteria (founders with live products, product marketing leaders, growth teams) and evaluated 10 distinct positioning statements across 5 weighted criteria: clarity, commercial urgency, credibility proof, differentiation, and role alignment.",
    strategy:
      "Center the brand on the causal link from customer & campaign evidence to positioning and growth decisions—supported by a progressive CTA ladder and transparent evidence tags.",
    execution: [
      "Scored 10 positioning candidates against 5 weighted criteria to establish the core thesis: 'Evidence over assumption. Strategy before tactics.'",
      "Architected a custom editorial design system combining consulting authority with interactive diagnostic tools.",
      "Engineered and deployed a fast, accessible Next.js + TypeScript application on Vercel with structured metadata and live inquiry workflows.",
    ],
    progressAndLimits:
      "Status: LIVE PRODUCTION SYSTEM. Publicly inspectable source code on GitHub.",
    tools: [
      "Weighted Positioning Matrix",
      "CTA Ladder Architecture",
      "Next.js 16 & TypeScript",
      "Tailwind CSS Design System",
      "Vercel",
    ],
    visualType: "positioning-matrix",
    externalLink: {
      label: "Inspect Source on GitHub",
      href: "https://github.com/Ideh94/Emmanuel_Ideh",
    },
  },
];

export const EXPERIENCE_TIMELINE: ExperienceItem[] = [
  {
    role: "Product Marketing",
    organization: "Aixilcoils NextGenSoft Limited",
    locationOrMode: "Hybrid / Nigeria",
    period: "Jan 2026 – Present",
    domain: "B2B & Product Software",
    summary:
      "Translating software product capabilities into evidence-backed positioning, structured campaign briefs, and go-to-market execution.",
    highlights: [
      "Develop product positioning and messaging frameworks grounded in customer, market, and live campaign evidence.",
      "Author comprehensive campaign briefs linking audience segments, value propositions, channel selection, and launch objectives.",
      "Support go-to-market (GTM) planning and run live campaign analytics to surface messaging gaps and growth opportunities.",
    ],
  },
  {
    role: "AI Marketing Intern — Dual Track (AI Fluency & AI Marketing)",
    organization: "FlyRank",
    locationOrMode: "Remote",
    period: "2026 – Present",
    domain: "SaaS & AI Search Visibility",
    summary:
      "Designing repeatable AI search visibility audits, verification-led channel research, and evidence-labeled marketing workflows.",
    highlights: [
      "Designed and documented a 9-step AI prompt-chain workflow auditing brand visibility across Claude, ChatGPT, and Perplexity, validated across two brands.",
      "Executed a verification-led channel audit that uncovered an existing claimed G2 profile with zero reviews, pivoting strategy from listing creation to review activation.",
      "Maintain an internal Prompt Library and Evidence-Labeling framework classifying claims as MEASURED, PUBLISHED BENCHMARK, or ESTIMATE.",
    ],
  },
  {
    role: "Business Intelligence Analyst",
    organization: "CVA Multi Services Nigeria Limited",
    locationOrMode: "Nigeria",
    period: "Jun 2023 – Present",
    domain: "Enterprise Operations & Agribusiness BI",
    summary:
      "Leading multi-source data analysis, KPI dashboard architecture, and market feasibility research across enterprise and agriculture initiatives.",
    highlights: [
      "Collect, clean, and analyze multi-source datasets to guide strategic and operational decisions.",
      "Design and maintain Power BI dashboards tracking KPIs and operational trends for management.",
      "Conduct market research and commercial feasibility studies supporting investment and project planning.",
    ],
  },
  {
    role: "IT Support Officer (NYSC)",
    organization: "Dolph Technology",
    locationOrMode: "Nigeria",
    period: "Apr 2024 – Mar 2025",
    domain: "Enterprise IT & Data Integrity",
    summary:
      "Maintained enterprise software, network reliability, database integrity, and organizational digital literacy.",
    highlights: [
      "Managed enterprise systems troubleshooting, database recordkeeping, and data integrity standards.",
      "Trained staff on digital tools and operational best practices to strengthen organizational workflows.",
    ],
  },
  {
    role: "Intern — National Planning",
    organization: "Federal Ministry of Budget & National Planning",
    locationOrMode: "Nigeria",
    period: "Mar 2018 – Nov 2018",
    domain: "Public Policy & Development Data",
    summary:
      "Supported data collection, policy documentation, and research briefs for national development planning.",
    highlights: [
      "Assisted with structured data collection and verification for national development planning projects.",
      "Contributed to departmental research briefs, reporting workflows, and policy documentation.",
    ],
  },
];

export const INSIGHTS_ARTICLES: InsightArticle[] = [
  {
    id: "dtc-friction-sequence",
    category: "Growth & Revenue Diagnostics",
    readTime: "4 min read",
    date: "Oct 2026",
    evidenceTag: "DIAGNOSTIC FRAMEWORK",
    title: "Why Buying More Traffic Rarely Fixes a Slowing Funnel: The CVR → CAC → Journey → ROAS Sequence",
    standfirst:
      "When revenue softens, ad manager is the easiest place to panic. Checking four metrics in strict causal order prevents teams from subsidizing a leaky store with pricier clicks.",
    keyTakeaway:
      "ROAS is an output of conversion efficiency, acquisition cost, and journey continuity—never diagnose it in isolation.",
    sections: [
      {
        heading: "The Expensive Reflex",
        paragraphs: [
          "In almost every underperforming DTC or paid-acquisition account, the first meeting starts at the end of the equation: Return on Ad Spend (ROAS) is down, so the team wants new ad creative, broader targeting, or an untapped channel.",
          "Sometimes media fatigue really is the culprit. More often, scaling or shuffling spend simply pushes paid visitors faster into an unexamined bottleneck. That is why MIOS · The Spend Signal enforces a strict diagnostic order before touching media budgets.",
        ],
      },
      {
        heading: "The Four-Gate Audit Order",
        paragraphs: [
          "01 / Start with Conversion Rate (CVR): Before judging traffic cost, check whether qualified visitors actually convert once they land. Break CVR down by landing page, device, and intent cohort. A broken mobile checkout or vague product hero taxes every single click you buy.",
          "02 / Check Customer Acquisition Cost (CAC) against margin: Rising CPMs matter, but CAC is partly a math reflection of CVR. Compare CAC against contribution margin and repeat purchase behavior so you know whether acquisition is structurally healthy.",
          "03 / Walk the Customer Journey end to end: Put the ad creative, landing headline, product proof, pricing framing, and checkout side by side. Friction usually hides in the seam where an ad promises a specific outcome and the landing page reverts to generic catalog copy.",
          "04 / Evaluate ROAS last: Once conversion leaks and message mismatches are isolated, ROAS becomes a clean signal you can actually act on with confidence.",
        ],
      },
    ],
  },
  {
    id: "ai-citation-category-framing",
    category: "Product Positioning & AI Search (AEO/GEO)",
    readTime: "5 min read",
    date: "Sep 2026",
    evidenceTag: "AUDIT LESSON",
    title: "Ranking on Google While Invisible in AI Search: How Directory Category Tags Quietly Shape Citations",
    standfirst:
      "A product can earn solid organic search equity and still be absent when buyers ask ChatGPT or Perplexity who leads its category. Often, the culprit isn't backlinks—it's taxonomy.",
    keyTakeaway:
      "AI answer engines lean heavily on third-party comparison roundups and software directories. If those sources categorize you in the wrong bucket, your existing SEO authority won't transfer.",
    sections: [
      {
        heading: "Keyword Rank vs. Citation Selection",
        paragraphs: [
          "Classic SEO rewards owned pages optimized around keywords. AI-led discovery works differently: when a buyer asks for the 'best tools for X,' answer engines synthesize independent roundups, review directories (G2, Capterra, SaaSWorthy), and structured comparison pages.",
          "While running a 9-step AI visibility audit comparing an emerging software platform against an established control brand, I verified full source articles rather than stopping at search snippets. Confirming full-page text mattered because search snippets frequently truncate vendor lists.",
        ],
      },
      {
        heading: "Fix the Category Frame Before Publishing Ten Blogs",
        paragraphs: [
          "The most revealing finding wasn't missing blog posts—it was category drift. Existing third-party profiles described the product as a generic AI content tool rather than an AI-search-visibility platform. Even strong domain authority in the wrong category leaves a brand invisible on its highest-intent buying query.",
          "Before commissioning a three-month content calendar, audit every third-party directory tag, comparison table, and category description you already control. Aligning your category taxonomy is the fastest, highest-leverage positioning fix available.",
        ],
      },
    ],
  },
  {
    id: "reach-vs-credibility-channels",
    category: "Marketing Strategy & Research",
    readTime: "4 min read",
    date: "Aug 2026",
    evidenceTag: "FIELD NOTE",
    title: "Reach Channels vs. Credibility Channels: What a Zero-Review Profile Taught Me About Verification",
    standfirst:
      "Not every marketing channel exists to bring strangers to your website. Some exist solely to stop high-intent buyers from walking away at the finish line.",
    keyTakeaway:
      "Verify live assets before strategizing—and never judge a credibility channel by top-of-funnel traffic volume.",
    sections: [
      {
        heading: "When Confident Research Is Quietly Wrong",
        paragraphs: [
          "During a channel expansion audit, an early AI-assisted research pass stated that the company had no presence on G2 and recommended building a profile from scratch to capture software buyers. On tone alone, the recommendation sounded plausible.",
          "Checking the live web told a completely different story: the company already had a claimed G2 profile, sitting live with zero customer reviews. Had I trusted the summary without checking the source, the recommendation would have failed in the first five minutes of stakeholder review.",
        ],
      },
      {
        heading: "Assign Every Channel One Clear Job",
        paragraphs: [
          "Catching that error also exposed a deeper strategic confusion. We started the brief hunting for 'traffic channels,' yet our highest-priority action was activating reviews on a directory profile.",
          "Directories and review platforms rarely drive massive cold traffic—they provide decision-point credibility when a prospect is already comparing two finalists. Separating Reach Channels (where prospects discover you) from Credibility Channels (where prospects verify you) keeps teams from measuring the right channel with the wrong metric.",
        ],
      },
    ],
  },
  {
    id: "evidence-labeling-protocol",
    category: "Marketing Analytics & Decision Systems",
    readTime: "3 min read",
    date: "Aug 2026",
    evidenceTag: "OPERATING STANDARD",
    title: "Why Strategy Decks Need Evidence Labels: Separating 'Measured' from 'Directional'",
    standfirst:
      "In most marketing meetings, a SQL cohort pull, a three-year-old blog benchmark, and a rough hunch get presented in identical bullet points. Labeling claims changes the quality of decisions.",
    keyTakeaway:
      "Uncertainty isn't a weakness in strategy—hiding uncertainty inside confident prose is.",
    sections: [
      {
        heading: "The Hidden Cost of Unlabeled Claims",
        paragraphs: [
          "Coming from Business Intelligence into product and growth marketing, the biggest cultural shock was watching estimates turn into 'facts' across two slide revisions. Once an unverified benchmark enters a launch brief, teams allocate budget as if the number were audited.",
          "To prevent that drift in my own work, I maintain an explicit Evidence-Labeling standard across research briefs, prompt workflows, and case files.",
        ],
      },
      {
        heading: "A Simple Four-Tier Standard",
        paragraphs: [
          "• MEASURED: Directly observed in first-party analytics, SQL/Power BI queries, or verified live experiments.",
          "• SUPPORTED / BENCHMARK: Grounded in checked primary sources or cited external research with known methodology.",
          "• DIRECTIONAL: Consistent pattern observed in a small sample or documented proxy check—useful for prioritizing next tests, not for guaranteeing ROI.",
          "• ESTIMATE / HYPOTHESIS: Logical commercial model awaiting live validation. When founders can see which numbers are solid and which are assumptions to test, alignment happens twice as fast.",
        ],
      },
    ],
  },
];

export const COLLABORATION_SERVICES: ServiceItem[] = [
  {
    id: "positioning-messaging",
    number: "01",
    title: "Product Positioning & Messaging Architecture",
    bestFor: "Founders & B2B/SaaS teams whose product works better than their website explains.",
    problemSolved:
      "Resolves muddled value propositions, feature-heavy copy, and category confusion across landing pages, sales decks, and software directories.",
    scope: [
      "Weighted positioning evaluation & core narrative",
      "Buyer-segment messaging hierarchy",
      "Third-party directory & category framing alignment",
    ],
    inquiryPreset: "Product Positioning & Messaging",
  },
  {
    id: "customer-market-research",
    number: "02",
    title: "Customer Research & Competitive Validation",
    bestFor: "Teams entering a new segment, preparing a launch, or pressure-testing roadmap assumptions.",
    problemSolved:
      "Replaces internal assumptions with verified evidence on buyer intent, competitor positioning, review sentiment, and commercial feasibility.",
    scope: [
      "Commercial query & buyer-intent mapping",
      "Competitive & category teardown briefs",
      "Market feasibility & opportunity sizing",
    ],
    inquiryPreset: "Customer Research & Validation",
  },
  {
    id: "gtm-growth-planning",
    number: "03",
    title: "Go-to-Market (GTM) & Channel Strategy",
    bestFor: "Products launching new capabilities or re-aligning scattered marketing channels.",
    problemSolved:
      "Connects target audience, positioning, reach vs. credibility channels, and structured campaign briefs into one coherent 30/60/90-day plan.",
    scope: [
      "GTM launch blueprint & channel role selection",
      "Execution-ready campaign briefs",
      "AI Search Visibility (AEO/GEO) 9-step citation audit",
    ],
    inquiryPreset: "Go-to-Market & Growth Strategy",
  },
  {
    id: "analytics-funnel-optimization",
    number: "04",
    title: "Marketing Analytics, BI & Funnel Diagnostics",
    bestFor: "DTC brands and growth teams spending on acquisition without clear visibility into drop-off.",
    problemSolved:
      "Identifies where conversion friction, CAC inflation, or reporting blind spots are eroding return—backed by clean Power BI / SQL reporting.",
    scope: [
      "CVR → CAC → Journey → ROAS diagnostic audit",
      "Executive Power BI KPI dashboards & data cleaning",
      "Conversion & CTA ladder optimization roadmap",
    ],
    inquiryPreset: "Marketing Analytics & Funnel Audit",
  },
];
