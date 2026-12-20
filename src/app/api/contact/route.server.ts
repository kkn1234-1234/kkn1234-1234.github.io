import { site } from "@/content/site";
import { contactFormEnabled, validateContact, type ContactFields } from "@/lib/contact";

const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 3;
const MIN_FILL_MS = 2500;

/**
 * Per-instance limit. It slows casual abuse. For stronger protection add a
 * Vercel Firewall rule on /api/contact.
 */
const recent = new Map<string, number[]>();

function isLimited(key: string) {
  const now = Date.now();
  for (const [other, times] of recent) {
    if (times.every((time) => now - time > WINDOW_MS)) recent.delete(other);
  }
  const times = (recent.get(key) ?? []).filter((time) => now - time < WINDOW_MS);
  if (times.length >= MAX_PER_WINDOW) return true;
  recent.set(key, [...times, now]);
  return false;
}

const text = (value: unknown) => (typeof value === "string" ? value : "");

export async function POST(request: Request) {
  if (!contactFormEnabled()) return Response.json({ error: "unavailable" }, { status: 503 });

  let body: Record<string, unknown>;
  try {
    const raw = await request.text();
    if (raw.length > 10_000) return Response.json({ error: "invalid" }, { status: 413 });
    body = Object(JSON.parse(raw));
  } catch {
    return Response.json({ error: "invalid" }, { status: 400 });
  }

  const fields: ContactFields = {
    name: text(body.name),
    email: text(body.email),
    message: text(body.message),
  };
  const errors = validateContact(fields);
  if (Object.keys(errors).length) return Response.json({ error: "invalid", errors }, { status: 422 });

  // A filled hidden field or an instant submit is a bot. Say it was rejected:
  // a false success could hide a lost message from a real person.
  if (text(body.website) || Number(body.elapsed) < MIN_FILL_MS || !Number.isFinite(Number(body.elapsed)))
    return Response.json({ error: "rejected" }, { status: 400 });

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0].trim() || "unknown";
  if (isLimited(ip)) return Response.json({ error: "limited" }, { status: 429 });

  try {
    const response = await fetch(`${process.env.RESEND_API_URL ?? "https://api.resend.com"}/emails`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: process.env.CONTACT_FROM_EMAIL,
        to: [process.env.CONTACT_TO_EMAIL ?? site.email],
        reply_to: fields.email.trim(),
        subject: `Portfolio message from ${fields.name.replace(/[\r\n]+/g, " ").trim()}`,
        text: `${fields.message.trim()}\n\n${fields.name.trim()}\n${fields.email.trim()}`,
      }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!response.ok) {
      console.error("Contact email was refused", response.status);
      return Response.json({ error: "delivery" }, { status: 502 });
    }
  } catch (error) {
    console.error("Contact email failed", error instanceof Error ? error.name : "unknown");
    return Response.json({ error: "delivery" }, { status: 502 });
  }
  return Response.json({ ok: true });
}
