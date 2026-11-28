import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import Faq from "@/components/Faq";
import { FAQS } from "@/lib/faqs";
import Link from "next/link";

export const metadata: Metadata = { title: "FAQ", description: "Answers to common questions about Swinzy tiffin, dining passes, plans and payments." };

export default function Page() {
  const ld = { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: FAQS.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <PageHero eyebrow="Help" title="Frequently asked questions" />
      <section className="mx-auto max-w-3xl px-4 py-14 sm:px-6 lg:py-20">
        <Faq items={FAQS} />
        <p className="mt-10 text-center text-muted">Still need help? <Link href="/contact" className="font-bold text-brand underline underline-offset-4">Contact us</Link></p>
      </section>
    </>
  );
}
