import { NextResponse, type NextRequest } from "next/server";
import { Resend } from "resend";
import { contactSchema } from "@/lib/validations/contact";
import { rateLimit, pruneRateLimitStore } from "@/lib/rate-limit";
import { renderContactEmail } from "@/lib/email/contact-template";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/** Minimum time a human is expected to take filling the form (ms). */
const MIN_FILL_MS = 2500;

function clientIp(req: NextRequest): string {
  const forwarded = req.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0]!.trim();
  return req.headers.get("x-real-ip") ?? "unknown";
}

export async function POST(req: NextRequest) {
  const ip = clientIp(req);

  // 1. Rate limit by IP (5 / hour).
  pruneRateLimitStore();
  const limit = rateLimit(`contact:${ip}`);
  if (!limit.success) {
    return NextResponse.json(
      { ok: false, error: "Too many messages. Please try again later." },
      { status: 429, headers: { "Retry-After": "3600" } }
    );
  }

  // 2. Parse + validate (never trust the client).
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request." }, { status: 400 });
  }

  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, error: "Please check the form and try again.", issues: parsed.error.flatten().fieldErrors },
      { status: 400 }
    );
  }

  const { name, email, subject, message, company, startedAt } = parsed.data;

  // 3. Spam guards: honeypot + time trap.
  if (company && company.length > 0) {
    // Silently accept to avoid signaling the bot.
    return NextResponse.json({ ok: true });
  }
  if (startedAt && Date.now() - startedAt < MIN_FILL_MS) {
    return NextResponse.json({ ok: true });
  }

  // 4. Send via Resend.
  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  const from = process.env.CONTACT_FROM_EMAIL;

  if (!apiKey || !to || !from) {
    console.error("Contact form: missing email environment configuration.");
    return NextResponse.json(
      { ok: false, error: "The contact form is temporarily unavailable." },
      { status: 500 }
    );
  }

  const meta = {
    submittedAt: new Date().toISOString(),
    userAgent: req.headers.get("user-agent") ?? "unknown",
    ip,
  };
  const { html, text } = renderContactEmail({ name, email, subject, message }, meta);

  try {
    const resend = new Resend(apiKey);
    const { error } = await resend.emails.send({
      from,
      to,
      replyTo: email,
      subject: `Portfolio · ${subject}`,
      html,
      text,
    });

    if (error) {
      console.error("Resend error:", error);
      return NextResponse.json(
        { ok: false, error: "Could not send your message. Please email me directly." },
        { status: 502 }
      );
    }

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("Contact form send failed:", err);
    return NextResponse.json(
      { ok: false, error: "Something went wrong. Please try again." },
      { status: 500 }
    );
  }
}

export function GET() {
  return NextResponse.json({ ok: false, error: "Method not allowed." }, { status: 405 });
}
