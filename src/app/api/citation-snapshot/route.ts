import { NextRequest, NextResponse } from "next/server";

export const runtime = "nodejs";

interface SerperResult {
  title: string;
  link: string;
  snippet?: string;
}

export async function POST(req: NextRequest) {
  let body: { brand?: string; category?: string; demoCase?: "brand-a" | "brand-b" };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  if (body.demoCase === "brand-a") {
    return NextResponse.json({
      mode: "documented_case",
      query: "best AI search visibility software for ecommerce 2026",
      cited: false,
      note: "Documented Case File (Brand A): Confirmed absent from top category roundups on full-page inspection; directory profiles categorized under broader AI writing tools rather than AI search visibility.",
      matches: [],
      topResults: [
        {
          title: "Category Roundup #1 — Independent Software Comparison (Full-page verified: Brand A absent)",
          link: "/case-studies#ai-visibility-audit",
        },
        {
          title: "Category Roundup #2 — Commercial Buying Guide (Full-page verified: Brand A absent)",
          link: "/case-studies#ai-visibility-audit",
        },
        {
          title: "Third-Party Directory Listing — Categorized under Generic Content Tools (Category Mismatch)",
          link: "/case-studies#ai-visibility-audit",
        },
      ],
    });
  }

  if (body.demoCase === "brand-b") {
    return NextResponse.json({
      mode: "documented_case",
      query: "best SEO & competitive visibility platform 2026",
      cited: true,
      note: "Documented Control Case (Brand B): Appeared consistently across both commercial query angles with independent roundup and directory alignment.",
      matches: [
        {
          title: "Independent Enterprise SEO Platform Comparison — Cited with aligned category tags",
          link: "/case-studies#ai-visibility-audit",
        },
        {
          title: "Commercial Software Buyer Guide — Verified redundant citation presence",
          link: "/case-studies#ai-visibility-audit",
        },
      ],
      topResults: [],
    });
  }

  const brand = (body.brand ?? "").trim();
  const category = (body.category ?? "").trim();

  if (brand.length < 2) {
    return NextResponse.json({ error: "Enter a brand name." }, { status: 400 });
  }
  if (category.length < 2) {
    return NextResponse.json(
      { error: "Enter what the brand sells, e.g. \"AI visibility software\"." },
      { status: 400 }
    );
  }

  const apiKey = process.env.SERPER_API_KEY;
  if (!apiKey) {
    return NextResponse.json(
      {
        error:
          "Live search API key (SERPER_API_KEY) is not configured in this environment. Load Brand A or Brand B above to inspect a documented audit run.",
      },
      { status: 503 }
    );
  }

  const query = `best ${category} 2026`;

  let serperRes: Response;
  try {
    serperRes = await fetch("https://google.serper.dev/search", {
      method: "POST",
      headers: {
        "X-API-KEY": apiKey,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ q: query, num: 10 }),
    });
  } catch {
    return NextResponse.json(
      { error: "Search request failed. Try again in a moment." },
      { status: 502 }
    );
  }

  if (!serperRes.ok) {
    return NextResponse.json(
      { error: "Search request failed. Try again in a moment." },
      { status: 502 }
    );
  }

  const data = await serperRes.json();
  const organic: SerperResult[] = Array.isArray(data.organic) ? data.organic : [];

  const brandLower = brand.toLowerCase();
  const matches = organic.filter(
    (r) =>
      r.title?.toLowerCase().includes(brandLower) ||
      r.snippet?.toLowerCase().includes(brandLower)
  );

  return NextResponse.json({
    mode: "live_proxy",
    query,
    cited: matches.length > 0,
    matches: matches.slice(0, 3).map((m) => ({ title: m.title, link: m.link })),
    topResults: organic.slice(0, 5).map((r) => ({ title: r.title, link: r.link })),
  });
}
