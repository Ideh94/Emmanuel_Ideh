import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";

export default function NotFound() {
  return (
    <section className="editorial-grid-bg flex min-h-[72vh] items-center py-20">
      <div className="mx-auto max-w-3xl px-5 sm:px-8">
        <div className="surface-card p-8 sm:p-12">
          <p className="eyebrow text-bronze">404 // Route Not Found</p>
          <h1 className="mt-3 text-3xl text-navy sm:text-5xl">
            This page isn&apos;t in the ledger.
          </h1>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-ink-secondary">
            The URL you followed may have moved during the portfolio redesign or
            no longer exists. Use the verified paths below to explore selected
            work, capabilities, or get in touch.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <Link href="/" className="btn-primary-dark">
              <ArrowLeft className="h-4 w-4 text-bronze-light" aria-hidden="true" />
              <span>Return Home</span>
            </Link>
            <Link href="/case-studies" className="btn-secondary-dark">
              <span>Explore Case Studies</span>
              <ArrowUpRight className="h-4 w-4 text-bronze" aria-hidden="true" />
            </Link>
            <Link href="/contact" className="btn-secondary-dark">
              <span>Contact Emmanuel</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
