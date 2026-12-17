"use client";

import { useState, FormEvent } from "react";
import { Search, CheckCircle2, AlertTriangle } from "lucide-react";

interface SnapshotResult {
  mode?: "live_proxy" | "documented_case";
  query: string;
  cited: boolean;
  note?: string;
  matches: { title: string; link: string }[];
  topResults: { title: string; link: string }[];
}

export default function CitationSnapshot() {
  const [brand, setBrand] = useState("");
  const [category, setCategory] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<SnapshotResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function runDemo(demoCase: "brand-a" | "brand-b") {
    setLoading(true);
    setError(null);
    setResult(null);
    try {
      const res = await fetch("/api/citation-snapshot", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ demoCase }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error ?? "Unable to load documented snapshot.");
      } else {
        setResult(data);
      }
    } catch {
      setError("Network error while loading snapshot.");
    } finally {
      setLoading(false);
    }
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setLoading(true);
    setResult(null);
    setError(null);

    try {
      const res = await fetch("/api/citation-snapshot", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ brand, category }),
      });
      const data = await res.json();

      if (!res.ok) {
        setError(data.error ?? "Something went wrong.");
      } else {
        setResult(data);
      }
    } catch {
      setError("Something went wrong. Try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="border border-navy/18 bg-white p-6 sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="eyebrow text-bronze">
            Interactive Prototype // Citation Snapshot
          </p>
          <h3 className="mt-2 text-2xl text-navy">
            Inspect how a buying-intent citation check works
          </h3>
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => runDemo("brand-a")}
            className="border border-bronze/45 bg-paper px-3 py-1.5 font-mono text-[11px] font-medium text-navy transition hover:border-navy"
          >
            Load Brand A (Gap)
          </button>
          <button
            type="button"
            onClick={() => runDemo("brand-b")}
            className="border border-navy/25 bg-paper px-3 py-1.5 font-mono text-[11px] font-medium text-navy transition hover:border-navy"
          >
            Load Brand B (Control)
          </button>
        </div>
      </div>

      <p className="mt-3 max-w-2xl text-sm leading-relaxed text-ink-secondary">
        Load the documented Brand A or Brand B audit outputs above, or enter a
        brand and commercial category below to run a directional buying-query
        check when a live search API key is configured.
      </p>

      <form
        onSubmit={handleSubmit}
        className="mt-6 grid gap-4 sm:grid-cols-[1fr_1fr_auto] sm:items-end"
      >
        <div>
          <label
            htmlFor="snapshot-brand"
            className="block text-xs font-semibold uppercase tracking-wider text-navy"
          >
            Brand name
          </label>
          <input
            id="snapshot-brand"
            type="text"
            value={brand}
            onChange={(e) => setBrand(e.target.value)}
            placeholder="e.g. Brand A"
            className="mt-1.5 w-full border border-navy/22 bg-paper px-3.5 py-2.5 text-sm text-ink focus:border-bronze focus:outline-none"
            maxLength={60}
          />
        </div>
        <div>
          <label
            htmlFor="snapshot-category"
            className="block text-xs font-semibold uppercase tracking-wider text-navy"
          >
            Commercial category
          </label>
          <input
            id="snapshot-category"
            type="text"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            placeholder="e.g. AI search visibility software"
            className="mt-1.5 w-full border border-navy/22 bg-paper px-3.5 py-2.5 text-sm text-ink focus:border-bronze focus:outline-none"
            maxLength={80}
          />
        </div>
        <button
          type="submit"
          disabled={loading}
          className="btn-primary-dark h-[42px] px-5 disabled:opacity-50"
        >
          <Search className="h-4 w-4 text-bronze-light" aria-hidden="true" />
          <span>{loading ? "Checking…" : "Run Check"}</span>
        </button>
      </form>

      {error && (
        <div
          role="alert"
          className="mt-4 border-l-2 border-bronze bg-stone/80 px-4 py-3 text-xs leading-relaxed text-ink-secondary"
        >
          {error}
        </div>
      )}

      {result && (
        <div className="mt-6 border-l-2 border-bronze bg-paper p-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="font-mono text-xs text-ink-muted">
              Query evaluated:{" "}
              <span className="font-medium text-navy">
                &ldquo;{result.query}&rdquo;
              </span>
            </p>
            <span className="evidence-pill text-bronze">
              {result.mode === "documented_case"
                ? "DOCUMENTED CASE FILE"
                : "DIRECTIONAL PROXY"}
            </span>
          </div>

          <div className="mt-3 flex items-center gap-2">
            {result.cited ? (
              <CheckCircle2
                className="h-5 w-5 shrink-0 text-emerald-signal"
                aria-hidden="true"
              />
            ) : (
              <AlertTriangle
                className="h-5 w-5 shrink-0 text-bronze"
                aria-hidden="true"
              />
            )}
            <p className="font-heading text-lg text-navy">
              {result.cited
                ? "Cited — Brand surfaced in evaluated buying results"
                : "Citation Gap — Brand absent from evaluated shortlist sources"}
            </p>
          </div>

          {result.note && (
            <p className="mt-2 text-xs leading-relaxed text-ink-secondary">
              {result.note}
            </p>
          )}

          {result.cited && result.matches.length > 0 && (
            <ul className="mt-3 space-y-1.5 text-xs text-navy">
              {result.matches.map((m) => (
                <li key={`${m.title}-${m.link}`} className="flex items-start gap-2">
                  <span className="mt-1 h-1.5 w-1.5 shrink-0 bg-emerald-signal" />
                  <span>{m.title}</span>
                </li>
              ))}
            </ul>
          )}

          {!result.cited && result.topResults.length > 0 && (
            <div className="mt-3">
              <p className="font-mono text-[11px] uppercase tracking-wider text-ink-muted">
                Sources &amp; findings recorded instead:
              </p>
              <ul className="mt-2 space-y-1.5 text-xs text-ink-secondary">
                {result.topResults.map((r) => (
                  <li key={`${r.title}-${r.link}`} className="flex items-start gap-2">
                    <span className="mt-1 h-1.5 w-1.5 shrink-0 bg-bronze" />
                    <span>{r.title}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <p className="mt-4 border-t border-navy/10 pt-3 text-[11px] text-ink-muted">
            Methodological note: Live search acts as a documented proxy for
            citation-source discovery rather than a direct ChatGPT/Perplexity API
            capture. Treated strictly as a directional diagnostic.
          </p>
        </div>
      )}
    </div>
  );
}
