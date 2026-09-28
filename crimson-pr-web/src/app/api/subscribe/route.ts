import { NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { isValidEmail } from "@/lib/contact-schema";
import { clientIp, createRateLimiter, escapeHtml, oneLine } from "@/lib/request";

export const runtime = "nodejs";

const MAX_BODY = 1_000;
const rateLimited = createRateLimiter(10 * 60_000, 5);

const fail = (status: number, message: string) => NextResponse.json({ ok: false, message }, { status });

// There is no newsletter provider yet, so a signup is emailed to the team (same SMTP settings as
// /api/contact). When a provider is chosen, replace the sendMail call below.
export async function POST(req: Request) {
  if (Number(req.headers.get("content-length")) > MAX_BODY * 2) return fail(413, "Invalid request.");
  const raw = await req.text();
  if (raw.length > MAX_BODY) return fail(413, "Invalid request.");

  let body: Record<string, unknown>;
  try {
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) throw new Error("bad body");
    body = parsed as Record<string, unknown>;
  } catch {
    return fail(400, "Invalid request.");
  }

  // Honeypot filled: pretend it worked so the bot moves on.
  if (typeof body.company === "string" && body.company) return NextResponse.json({ ok: true });

  const email = typeof body.email === "string" ? body.email.trim() : "";
  if (!isValidEmail(email)) return fail(422, "Please enter a valid email address.");

  if (rateLimited(clientIp(req))) return fail(429, "Too many attempts. Please try again in a few minutes.");

  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, CONTACT_TO, CONTACT_FROM } = process.env;
  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS) {
    console.error("[subscribe] SMTP_HOST / SMTP_USER / SMTP_PASS are not set; signup was not recorded.");
    return fail(500, "Subscriptions are unavailable right now. Please try again later.");
  }

  const port = Number(SMTP_PORT) || 587;
  try {
    const transport = nodemailer.createTransport({
      host: SMTP_HOST,
      port,
      secure: port === 465,
      auth: { user: SMTP_USER, pass: SMTP_PASS },
    });
    await transport.sendMail({
      from: `"The Crimson PR website" <${CONTACT_FROM || SMTP_USER}>`,
      to: CONTACT_TO || "hello@thecrimsonpr.com",
      subject: oneLine(`New newsletter signup: ${email}`).slice(0, 200),
      text: `Please add ${email} to The Crimson brief.`,
      html: `<p style="font-family:Arial,sans-serif;font-size:15px">Please add <b>${escapeHtml(email)}</b> to The Crimson brief.</p>`,
    });
  } catch (err) {
    console.error("[subscribe] send failed:", err instanceof Error ? err.message : err);
    return fail(502, "We couldn't complete your subscription. Please try again.");
  }

  return NextResponse.json({ ok: true });
}

export function GET() {
  return new NextResponse(null, { status: 405, headers: { Allow: "POST" } });
}
