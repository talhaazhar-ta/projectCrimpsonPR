import { NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { serviceOptions } from "@/data/crimson-contact";
import { BUDGET_VALUES, LIMITS, validateContact, type ContactInput } from "@/lib/contact-schema";
import { clientIp, createRateLimiter, escapeHtml as esc, oneLine } from "@/lib/request";

export const runtime = "nodejs";

const MAX_BODY = 8_000;
const WINDOW_MS = 10 * 60_000;
const MAX_PER_WINDOW = 5;
const MIN_FILL_MS = 2_500; // faster than this is a bot

const rateLimited = createRateLimiter(WINDOW_MS, MAX_PER_WINDOW);

const fail = (status: number, body: Record<string, unknown>) => NextResponse.json({ ok: false, ...body }, { status });

export async function POST(req: Request) {
  if (Number(req.headers.get("content-length")) > MAX_BODY * 2) return fail(413, { message: "Message too long." });
  const raw = await req.text();
  if (raw.length > MAX_BODY) return fail(413, { message: "Message too long." });

  let body: Record<string, unknown>;
  try {
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) throw new Error("bad body");
    body = parsed as Record<string, unknown>;
  } catch {
    return fail(400, { message: "Invalid request." });
  }

  const str = (v: unknown, max: number) => (typeof v === "string" ? v.slice(0, max + 1) : "");
  const input: ContactInput = {
    name: str(body.name, LIMITS.name),
    email: str(body.email, LIMITS.email),
    phone: str(body.phone, LIMITS.phone),
    company: str(body.company, LIMITS.company),
    website: str(body.website, LIMITS.website),
    country: str(body.country, LIMITS.country),
    industry: str(body.industry, LIMITS.industry),
    services: Array.isArray(body.services) ? body.services.filter((s): s is string => typeof s === "string").slice(0, 12) : [],
    budget: str(body.budget, 60),
    message: str(body.message, LIMITS.message),
  };

  // Honeypot filled: pretend it worked so the bot moves on.
  if (str(body.fax, 200)) return NextResponse.json({ ok: true });

  const errors = validateContact(input);
  if (Object.keys(errors).length) return fail(422, { errors });

  // Too fast to be typed. Say so instead of faking success, so a real person with a
  // restored draft or autofill who clicks straight away doesn't lose their message.
  const elapsed = typeof body.elapsed === "number" ? body.elapsed : Infinity;
  if (elapsed < MIN_FILL_MS) return fail(400, { message: "That was very quick. Please check your details and press send again." });

  if (rateLimited(clientIp(req))) {
    return fail(429, { message: "Too many messages. Please try again in a few minutes or email us directly." });
  }

  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, CONTACT_TO, CONTACT_FROM } = process.env;
  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS) {
    console.error("[contact] SMTP_HOST / SMTP_USER / SMTP_PASS are not set; message was not sent.");
    return fail(500, { message: "Our contact form is unavailable right now." });
  }

  const port = Number(SMTP_PORT) || 587;
  const to = CONTACT_TO || "hello@thecrimsonpr.com";
  const from = CONTACT_FROM || SMTP_USER;
  const serviceLabels = input.services.map((id) => serviceOptions.find((s) => s.id === id)?.label ?? id);
  const budget = BUDGET_VALUES.includes(input.budget) ? input.budget : "";
  const name = oneLine(input.name);
  const email = oneLine(input.email);
  const phone = oneLine(input.phone);
  const message = input.message.trim();

  // Every value is escaped and shown as text; only the email becomes a link.
  const rows: [string, string][] = [
    ["Name", name],
    ["Email", email],
    ["Company", oneLine(input.company)],
    ["Website", oneLine(input.website)],
    ["Country", oneLine(input.country)],
    ["Industry", oneLine(input.industry)],
    ["Phone", phone],
    ["Needs help with", serviceLabels.join(", ")],
    ["Budget range", budget],
  ];
  const lines = [...rows.map(([k, v]) => `${k}: ${v || "Not given"}`), "", message || "(no message)"];
  const cell = (k: string, v: string) => (k === "Email" ? `<a href="mailto:${esc(v)}">${esc(v)}</a>` : esc(v || "Not given"));
  const html = `<table cellpadding="6" style="font-family:Arial,sans-serif;font-size:15px">
${rows.map(([k, v]) => `<tr><td><b>${k}</b></td><td>${cell(k, v)}</td></tr>`).join("")}
</table>
<p style="font-family:Arial,sans-serif;font-size:15px;white-space:pre-wrap">${esc(message || "(no message)")}</p>`;

  try {
    const transport = nodemailer.createTransport({
      host: SMTP_HOST,
      port,
      secure: port === 465,
      auth: { user: SMTP_USER, pass: SMTP_PASS },
    });
    await transport.sendMail({
      from: `"The Crimson PR website" <${from}>`,
      to,
      replyTo: { name: name.replace(/["<>]/g, ""), address: email },
      subject: oneLine(`New enquiry: ${serviceLabels.join(", ")} (${name})`).slice(0, 200),
      text: lines.join("\n"),
      html,
    });
  } catch (err) {
    console.error("[contact] send failed:", err instanceof Error ? err.message : err);
    return fail(502, { message: "We couldn't send your message. Please try again or email us directly." });
  }

  return NextResponse.json({ ok: true });
}

export function GET() {
  return new NextResponse(null, { status: 405, headers: { Allow: "POST" } });
}
