import type { ReactNode } from "react";
import { Arcs } from "./Arcs";

export default function PageHero({ eyebrow, title, children }: { eyebrow?: string; title: string; children?: ReactNode }) {
  return (
    <section className="relative overflow-hidden bg-brand-soft">
      <Arcs className="text-brand/10" />
      <div className="relative mx-auto max-w-4xl px-4 py-16 text-center sm:px-6 sm:py-24">
        {eyebrow && (
          <p className="rise inline-flex items-center gap-2 rounded-full bg-white px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-brand ring-1 ring-brand/15 sm:text-sm">
            {eyebrow}
          </p>
        )}
        <h1 className="rise mt-5 text-4xl font-bold tracking-tight text-ink sm:text-6xl" style={{ ["--d" as string]: "100ms" }}>{title}</h1>
        {children && <div className="rise mx-auto mt-5 max-w-2xl text-lg leading-8 text-muted" style={{ ["--d" as string]: "200ms" }}>{children}</div>}
      </div>
    </section>
  );
}
