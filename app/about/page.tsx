import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import Phone from "@/components/Phone";
import Reveal from "@/components/Reveal";
import { PlayStoreButton } from "@/components/StoreButton";
import { SITE } from "@/lib/site";

export const metadata: Metadata = { title: "About us", description: "Swinzy brings fresh home-cooked tiffin and dining passes to your doorstep." };

const values = [
  ["Ghar jaisa, always", "Food cooked the way it is at home: fresh, simple and made with care."],
  ["Respect for every plate", "Regular, Swaminarayan and Jain meals are first-class choices, not afterthoughts."],
  ["Support local kitchens", "We help home cooks and neighbourhood restaurants reach more customers."],
  ["Honest and secure", "Clear pricing, itemised bills and secure Razorpay payments."],
];

export default function Page() {
  return (
    <>
      <PageHero eyebrow="About us" title="Good food, closer to home">
        <p>{SITE.name} makes it easy to eat well every day, whether it&apos;s a tiffin at your door or a table at a favourite restaurant.</p>
      </PageHero>

      <section className="mx-auto grid max-w-6xl items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:py-24">
        <Reveal>
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Our story</h2>
          <p className="mt-5 text-lg leading-8 text-muted">Finding a reliable tiffin service shouldn&apos;t be hard. {SITE.name} started with a simple idea: connect people who miss home-cooked food with kitchens right in their neighbourhood.</p>
          <p className="mt-4 text-lg leading-8 text-muted">You choose how far to look (1 to 10 km), search by dish or price, pick your plan from a single day to a full year, and choose the meal type your family follows. Prefer eating out? Switch to Dining mode and buy a dining pass.</p>
          <p className="mt-4 text-lg leading-8 text-muted">Based in {SITE.city}, we are building the easiest way to enjoy fresh, affordable daily meals.</p>
        </Reveal>
        <Reveal delay={120} className="mx-auto flex gap-4">
          <div className="w-[46%] max-w-[240px] -rotate-3"><Phone src="home" alt="Swinzy home screen" /></div>
          <div className="mt-12 w-[46%] max-w-[240px] rotate-3"><Phone src="menu" alt="Kitchen menu in Swinzy" /></div>
        </Reveal>
      </section>

      <section className="bg-cream py-16 lg:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <Reveal className="text-center"><h2 className="text-3xl font-bold tracking-tight sm:text-4xl">What we believe in</h2></Reveal>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {values.map(([t, d], i) => (
              <Reveal key={t} delay={i * 90}>
                <div className="h-full rounded-[1.75rem] bg-white p-7 ring-1 ring-brand/10">
                  <span className="text-4xl font-bold text-brand/20">0{i + 1}</span>
                  <h3 className="mt-2 text-lg font-bold">{t}</h3>
                  <p className="mt-2 text-[15px] leading-7 text-muted">{d}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 py-16 text-center sm:px-6 lg:py-24">
        <Image src="/logo.png" alt="" width={64} height={64} className="mx-auto h-16 w-16 rounded-2xl shadow-lg" />
        <h2 className="mt-5 text-3xl font-bold tracking-tight sm:text-4xl">Join the Swinzy family</h2>
        <p className="mx-auto mt-3 max-w-xl text-lg text-muted">Download the app, or tell us about your kitchen and start serving customers near you.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <PlayStoreButton />
          <Link href="/partner" className="rounded-2xl border-2 border-brand px-7 py-3.5 font-bold text-brand transition hover:bg-brand hover:text-white">Become a kitchen partner</Link>
        </div>
      </section>
    </>
  );
}
