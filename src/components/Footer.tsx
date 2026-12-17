import Link from "next/link";
import { ArrowUpRight, Mail, FileText, Calendar } from "lucide-react";
import { BRAND_PROFILE } from "@/data/portfolioData";

const PRIMARY_ROUTES = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Emmanuel" },
  { href: "/expertise", label: "Expertise & Capabilities" },
  { href: "/case-studies", label: "Case Studies & Work" },
  { href: "/insights", label: "Insights & Field Notes" },
  { href: "/contact", label: "Contact & Collaboration" },
];

const FOCUS_AREAS = [
  { href: "/expertise#product-positioning", label: "Product Positioning & Messaging" },
  { href: "/expertise#customer-research", label: "Customer & Market Research" },
  { href: "/expertise#gtm-growth-strategy", label: "Go-to-Market (GTM) Strategy" },
  { href: "/expertise#data-analytics-bi", label: "Marketing Analytics & Power BI" },
  { href: "/expertise#conversion-revenue", label: "DTC Funnel & Revenue Diagnostics" },
  { href: "/case-studies#ai-visibility-audit", label: "AI Search Visibility (AEO / GEO)" },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-navy/15 bg-navy-deep text-paper">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:px-10">
        <div className="grid gap-12 lg:grid-cols-[1.35fr_0.8fr_0.95fr_0.9fr]">
          {/* Brand Column */}
          <div>
            <Link href="/" className="inline-flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center border border-bronze-light/45 bg-navy font-heading text-base font-medium tracking-wider text-paper">
                {BRAND_PROFILE.monogram}
              </span>
              <div>
                <span className="block font-heading text-xl text-paper">
                  {BRAND_PROFILE.fullName}
                </span>
                <span className="block font-mono text-[10px] uppercase tracking-[0.14em] text-bronze-light">
                  Product &amp; Growth Strategist
                </span>
              </div>
            </Link>

            <p className="mt-5 max-w-md text-sm leading-relaxed text-paper/75">
              {BRAND_PROFILE.centralThesis}
            </p>

            <p className="mt-4 font-mono text-xs uppercase tracking-[0.12em] text-bronze-light">
              {BRAND_PROFILE.operatingRule}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3 text-xs text-paper/70">
              <span className="inline-flex items-center gap-2 border border-paper/15 bg-paper/5 px-3 py-1.5">
                <span
                  className="signal-dot h-2 w-2 rounded-full bg-emerald-400"
                  aria-hidden="true"
                />
                Open to consulting, advisory &amp; product/growth roles
              </span>
            </div>
          </div>

          {/* Navigation Column */}
          <div>
            <p className="eyebrow text-bronze-light">Navigation</p>
            <ul className="mt-4 space-y-2.5 text-sm">
              {PRIMARY_ROUTES.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-paper/75 transition-colors hover:text-paper"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Strategic Capabilities Column */}
          <div>
            <p className="eyebrow text-bronze-light">Capabilities</p>
            <ul className="mt-4 space-y-2.5 text-sm">
              {FOCUS_AREAS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-paper/75 transition-colors hover:text-paper"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Direct Connect & Credentials */}
          <div>
            <p className="eyebrow text-bronze-light">Direct &amp; Verified</p>
            <ul className="mt-4 space-y-3 text-sm">
              <li>
                <a
                  href={`mailto:${BRAND_PROFILE.email}`}
                  className="inline-flex items-center gap-2 text-paper/85 transition-colors hover:text-bronze-light"
                >
                  <Mail className="h-4 w-4 text-bronze-light" aria-hidden="true" />
                  <span>{BRAND_PROFILE.email}</span>
                </a>
              </li>
              <li>
                <a
                  href={BRAND_PROFILE.calendly}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-paper/85 transition-colors hover:text-bronze-light"
                >
                  <Calendar className="h-4 w-4 text-bronze-light" aria-hidden="true" />
                  <span>Book a 30-min Strategy Call</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href={BRAND_PROFILE.cvPath}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-paper/85 transition-colors hover:text-bronze-light"
                >
                  <FileText className="h-4 w-4 text-bronze-light" aria-hidden="true" />
                  <span>Download Verified CV (PDF)</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </li>
            </ul>

            <div className="mt-6 flex flex-wrap gap-3 border-t border-paper/12 pt-5 text-xs font-medium">
              <a
                href={BRAND_PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 border border-paper/20 px-3 py-1.5 text-paper/85 transition-colors hover:border-bronze-light hover:text-paper"
              >
                LinkedIn <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
              </a>
              <a
                href={BRAND_PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 border border-paper/20 px-3 py-1.5 text-paper/85 transition-colors hover:border-bronze-light hover:text-paper"
              >
                GitHub <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Legal & Location Bar */}
        <div className="mt-14 flex flex-col gap-3 border-t border-paper/12 pt-6 text-xs text-paper/55 sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; {currentYear} {BRAND_PROFILE.formalName}. All claims labeled by
            evidentiary basis.
          </p>
          <p className="font-mono text-[11px] text-paper/50">
            {BRAND_PROFILE.location}
          </p>
        </div>
      </div>
    </footer>
  );
}
