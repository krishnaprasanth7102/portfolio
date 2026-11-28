import { NextResponse } from "next/server";
import { PROFILE } from "@/data/portfolio";

interface ContactBody {
  name?: unknown;
  email?: unknown;
  subject?: unknown;
  message?: unknown;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  let body: ContactBody;
  try {
    body = (await request.json()) as ContactBody;
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request payload." },
      { status: 400 }
    );
  }

  const name = typeof body.name === "string" ? body.name.trim() : "";
  const email = typeof body.email === "string" ? body.email.trim() : "";
  const subject = typeof body.subject === "string" ? body.subject.trim() : "";
  const message = typeof body.message === "string" ? body.message.trim() : "";

  const fieldErrors: Record<string, string> = {};
  if (name.length < 2 || name.length > 100) {
    fieldErrors.name = "Please enter your name (2–100 characters).";
  }
  if (!EMAIL_RE.test(email) || email.length > 160) {
    fieldErrors.email = "Please enter a valid email address.";
  }
  if (subject.length < 3 || subject.length > 140) {
    fieldErrors.subject = "Please provide a brief subject (3–140 characters).";
  }
  if (message.length < 10 || message.length > 3000) {
    fieldErrors.message = "Please write a message of at least 10 characters.";
  }

  if (Object.keys(fieldErrors).length > 0) {
    return NextResponse.json(
      { ok: false, error: "Please review the highlighted fields.", fieldErrors },
      { status: 400 }
    );
  }

  const formattedMessage = `From: ${name} <${email}>\nSubject: ${subject}\n\n${message}`;

  // 1. Real Resend delivery when RESEND_API_KEY is configured in environment
  const resendApiKey = process.env.RESEND_API_KEY;
  if (resendApiKey) {
    try {
      const fromAddress =
        process.env.CONTACT_FROM_EMAIL || "Portfolio Contact <onboarding@resend.dev>";
      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendApiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: fromAddress,
          to: [PROFILE.email],
          reply_to: email,
          subject: `[Portfolio] ${subject}`,
          text: formattedMessage,
        }),
      });

      if (res.ok) {
        return NextResponse.json({
          ok: true,
          deliveredVia: "email_api",
          message: `Message delivered to ${PROFILE.email}. Thank you for reaching out!`,
        });
      }
    } catch {
      // Fall through to honest mailto handoff if email transport fails
    }
  }

  // 2. Real Webhook delivery when CONTACT_WEBHOOK_URL is configured
  const webhookUrl = process.env.CONTACT_WEBHOOK_URL;
  if (webhookUrl) {
    try {
      const res = await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, subject, message, recipient: PROFILE.email }),
      });

      if (res.ok) {
        return NextResponse.json({
          ok: true,
          deliveredVia: "webhook",
          message: "Your inquiry was forwarded successfully.",
        });
      }
    } catch {
      // Fall through to honest mailto handoff
    }
  }

  // 3. Honest fallback when no server mail transport is configured: never fake delivery
  const mailtoParams = new URLSearchParams({
    subject: `[Portfolio] ${subject}`,
    body: `Hi Krishna,\n\n${message}\n\nBest regards,\n${name}\n(${email})`,
  });
  const mailtoUrl = `mailto:${PROFILE.email}?${mailtoParams.toString()}`;

  return NextResponse.json({
    ok: true,
    deliveredVia: "mailto_handoff",
    mailtoUrl,
    formattedMessage,
    message:
      "Validated! Automated mail relay is not configured on this host, so use the button below to send directly via your email app or copy your formatted message.",
  });
}

