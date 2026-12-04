"use client";

import { useState, FormEvent } from "react";
import {
  ArrowUpRight,
  Calendar,
  CheckCircle2,
  Copy,
  Mail,
  Send,
  FileText,
} from "lucide-react";
import { BRAND_PROFILE } from "@/data/portfolioData";

const INQUIRY_OPTIONS = [
  "Product Positioning & Messaging",
  "Customer Research & Validation",
  "Go-to-Market & Growth Strategy",
  "Marketing Analytics & Funnel Audit",
  "Product or Growth Strategy Role",
  "Strategic Collaboration / Networking",
];

interface ContactSectionProps {
  initialTopic?: string;
}

export default function ContactSection({ initialTopic }: ContactSectionProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [organization, setOrganization] = useState("");
  const [inquiryType, setInquiryType] = useState(
    initialTopic && INQUIRY_OPTIONS.includes(initialTopic)
      ? initialTopic
      : INQUIRY_OPTIONS[0]
  );
  const [message, setMessage] = useState("");
  const [websiteTrap, setWebsiteTrap] = useState("");

  const [status, setStatus] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const [submissionData, setSubmissionData] = useState<{
    delivery: "sent" | "structured_brief";
    referenceId: string;
    mailtoUrl: string;
    formattedBrief: string;
  } | null>(null);
  const [copied, setCopied] = useState(false);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("submitting");
    setErrorMessage("");
    setCopied(false);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          organization,
          inquiryType,
          message,
          website_trap: websiteTrap,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        setStatus("error");
        setErrorMessage(
          data.error ?? "Please check your details and try again."
        );
        return;
      }

      setSubmissionData({
        delivery: data.delivery ?? "structured_brief",
        referenceId: data.referenceId ?? "EI-BRIEF",
        mailtoUrl:
          data.mailtoUrl ?? `mailto:${BRAND_PROFILE.email}`,
        formattedBrief: data.formattedBrief ?? message,
      });
      setStatus("success");
    } catch {
      setStatus("error");
      setErrorMessage(
        "Unable to submit right now. You can also email emmanuel.ideh@10x.ai directly."
      );
    }
  }

  async function handleCopyBrief() {
    if (!submissionData?.formattedBrief) return;
    try {
      await navigator.clipboard.writeText(submissionData.formattedBrief);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  }

  function resetForm() {
    setStatus("idle");
    setSubmissionData(null);
    setName("");
    setEmail("");
    setOrganization("");
    setMessage("");
  }

  return (
    <div className="grid gap-10 lg:grid-cols-[0.92fr_1.08fr] lg:gap-14">
      {/* Left: Direct Channels & Context */}
      <div className="flex flex-col justify-between">
        <div>
          <p className="eyebrow text-bronze">
            Start a Conversation
          </p>
          <h2 className="mt-3 text-3xl text-navy sm:text-4xl lg:text-[2.65rem]">
            What is live, and what is not pulling in one direction?
          </h2>
          <p className="mt-5 text-base leading-relaxed text-ink-secondary">
            Whether you are a founder sharpening product positioning, a growth
            team diagnosing funnel drop-off before scaling spend, or a hiring
            leader looking for an analytical Product &amp; Growth Strategist—share
            the context you are working through. I start with the evidence you
            already have.
          </p>

          {/* Engagement Fit Checklist */}
          <div className="mt-8 space-y-3 border-t border-navy/12 pt-6 text-sm text-ink-secondary">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-navy">
              Common reasons people reach out:
            </p>
            <ul className="space-y-2">
              {[
                "Consulting & sprints on positioning, GTM briefs, or AI search visibility",
                "Funnel & marketing analytics diagnostics (Power BI, SQL, unit economics)",
                "Product Marketing, Growth Strategy, or Marketing Analytics roles",
                "Strategic collaborations with founders, operators, and agencies",
              ].map((reason) => (
                <li key={reason} className="flex items-start gap-2.5">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-bronze" />
                  <span>{reason}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Direct Action Cards */}
        <div className="mt-8 grid gap-3 sm:grid-cols-2">
          <a
            href={BRAND_PROFILE.calendly}
            target="_blank"
            rel="noopener noreferrer"
            className="surface-card surface-card-interactive flex flex-col justify-between p-4"
          >
            <div className="flex items-center justify-between text-bronze">
              <Calendar className="h-4 w-4" aria-hidden="true" />
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </div>
            <div className="mt-3">
              <p className="font-heading text-base text-navy">
                Book a 30-Min Call
              </p>
              <p className="mt-0.5 text-xs text-ink-muted">
                Direct Calendly scheduling
              </p>
            </div>
          </a>

          <a
            href={`mailto:${BRAND_PROFILE.email}`}
            className="surface-card surface-card-interactive flex flex-col justify-between p-4"
          >
            <div className="flex items-center justify-between text-bronze">
              <Mail className="h-4 w-4" aria-hidden="true" />
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </div>
            <div className="mt-3">
              <p className="font-heading text-base text-navy">Direct Email</p>
              <p className="mt-0.5 truncate font-mono text-xs text-ink-muted">
                {BRAND_PROFILE.email}
              </p>
            </div>
          </a>

          <a
            href={BRAND_PROFILE.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="surface-card surface-card-interactive flex items-center justify-between p-4"
          >
            <div>
              <p className="font-heading text-sm text-navy">LinkedIn Profile</p>
              <p className="text-xs text-ink-muted">in/emmanuel-ideh</p>
            </div>
            <ArrowUpRight className="h-4 w-4 text-bronze" aria-hidden="true" />
          </a>

          <a
            href={BRAND_PROFILE.cvPath}
            target="_blank"
            rel="noopener noreferrer"
            className="surface-card surface-card-interactive flex items-center justify-between p-4"
          >
            <div className="flex items-center gap-2.5">
              <FileText className="h-4 w-4 text-bronze" aria-hidden="true" />
              <div>
                <p className="font-heading text-sm text-navy">Download CV</p>
                <p className="text-xs text-ink-muted">Verified PDF Resume</p>
              </div>
            </div>
            <ArrowUpRight className="h-4 w-4 text-bronze" aria-hidden="true" />
          </a>
        </div>
      </div>

      {/* Right: Interactive Decision Brief Form */}
      <div className="surface-card p-6 sm:p-8 lg:p-10">
        {status === "success" && submissionData ? (
          <div role="status" className="py-4">
            <div className="inline-flex items-center gap-2 border border-emerald-signal/35 bg-emerald-signal/10 px-3 py-1 font-mono text-xs text-emerald-signal">
              <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
              <span>
                {submissionData.delivery === "sent"
                  ? `Message Dispatched · ${submissionData.referenceId}`
                  : `Decision Brief Prepared · ${submissionData.referenceId}`}
              </span>
            </div>

            <h3 className="mt-4 text-2xl text-navy">
              {submissionData.delivery === "sent"
                ? "Thank you—your inquiry is on its way."
                : "Your decision brief is structured and ready."}
            </h3>

            <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
              {submissionData.delivery === "sent"
                ? "I review every message personally and respond with clear next steps."
                : "Click below to dispatch this formatted brief directly via your mail client to emmanuel.ideh@10x.ai, or book a 30-minute slot right away."}
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              {submissionData.delivery !== "sent" && (
                <a
                  href={submissionData.mailtoUrl}
                  className="btn-primary-dark"
                >
                  <Mail className="h-4 w-4 text-bronze-light" aria-hidden="true" />
                  <span>Open Pre-Filled Email</span>
                </a>
              )}

              <a
                href={BRAND_PROFILE.calendly}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary-dark"
              >
                <Calendar className="h-4 w-4 text-bronze" aria-hidden="true" />
                <span>Book 30-Min Call</span>
              </a>

              <button
                type="button"
                onClick={handleCopyBrief}
                className="btn-secondary-dark"
              >
                <Copy className="h-4 w-4 text-bronze" aria-hidden="true" />
                <span>{copied ? "Copied Brief!" : "Copy Brief"}</span>
              </button>
            </div>

            <div className="mt-6 border-t border-navy/10 pt-4">
              <button
                type="button"
                onClick={resetForm}
                className="font-mono text-xs uppercase tracking-wider text-bronze underline underline-offset-4 hover:text-navy"
              >
                Submit another inquiry
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="space-y-5">
            <div className="border-b border-navy/10 pb-4">
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-bronze">
                Decision &amp; Collaboration Brief
              </p>
              <h3 className="mt-1 text-2xl text-navy">
                Send a message directly
              </h3>
            </div>

            {/* Honeypot */}
            <div className="sr-only" aria-hidden="true">
              <label htmlFor="website_trap">Website</label>
              <input
                id="website_trap"
                name="website_trap"
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={websiteTrap}
                onChange={(e) => setWebsiteTrap(e.target.value)}
              />
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="contact-name"
                  className="block text-xs font-semibold uppercase tracking-wider text-navy"
                >
                  Your Name <span className="text-bronze">*</span>
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  required
                  autoComplete="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Adaeze Okafor"
                  className="mt-1.5 w-full border border-navy/22 bg-paper px-3.5 py-2.5 text-sm text-ink transition-colors focus:border-bronze focus:bg-white focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="block text-xs font-semibold uppercase tracking-wider text-navy"
                >
                  Work or Personal Email <span className="text-bronze">*</span>
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@company.com"
                  className="mt-1.5 w-full border border-navy/22 bg-paper px-3.5 py-2.5 text-sm text-ink transition-colors focus:border-bronze focus:bg-white focus:outline-none"
                />
              </div>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="contact-org"
                  className="block text-xs font-semibold uppercase tracking-wider text-navy"
                >
                  Company / Product (Optional)
                </label>
                <input
                  id="contact-org"
                  name="organization"
                  type="text"
                  autoComplete="organization"
                  value={organization}
                  onChange={(e) => setOrganization(e.target.value)}
                  placeholder="Company or product URL"
                  className="mt-1.5 w-full border border-navy/22 bg-paper px-3.5 py-2.5 text-sm text-ink transition-colors focus:border-bronze focus:bg-white focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-topic"
                  className="block text-xs font-semibold uppercase tracking-wider text-navy"
                >
                  Focus Area
                </label>
                <select
                  id="contact-topic"
                  name="inquiryType"
                  value={inquiryType}
                  onChange={(e) => setInquiryType(e.target.value)}
                  className="mt-1.5 w-full border border-navy/22 bg-paper px-3.5 py-2.5 text-sm text-ink transition-colors focus:border-bronze focus:bg-white focus:outline-none"
                >
                  {INQUIRY_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="block text-xs font-semibold uppercase tracking-wider text-navy"
              >
                Decision Context, Project, or Role Details{" "}
                <span className="text-bronze">*</span>
              </label>
              <textarea
                id="contact-message"
                name="message"
                required
                rows={5}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Share what is currently live, what bottleneck or opportunity you're evaluating, and your timeline..."
                className="mt-1.5 w-full resize-y border border-navy/22 bg-paper px-3.5 py-2.5 text-sm text-ink transition-colors focus:border-bronze focus:bg-white focus:outline-none"
              />
            </div>

            {status === "error" && (
              <p
                role="alert"
                className="border-l-2 border-[#A23B3B] bg-[#A23B3B]/5 px-3.5 py-2.5 text-xs font-medium text-[#8C2828]"
              >
                {errorMessage}
              </p>
            )}

            <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between">
              <button
                type="submit"
                disabled={status === "submitting"}
                className="btn-primary-dark w-full sm:w-auto disabled:opacity-60"
              >
                <Send className="h-4 w-4 text-bronze-light" aria-hidden="true" />
                <span>
                  {status === "submitting"
                    ? "Submitting brief…"
                    : "Send Inquiry"}
                </span>
              </button>

              <p className="font-mono text-[11px] text-ink-muted">
                Or email{" "}
                <a
                  href={`mailto:${BRAND_PROFILE.email}`}
                  className="text-navy underline underline-offset-4"
                >
                  {BRAND_PROFILE.email}
                </a>
              </p>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
