import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import ContactForm from "@/components/ContactForm";

export const metadata: Metadata = { title: "Become a kitchen partner", description: "Run a home kitchen or restaurant? Partner with Swinzy to reach customers near you." };

const perks = [
  ["Reach nearby customers", "Show up when people search kitchens within 1–10 km."],
  ["Steady subscriptions", "Daily and monthly plans mean predictable orders."],
  ["Dining passes", "Restaurants and cafés can sell 1-day to 1-year passes."],
  ["Secure payments", "Customers pay through Razorpay, so you don't chase money."],
];

export default function Page() {
  return (
    <>
      <PageHero eyebrow="For kitchens & restaurants" title="Cook with Swinzy"><p>Turn your kitchen into a steady business. Tell us about yourself and our team will reach out.</p></PageHero>
      <section className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-[1fr_1.1fr] lg:py-20">
        <div className="space-y-4">
          {perks.map(([t, d]) => (
            <div key={t} className="rounded-2xl bg-cream p-6 ring-1 ring-brand/10">
              <h3 className="text-lg font-bold">{t}</h3>
              <p className="mt-1.5 text-[15px] leading-7 text-muted">{d}</p>
            </div>
          ))}
        </div>
        <ContactForm variant="partner" />
      </section>
    </>
  );
}
