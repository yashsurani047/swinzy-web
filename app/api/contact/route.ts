import { NextResponse } from "next/server";
import { SITE } from "@/lib/site";

const esc = (s: unknown) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]!));
const hits = new Map<string, number[]>();

export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < 10 * 60_000);
  if (recent.length >= 5) return NextResponse.json({ error: "Too many requests. Please try again later." }, { status: 429 });
  hits.set(ip, [...recent, now]);

  let b: Record<string, string>;
  try { b = await req.json(); } catch { return NextResponse.json({ error: "Invalid request." }, { status: 400 }); }
  if (b.website) return NextResponse.json({ ok: true }); // honeypot

  const name = (b.name ?? "").trim(), email = (b.email ?? "").trim(), message = (b.message ?? "").trim();
  if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return NextResponse.json({ error: "Please enter a valid name and email." }, { status: 400 });
  if (b.variant !== "delete" && !message) return NextResponse.json({ error: "Please add a message." }, { status: 400 });

  const key = process.env.RESEND_API_KEY, to = process.env.CONTACT_TO_EMAIL;
  if (!key || !to) {
    console.error("[contact] RESEND_API_KEY / CONTACT_TO_EMAIL not configured – message not delivered");
    return NextResponse.json({ error: "Our form is temporarily unavailable." }, { status: 501 });
  }

  const html = `<h2>${esc(b.variant)} – ${esc(b.topic)}</h2><p><b>Name:</b> ${esc(name)}<br><b>Email:</b> ${esc(email)}<br><b>Phone:</b> ${esc(b.phone)}<br><b>Business:</b> ${esc(b.business)}</p><p>${esc(message).replace(/\n/g, "<br>")}</p>`;
  const r = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({ from: process.env.CONTACT_FROM_EMAIL ?? `${SITE.name} <onboarding@resend.dev>`, to: [to], reply_to: email, subject: `[${SITE.name}] ${b.variant}: ${b.topic ?? ""} – ${name}`, html }),
  });
  if (!r.ok) { console.error("[contact] resend failed", r.status, await r.text()); return NextResponse.json({ error: "Could not send your message." }, { status: 502 }); }
  return NextResponse.json({ ok: true });
}
