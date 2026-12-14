"use client";

import { useState } from "react";
import Link from "next/link";
import Phone from "@/components/Phone";
import { ECOSYSTEM_SIDES, type SideId } from "@/lib/ecosystem";

export default function EcosystemShowcase({ initialSide = "partner" }: { initialSide?: SideId }) {
  const [activeId, setActiveId] = useState<SideId>(initialSide);
  const side = ECOSYSTEM_SIDES.find((s) => s.id === activeId) ?? ECOSYSTEM_SIDES[0];

  return (
    <div className="mt-12">
      {/* 3-side switcher */}
      <div
        role="tablist"
        aria-label="Swinzy 3-side platform apps"
        className="mx-auto flex max-w-3xl flex-col gap-2 rounded-2xl bg-surface p-2 ring-1 ring-line sm:flex-row"
      >
        {ECOSYSTEM_SIDES.map((item) => {
          const active = item.id === activeId;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setActiveId(item.id)}
              className={`flex flex-1 items-center justify-center gap-2.5 rounded-xl px-4 py-3.5 text-sm font-bold transition duration-200 ${
                active
                  ? "bg-white text-ink shadow-sm ring-1 ring-black/5"
                  : "text-muted hover:text-ink"
              }`}
            >
              <span
                className={`grid h-6 w-6 place-items-center rounded-full text-xs font-bold ${
                  active ? "bg-brand text-white" : "bg-white text-muted ring-1 ring-line"
                }`}
              >
                {item.step}
              </span>
              <span>{item.tabLabel}</span>
            </button>
          );
        })}
      </div>

      {/* Active side details + screenshot gallery */}
      <div
        role="tabpanel"
        className="mt-8 overflow-hidden rounded-[28px] bg-white ring-1 ring-line shadow-[0_24px_60px_-32px_rgba(24,31,31,.2)]"
      >
        <div className="grid gap-8 p-6 sm:p-10 lg:grid-cols-[1.05fr_1.15fr] lg:items-center lg:gap-12">
          <div>
            <div className="flex flex-wrap items-center gap-2.5">
              <span className={`rounded-full px-3.5 py-1 text-xs font-bold ${side.softBgClass} ${side.accentClass}`}>
                {side.badge}
              </span>
              <span className="rounded-full bg-surface px-3.5 py-1 text-xs font-bold text-ink ring-1 ring-line">
                {side.appName}
              </span>
            </div>

            <h3 className="mt-5 text-2xl font-bold tracking-tight text-ink sm:text-4xl">
              {side.headline}
            </h3>
            <p className="mt-4 text-base leading-7 text-muted sm:text-[17px]">
              {side.description}
            </p>

            <div className="mt-7 grid gap-4 sm:grid-cols-2">
              {side.highlights.map((h) => (
                <div key={h.title} className="rounded-2xl bg-surface p-4 ring-1 ring-line/80">
                  <h4 className="text-sm font-bold text-ink">{h.title}</h4>
                  <p className="mt-1.5 text-[13px] leading-6 text-muted">{h.detail}</p>
                </div>
              ))}
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-4">
              <Link
                href={side.ctaHref}
                className="inline-flex items-center gap-2 rounded-xl bg-brand px-6 py-3.5 text-sm font-bold text-white transition hover:bg-brand-deep"
              >
                {side.ctaLabel}
                <span aria-hidden>→</span>
              </Link>
              <span className="text-xs font-medium text-muted">
                {side.screens.length} live app screens shown
              </span>
            </div>
          </div>

          {/* Horizontal screenshot strip for the selected side */}
          <div className={`rounded-3xl ${side.softBgClass} p-5 sm:p-6`}>
            <div className="mb-3 flex items-center justify-between px-1">
              <p className="text-xs font-bold uppercase tracking-wider text-ink/70">
                {side.appName} Screenshots
              </p>
              <p className="text-xs text-muted">Swipe to explore →</p>
            </div>
            <div className="no-scrollbar flex snap-x gap-4 overflow-x-auto pb-2 pt-1">
              {side.screens.map((screen) => (
                <figure key={screen.src} className="w-[185px] shrink-0 snap-center sm:w-[205px]">
                  <Phone src={screen.src} alt={`${side.appName} – ${screen.label}`} />
                  <figcaption className="mt-3 px-1">
                    <p className="text-sm font-bold text-ink">{screen.label}</p>
                    <p className="mt-0.5 text-xs leading-5 text-muted">{screen.caption}</p>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
