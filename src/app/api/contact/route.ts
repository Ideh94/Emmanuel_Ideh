import { NextRequest, NextResponse } from "next/server";

export const runtime = "nodejs";

const RESEND_ENDPOINT = "https://api.resend.com/emails";
const PRIMARY_EMAIL = "emmanuel.ideh@10x.ai";

interface ContactPayload {
  name?: string;
  email?: string;
  inquiryType?: string;
  organization?: string;
  message?: string;
  website_trap?: string;
}

function isValidEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export async function POST(request: NextRequest) {
  let payload: ContactPayload;
  try {
    payload = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Invalid request payload." },
      { status: 400 }
    );
  }

  const honeypot = (payload.website_trap ?? "").trim();
  if (honeypot.length > 0) {
    return NextResponse.json({
      success: true,
      delivery: "sent",
      referenceId: "EI-FILTERED",
    });
  }

  const name = (payload.name ?? "").trim();
  const email = (payload.email ?? "").trim();
  const inquiryType = (payload.inquiryType ?? "General Inquiry").trim();
  const organization = (payload.organization ?? "").trim();
  const message = (payload.message ?? "").trim();

  if (!name || name.length < 2) {
    return NextResponse.json(
      { error: "Please enter your name." },
      { status: 400 }
    );
  }

  if (!email || !isValidEmail(email)) {
    return NextResponse.json(
      { error: "Please enter a valid email address." },
      { status: 400 }
    );
  }

  if (!message || message.length < 12) {
    return NextResponse.json(
      {
        error:
          "Please share a few sentences about the decision, project, or role you have in mind.",
      },
      { status: 400 }
    );
  }

  if (message.length > 5000) {
    return NextResponse.json(
      { error: "Message exceeds maximum length (5,000 characters)." },
      { status: 400 }
    );
  }

  const referenceId = `EI-${Date.now().toString(36).toUpperCase().slice(-6)}`;
  const subjectLine = `[${inquiryType}] Inquiry from ${name}${
    organization ? ` (${organization})` : ""
  }`;
  const formattedPlainText = [
    `Reference: ${referenceId}`,
    `Name: ${name}`,
    `Email: ${email}`,
    organization ? `Organization / Product: ${organization}` : null,
    `Inquiry Focus: ${inquiryType}`,
    "",
    "Context & Decision Brief:",
    message,
  ]
    .filter((line): line is string => line !== null)
    .join("\n");

  const mailtoUrl = `mailto:${PRIMARY_EMAIL}?subject=${encodeURIComponent(
    subjectLine
  )}&body=${encodeURIComponent(formattedPlainText)}`;

  const resendApiKey = process.env.RESEND_API_KEY;
  const toEmail = process.env.CONTACT_TO_EMAIL ?? PRIMARY_EMAIL;
  const fromEmail =
    process.env.CONTACT_FROM_EMAIL ?? "Emmanuel Ideh Portfolio <onboarding@resend.dev>";

  if (resendApiKey) {
    try {
      const resendResponse = await fetch(RESEND_ENDPOINT, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendApiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: fromEmail,
          to: [toEmail],
          reply_to: email,
          subject: subjectLine,
          html: `
            <div style="font-family: Inter, -apple-system, sans-serif; color: #111317; line-height: 1.6; max-width: 600px;">
              <p style="font-size: 12px; text-transform: uppercase; letter-spacing: 0.12em; color: #8C5E2A; font-weight: 600;">
                Portfolio Inquiry · ${escapeHtml(referenceId)}
              </p>
              <h2 style="color: #14213D; margin-top: 4px;">${escapeHtml(subjectLine)}</h2>
              <hr style="border: 0; border-top: 1px solid #E5E2DC; margin: 16px 0;" />
              <p><strong>Name:</strong> ${escapeHtml(name)}</p>
              <p><strong>Email:</strong> ${escapeHtml(email)}</p>
              ${
                organization
                  ? `<p><strong>Organization / Product:</strong> ${escapeHtml(organization)}</p>`
                  : ""
              }
              <p><strong>Engagement Type:</strong> ${escapeHtml(inquiryType)}</p>
              <p><strong>Decision Context:</strong></p>
              <p style="background: #FAF9F5; padding: 16px; border-left: 3px solid #8C5E2A;">
                ${escapeHtml(message).replace(/\n/g, "<br />")}
              </p>
            </div>
          `,
        }),
      });

      if (resendResponse.ok) {
        return NextResponse.json({
          success: true,
          delivery: "sent",
          referenceId,
          mailtoUrl,
          formattedBrief: formattedPlainText,
        });
      }
    } catch (err) {
      console.error("Resend dispatch error, falling back to structured brief:", err);
    }
  }

  return NextResponse.json({
    success: true,
    delivery: "structured_brief",
    referenceId,
    recipient: PRIMARY_EMAIL,
    mailtoUrl,
    formattedBrief: formattedPlainText,
  });
}
