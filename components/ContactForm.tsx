"use client";
import { useState } from "react";
import { SITE } from "@/lib/site";

type Variant = "contact" | "delete" | "partner";
const copy: Record<Variant, { topics: string[]; msg: string; btn: string; extra?: string }> = {
  contact: { topics: ["General question", "Order or subscription help", "Payment or refund", "Dining pass", "Feedback", "Other"], msg: "How can we help?", btn: "Send message" },
  delete: { topics: ["Delete my account and data"], msg: "Anything we should know? (optional)", btn: "Submit deletion request" },
  partner: {
    topics: ["Home kitchen / tiffin service", "Restaurant / café (dining passes)", "Delivery partner / rider"],
    msg: "Tell us about your kitchen, restaurant, or delivery area (cuisine, capacity, city)",
    btn: "Apply as partner",
    extra: "Kitchen / restaurant / vehicle & area",
  },
};

export default function ContactForm({ variant = "contact" }: { variant?: Variant }) {
  const c = copy[variant];
  const [state, setState] = useState<"idle" | "sending" | "ok" | "error">("idle");
  const [err, setErr] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setState("sending");
    const data = Object.fromEntries(new FormData(e.currentTarget).entries());
    try {
      const r = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...data, variant }) });
      const j = await r.json().catch(() => ({}));
      if (!r.ok) throw new Error(j.error || "Something went wrong.");
      setState("ok");
    } catch (e2) {
      setErr(e2 instanceof Error ? e2.message : "Something went wrong.");
      setState("error");
    }
  }

  if (state === "ok")
    return (
      <div className="rounded-3xl bg-leaf-soft p-8 text-center">
        <div className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-leaf text-white">
          <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12.500l4.500 4.500L19 7.500" /></svg>
        </div>
        <h3 className="mt-4 text-xl font-bold">Thank you! We&apos;ve got your request.</h3>
        <p className="mt-2 text-muted">Our team will get back to you shortly{variant === "delete" ? " to verify and complete the deletion" : ""}.</p>
      </div>
    );

  const input = "mt-1.5 w-full rounded-2xl border border-brand/15 bg-white px-4 py-3.5 text-[15px] outline-none transition placeholder:text-muted/60 focus:border-brand focus:ring-4 focus:ring-brand/10";
  const label = "text-sm font-bold";
  return (
    <form onSubmit={onSubmit} className="space-y-5 rounded-3xl bg-white p-6 ring-1 ring-line sm:p-8">
      <div className="grid gap-5 sm:grid-cols-2">
        <label className={label}>Full name<input name="name" required maxLength={80} autoComplete="name" className={input} placeholder="Your name" /></label>
        <label className={label}>{variant === "delete" ? "Registered phone number" : "Phone"}<input name="phone" required={variant !== "contact"} type="tel" maxLength={20} autoComplete="tel" className={input} placeholder="+91" /></label>
      </div>
      <label className={`${label} block`}>Email<input name="email" required type="email" maxLength={120} autoComplete="email" className={input} placeholder="you@example.com" /></label>
      {c.extra && <label className={`${label} block`}>{c.extra}<input name="business" required maxLength={120} className={input} /></label>}
      <label className={`${label} block`}>Topic
        <select name="topic" className={input} defaultValue={c.topics[0]}>{c.topics.map((t) => <option key={t}>{t}</option>)}</select>
      </label>
      <label className={`${label} block`}>{c.msg}<textarea name="message" required={variant !== "delete"} rows={5} maxLength={2000} className={input} /></label>
      <input name="website" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />
      {state === "error" && (
        <p role="alert" className="rounded-2xl bg-brand-soft px-4 py-3 text-sm text-brand-deep">
          {err} You can also email us at <a className="font-bold underline" href={`mailto:${SITE.email}`}>{SITE.email}</a>.
        </p>
      )}
      <button disabled={state === "sending"} className="w-full rounded-xl bg-brand py-4 text-base font-bold text-white transition hover:bg-brand-deep disabled:opacity-60">
        {state === "sending" ? "Sending…" : c.btn}
      </button>
    </form>
  );
}
