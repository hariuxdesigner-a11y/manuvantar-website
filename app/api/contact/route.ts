import { NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { validateContact, type ContactInput } from "@/lib/contact-schema";
import { getService, getIndustry } from "@/lib/content";

export const runtime = "nodejs";

// Simple per-instance rate limit: 5 submissions per IP per 10 minutes.
const hits = new Map<string, number[]>();
const WINDOW = 10 * 60 * 1000;
function limited(ip: string) {
  const now = Date.now();
  const list = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW);
  list.push(now);
  hits.set(ip, list);
  return list.length > 5;
}

const esc = (s = "") => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

export async function POST(req: Request) {
  let body: Partial<ContactInput>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request." }, { status: 400 });
  }

  // Spam protection: honeypot + minimum fill time. Respond as success so bots learn nothing.
  if (body.website || (body.startedAt && Date.now() - body.startedAt < 2500)) {
    return NextResponse.json({ ok: true });
  }

  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (limited(ip)) {
    return NextResponse.json({ ok: false, error: "Too many submissions. Please try again later or email us directly." }, { status: 429 });
  }

  const errors = validateContact(body);
  if (Object.keys(errors).length) {
    return NextResponse.json({ ok: false, errors }, { status: 422 });
  }

  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, CONTACT_TO, CONTACT_FROM } = process.env;
  const service = body.service ? getService(body.service)?.name : undefined;
  const industry = body.industry ? getIndustry(body.industry)?.name : undefined;

  const lines: [string, string | undefined][] = [
    ["Name", body.name],
    ["Email", body.email],
    ["Company", body.company],
    ["Phone", body.phone],
    ["Service", service],
    ["Industry", industry],
  ];
  const text = lines.filter(([, v]) => v).map(([k, v]) => `${k}: ${v}`).join("\n") + `\n\n${body.message}`;
  const html =
    `<table>${lines.filter(([, v]) => v).map(([k, v]) => `<tr><td><b>${k}</b></td><td>${esc(v)}</td></tr>`).join("")}</table>` +
    `<p style="white-space:pre-wrap">${esc(body.message)}</p>`;

  if (!SMTP_HOST || !CONTACT_TO) {
    if (process.env.NODE_ENV !== "production") {
      console.info("[contact] SMTP not configured. Submission:\n" + text);
      return NextResponse.json({ ok: true, dev: true });
    }
    console.error("[contact] SMTP_HOST / CONTACT_TO not configured");
    return NextResponse.json({ ok: false, error: "The form is temporarily unavailable. Please email info@manuvantar.com." }, { status: 503 });
  }

  try {
    const transport = nodemailer.createTransport({
      host: SMTP_HOST,
      port: Number(SMTP_PORT ?? 587),
      secure: Number(SMTP_PORT) === 465,
      auth: SMTP_USER ? { user: SMTP_USER, pass: SMTP_PASS } : undefined,
    });
    await transport.sendMail({
      from: CONTACT_FROM || SMTP_USER,
      to: CONTACT_TO,
      replyTo: body.email,
      subject: `Website enquiry: ${body.name}${service ? ` · ${service}` : ""}`,
      text,
      html,
    });
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("[contact] send failed", err);
    return NextResponse.json({ ok: false, error: "We couldn't send your message. Please email info@manuvantar.com." }, { status: 502 });
  }
}
