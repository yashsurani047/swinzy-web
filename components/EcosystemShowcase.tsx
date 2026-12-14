"use client";

import { useState } from "react";
import Link from "next/link";
import Phone from "@/components/Phone";
import { ECOSYSTEM_SIDES, type SideId } from "@/lib/ecosystem";

export default function EcosystemShowcase({ initialSide = "partner" }: { initialSide?: SideId }) {
  const [activeId, setActiveId] = useState<SideId>(initialSide);
  const [screenIdxBySide, setScreenIdxBySide] = useState<Record<SideId, number>>({
    customer: 0,
    partner: 0,
    delivery: 0,
  });

  const side = ECOSYSTEM_SIDES.find((s) => s.id === activeId) ?? ECOSYSTEM_SIDES[0];
  const currentIdx = screenIdxBySide[side.id] ?? 0;
  const activeScreen = side.screens[currentIdx] ?? side.screens[0];

  const setScreenIdx = (idx: number) => {
    const total = side.screens.length;
    const next = ((idx % total) + total) % total;
    setScreenIdxBySide((prev) => ({ ...prev, [side.id]: next }));
  };

  return (
    <div className="mt-10 sm:mt-12">
      {/* 3-side switcher */}
      <div
        role="tablist"
        aria-label="Swinzy 3-side platform apps"
        className="mx-auto grid max-w-3xl grid-cols-1 gap-2 rounded-2xl bg-white p-2 ring-1 ring-line sm:grid-cols-3"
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
              className={`flex items-center justify-center gap-2.5 rounded-xl px-4 py-3 text-sm font-bold transition duration-200 ${
                active
                  ? "bg-ink text-white shadow-sm"
                  : "text-muted hover:bg-surface hover:text-ink"
              }`}
            >
              <span
                className={`grid h-6 w-6 shrink-0 place-items-center rounded-full text-xs font-bold ${
                  active ? "bg-brand text-white" : "bg-surface text-muted ring-1 ring-line"
                }`}
              >
                {item.step}
              </span>
              <span className="truncate">{item.tabLabel}</span>
            </button>
          );
        })}
      </div>

      {/* Active side details + interactive phone preview */}
      <div
        role="tabpanel"
        className="mt-6 overflow-hidden rounded-[28px] bg-white ring-1 ring-line shadow-[0_24px_60px_-32px_rgba(24,31,31,.18)] sm:mt-8"
      >
        <div className="grid gap-8 p-5 sm:p-8 lg:grid-cols-12 lg:items-center lg:gap-10 lg:p-10">
          {/* Left: Details & 2x2 capability grid */}
          <div className="min-w-0 lg:col-span-7">
            <div className="flex flex-wrap items-center gap-2">
              <span className={`rounded-full px-3.5 py-1 text-xs font-bold ${side.softBgClass} ${side.accentClass}`}>
                {side.badge}
              </span>
              <span className="rounded-full bg-surface px-3.5 py-1 text-xs font-bold text-ink ring-1 ring-line">
                {side.appName}
              </span>
            </div>

            <h3 className="mt-4 text-2xl font-bold tracking-tight text-ink sm:text-3xl lg:text-[2.25rem] lg:leading-[1.18]">
              {side.headline}
            </h3>
            <p className="mt-3 max-w-2xl text-[15px] leading-7 text-muted sm:text-base">
              {side.description}
            </p>

            <div className="mt-6 grid gap-3.5 sm:grid-cols-2">
              {side.highlights.map((h) => (
                <div key={h.title} className="min-w-0 rounded-2xl bg-surface p-4 ring-1 ring-line/80">
                  <h4 className="text-sm font-bold text-ink">{h.title}</h4>
                  <p className="mt-1 text-[13px] leading-6 text-muted">{h.detail}</p>
                </div>
              ))}
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-4">
              <Link
                href={side.ctaHref}
                className="inline-flex items-center gap-2 rounded-xl bg-brand px-6 py-3.5 text-sm font-bold text-white transition hover:bg-brand-deep"
              >
                {side.ctaLabel}
                <span aria-hidden>→</span>
              </Link>
              <span className="text-xs font-medium text-muted">
                {side.screens.length} live app screens included
              </span>
            </div>
          </div>

          {/* Right: Crisp interactive Phone stage */}
          <div className={`min-w-0 rounded-3xl ${side.softBgClass} p-5 sm:p-7 lg:col-span-5`}>
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-bold uppercase tracking-wider text-ink/70">
                Screen {currentIdx + 1} of {side.screens.length}
              </span>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setScreenIdx(currentIdx - 1)}
                  aria-label="Previous screen"
                  className="grid h-8 w-8 place-items-center rounded-full bg-white text-ink ring-1 ring-black/10 transition hover:bg-ink hover:text-white"
                >
                  <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M15 18l-6-6 6-6" />
                  </svg>
                </button>
                <button
                  type="button"
                  onClick={() => setScreenIdx(currentIdx + 1)}
                  aria-label="Next screen"
                  className="grid h-8 w-8 place-items-center rounded-full bg-white text-ink ring-1 ring-black/10 transition hover:bg-ink hover:text-white"
                >
                  <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M9 18l6-6-6-6" />
                  </svg>
                </button>
              </div>
            </div>

            <div className="mx-auto mt-5 w-[210px] sm:w-[235px]">
              <Phone src={activeScreen.src} alt={`${side.appName} – ${activeScreen.label}`} />
            </div>

            <div className="mt-5 text-center">
              <p className="text-base font-bold text-ink">{activeScreen.label}</p>
              <p className="mx-auto mt-1 max-w-xs text-xs leading-5 text-muted">
                {activeScreen.caption}
              </p>
            </div>
          </div>
        </div>

        {/* Bottom full-width screen selector bar */}
        <div className="border-t border-line bg-surface/60 px-5 py-4 sm:px-8 lg:px-10">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <span className="shrink-0 text-xs font-bold uppercase tracking-wider text-muted">
              Browse {side.appName} screens:
            </span>
            <div className="no-scrollbar flex gap-2 overflow-x-auto pb-1 sm:flex-wrap sm:justify-end sm:overflow-visible sm:pb-0">
              {side.screens.map((screen, idx) => {
                const isSelected = idx === currentIdx;
                return (
                  <button
                    key={screen.src}
                    type="button"
                    onClick={() => setScreenIdx(idx)}
                    className={`shrink-0 rounded-full px-3.5 py-1.5 text-xs font-bold transition ${
                      isSelected
                        ? "bg-ink text-white shadow-sm"
                        : "bg-white text-body ring-1 ring-line hover:text-brand hover:ring-brand/30"
                    }`}
                  >
                    {idx + 1}. {screen.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
