"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, BookOpen, ChevronDown, ChevronUp } from "lucide-react";
import { INSIGHTS_ARTICLES, BRAND_PROFILE } from "@/data/portfolioData";

interface InsightsShowcaseProps {
  defaultOpenFirst?: boolean;
  showHeaderLink?: boolean;
}

export default function InsightsShowcase({
  defaultOpenFirst = false,
  showHeaderLink = true,
}: InsightsShowcaseProps) {
  const [expandedId, setExpandedId] = useState<string | null>(
    defaultOpenFirst ? INSIGHTS_ARTICLES[0].id : null
  );
  const [selectedCategory, setSelectedCategory] = useState<string>("All");

  const categories = [
    "All",
    ...Array.from(new Set(INSIGHTS_ARTICLES.map((a) => a.category))),
  ];

  const filtered =
    selectedCategory === "All"
      ? INSIGHTS_ARTICLES
      : INSIGHTS_ARTICLES.filter((a) => a.category === selectedCategory);

  return (
    <div>
      {/* Category Filter + LinkedIn Editorial Link */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-navy/12 pb-5">
        <div
          role="group"
          aria-label="Filter insights by topic"
          className="flex flex-wrap gap-2"
        >
          {categories.map((cat) => {
            const active = cat === selectedCategory;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1.5 font-mono text-[11px] uppercase tracking-wider transition-colors ${
                  active
                    ? "border border-navy bg-navy text-paper"
                    : "border border-navy/18 bg-white text-ink-secondary hover:border-navy hover:text-navy"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center gap-4 text-xs">
          {showHeaderLink && (
            <Link
              href="/insights"
              className="font-semibold text-navy underline underline-offset-4 hover:text-bronze"
            >
              Open full editorial archive
            </Link>
          )}
          <a
            href={BRAND_PROFILE.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 font-mono uppercase tracking-wider text-bronze hover:text-navy"
          >
            <span>Follow commentary on LinkedIn</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>

      {/* Editorial Cards */}
      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        {filtered.map((article) => {
          const isOpen = expandedId === article.id;

          return (
            <article
              key={article.id}
              id={article.id}
              className="surface-card surface-card-interactive flex flex-col justify-between p-6 sm:p-7"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="font-mono text-[11px] font-medium uppercase tracking-wider text-bronze">
                    {article.category}
                  </span>
                  <div className="flex items-center gap-2 font-mono text-[11px] text-ink-muted">
                    <span>{article.date}</span>
                    <span>·</span>
                    <span>{article.readTime}</span>
                  </div>
                </div>

                <h3 className="mt-3.5 text-2xl leading-snug text-navy">
                  {article.title}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
                  {article.standfirst}
                </p>

                <div className="mt-4 border-l-2 border-bronze bg-paper px-4 py-2.5">
                  <p className="font-mono text-[10px] uppercase tracking-wider text-bronze">
                    Strategic Takeaway
                  </p>
                  <p className="mt-1 text-xs font-medium leading-relaxed text-navy">
                    {article.keyTakeaway}
                  </p>
                </div>

                {isOpen && (
                  <div className="mt-6 space-y-5 border-t border-navy/12 pt-5">
                    {article.sections.map((sec) => (
                      <div key={sec.heading}>
                        <h4 className="font-heading text-lg text-navy">
                          {sec.heading}
                        </h4>
                        <div className="mt-2 space-y-3 text-sm leading-relaxed text-ink-secondary">
                          {sec.paragraphs.map((p, idx) => (
                            <p key={idx}>{p}</p>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-navy/10 pt-4">
                <span className="evidence-pill text-ink-muted">
                  {article.evidenceTag}
                </span>

                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() =>
                    setExpandedId((prev) =>
                      prev === article.id ? null : article.id
                    )
                  }
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-navy transition-colors hover:text-bronze"
                >
                  <BookOpen className="h-3.5 w-3.5 text-bronze" aria-hidden="true" />
                  <span>{isOpen ? "Close field note" : "Read field note"}</span>
                  {isOpen ? (
                    <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
                  ) : (
                    <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
                  )}
                </button>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
