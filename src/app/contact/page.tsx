import type { Metadata } from "next";
import ContactSection from "@/components/ContactSection";

export const metadata: Metadata = {
  title: "Contact & Collaboration",
  description:
    "Discuss product positioning, customer research, go-to-market strategy, marketing analytics, or product & growth roles with Emmanuel Ideh.",
};

interface ContactPageProps {
  searchParams: Promise<{ topic?: string | string[] }>;
}

export default async function ContactPage({ searchParams }: ContactPageProps) {
  const resolved = await searchParams;
  const rawTopic = resolved?.topic;
  const topic = Array.isArray(rawTopic) ? rawTopic[0] : rawTopic;

  return (
    <div>
      {/* Header */}
      <section className="dark-editorial-grid border-b border-navy/20 py-16 text-paper sm:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <p className="eyebrow text-bronze-light">
            Contact &amp; Collaboration
          </p>
          <h1 className="mt-4 max-w-3xl text-4xl leading-[1.08] text-paper sm:text-5xl">
            Let&apos;s turn your existing evidence into the{" "}
            <span className="italic text-bronze-light">right next move.</span>
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-paper/78 sm:text-lg">
            Reach out for consulting engagements, positioning and GTM sprints,
            marketing analytics audits, or Product &amp; Growth Strategy roles.
          </p>
        </div>
      </section>

      {/* Interactive Contact & Direct Links */}
      <section className="editorial-grid-bg py-18 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <ContactSection key={topic ?? "general"} initialTopic={topic} />
        </div>
      </section>
    </div>
  );
}
