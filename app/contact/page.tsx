import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import ContactForm from "@/components/ContactForm";
import { SITE } from "@/lib/site";

export const metadata: Metadata = { title: "Contact us", description: "Get in touch with the Swinzy support team." };

const Item = ({ t, children }: { t: string; children: React.ReactNode }) => (
  <div className="rounded-2xl bg-cream p-5 ring-1 ring-brand/10">
    <p className="text-sm font-bold uppercase tracking-wider text-brand">{t}</p>
    <div className="mt-1.5 text-[15px] leading-7 text-ink">{children}</div>
  </div>
);

export default function Page() {
  return (
    <>
      <PageHero eyebrow="Contact us" title="We'd love to hear from you"><p>Questions about an order, a plan or a dining pass? Our team is here to help.</p></PageHero>
      <section className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-[1fr_1.2fr] lg:py-20">
        <div className="space-y-4">
          <Item t="Email"><a className="font-medium hover:text-brand" href={`mailto:${SITE.email}`}>{SITE.email}</a></Item>
          <Item t="Address">{SITE.legalName}<br />{SITE.address}</Item>
          <Item t="Grievance officer"><a className="font-medium hover:text-brand" href={`mailto:${SITE.grievanceEmail}`}>{SITE.grievanceEmail}</a></Item>
          <Item t="Support hours">Every day, 9:00 AM – 9:00 PM IST</Item>
        </div>
        <ContactForm variant="contact" />
      </section>
    </>
  );
}
