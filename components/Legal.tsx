import type { ReactNode } from "react";
import PageHero from "./PageHero";
import { SITE } from "@/lib/site";

export default function Legal({ title, children }: { title: string; children: ReactNode }) {
  return (
    <>
      <PageHero eyebrow="Legal" title={title}><p>Last updated: {SITE.lastUpdated}</p></PageHero>
      <article className="prose-legal mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-16">{children}</article>
    </>
  );
}
