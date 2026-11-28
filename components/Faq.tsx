"use client";
import { useState } from "react";

export type FaqItem = { q: string; a: string };

export default function Faq({ items }: { items: FaqItem[] }) {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className="space-y-3">
      {items.map((f, i) => {
        const isOpen = open === i;
        return (
          <div key={f.q} className={`rounded-2xl border transition ${isOpen ? "border-brand/25 bg-white" : "border-line bg-white"}`}>
            <h3>
              <button onClick={() => setOpen(isOpen ? null : i)} aria-expanded={isOpen}
                className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left text-base font-bold sm:px-6 sm:text-lg">
                {f.q}
                <span className={`grid h-8 w-8 shrink-0 place-items-center rounded-full bg-brand-soft text-brand transition-transform ${isOpen ? "rotate-45" : ""}`}>
                  <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round"><path d="M12 5v14M5 12h14" /></svg>
                </span>
              </button>
            </h3>
            <div className={`grid transition-all duration-300 ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
              <div className="overflow-hidden"><p className="px-5 pb-5 text-[15px] leading-7 text-muted sm:px-6">{f.a}</p></div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
