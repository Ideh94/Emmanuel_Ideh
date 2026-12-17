import type { Metadata } from "next";
import "./globals.css";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { BRAND_PROFILE } from "@/data/portfolioData";

const SITE_DESCRIPTION =
  "Emmanuel Ideh (EI) is a Product & Growth Strategist combining customer research, product positioning, go-to-market strategy, and data analytics (SQL, Python, Power BI) to build evidence-based growth systems.";

export const metadata: Metadata = {
  metadataBase: new URL(BRAND_PROFILE.siteUrl),
  title: {
    default: "Emmanuel Ideh | Product & Growth Strategist",
    template: "%s | Emmanuel Ideh",
  },
  description: SITE_DESCRIPTION,
  keywords: [
    "Emmanuel Ideh",
    "Product Strategist",
    "Growth Strategist",
    "Product Marketing",
    "Customer Research",
    "Go-to-Market Strategy",
    "Marketing Analytics",
    "Power BI",
    "AI Search Visibility",
    "AEO GEO Audit",
  ],
  authors: [{ name: BRAND_PROFILE.fullName, url: BRAND_PROFILE.siteUrl }],
  creator: BRAND_PROFILE.fullName,
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
    apple: "/apple-touch-icon.png",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: BRAND_PROFILE.siteUrl,
    siteName: "Emmanuel Ideh — Product & Growth Strategist",
    title: "Emmanuel Ideh | Product & Growth Strategist",
    description: SITE_DESCRIPTION,
    images: [
      {
        url: "/og-image.svg",
        width: 1200,
        height: 630,
        alt: "Emmanuel Ideh — Product & Growth Strategist: Evidence over assumption. Strategy before tactics.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Emmanuel Ideh | Product & Growth Strategist",
    description: SITE_DESCRIPTION,
    images: ["/og-image.svg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: BRAND_PROFILE.fullName,
    jobTitle: "Product & Growth Strategist",
    url: BRAND_PROFILE.siteUrl,
    email: BRAND_PROFILE.email,
    sameAs: [BRAND_PROFILE.linkedin, BRAND_PROFILE.github],
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: "University of Port Harcourt",
    },
    knowsAbout: [
      "Product Marketing & Positioning",
      "Customer Research",
      "Go-to-Market Strategy",
      "Growth Marketing",
      "Marketing Analytics",
      "Business Intelligence",
      "Power BI",
      "SQL",
      "Python",
      "AI Search Visibility (AEO/GEO)",
    ],
  };

  return (
    <html lang="en" className="h-full antialiased">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="flex min-h-full flex-col bg-paper text-ink">
        <Navigation />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
