import Link from "next/link";
import Image from "next/image";
import Phone from "@/components/Phone";
import Reveal from "@/components/Reveal";
import Faq from "@/components/Faq";
import TiffinScroll from "@/components/TiffinScroll";
import EcosystemShowcase from "@/components/EcosystemShowcase";
import { Arcs } from "@/components/Arcs";
import { PlayStoreButton, AppStoreButton } from "@/components/StoreButton";
import { FAQS } from "@/lib/faqs";
import { SITE } from "@/lib/site";

const d = (ms: number) => ({ ["--d" as string]: `${ms}ms` });

const ticker = ["Fresh home-cooked tiffin", "Dining passes", "Kitchen & restaurant partners", "Swinzy Delivery rider app", "Regular • Swaminarayan • Jain", "1 day to 1 year plans", "Pick your range: 1–10 km", "Secure payments by Razorpay", "Pure Veg kitchens"];

const steps = [
  { n: "01", title: "Choose your kitchen", text: "Set your range from 1 to 10 km or search a dish or price. Browse kitchens near you.", img: "km" },
  { n: "02", title: "Pick your plan & meal type", text: "Order once or subscribe. Choose Regular, Swaminarayan or Jain preparation.", img: "prep" },
  { n: "03", title: "Sit back and enjoy", text: "Pay securely and track everything in the app. Fresh food arrives at your door.", img: "checkout" },
];

const durations = ["1 Day", "1 Month", "2 Months", "3 Months", "4 Months", "5 Months", "6 Months", "1 Year"];

const meals = [
  { name: "Regular", note: "Pure veg", text: "Classic home-style vegetarian meals, cooked fresh every day.", color: "bg-leaf-soft text-leaf" },
  { name: "Swaminarayan", note: "No onion & garlic", text: "Prepared strictly without onion and garlic, following Swaminarayan dietary practice.", color: "bg-amber-50 text-amber-700" },
  { name: "Jain", note: "No onion, garlic or root veg", text: "Prepared without onion, garlic or root vegetables for a fully Jain-friendly meal.", color: "bg-brand-soft text-brand" },
];

const gallery = [
  ["home", "Home"], ["km", "Search by range"], ["menu", "Kitchen menu"], ["prep", "Meal types"], ["dpass", "Dining pass"], ["dhome", "Dining mode"], ["bill", "Cart & bill"], ["checkout", "Checkout"], ["drawer", "Your account"],
];

const trust = [
  { t: "Secure payments", d: "Powered by Razorpay. We never store your card details.", i: "M12 2 4 5v6c0 5 3.400 9.300 8 11 4.600-1.700 8-6 8-11V5l-8-3zm-1.200 14L7 12.200l1.400-1.400 2.400 2.400 4.800-4.800L17 10l-6.200 6z" },
  { t: "Pure Veg kitchens", d: "Wholesome vegetarian meals with Jain and Swaminarayan options.", i: "M17 8C8 10 5.900 16.800 3.800 21.300l1.900.7.9-2c.5.200 1 .3 1.500.3C17 20 20 13 21 3c-1.800 1.900-3.400 3-4 5z" },
  { t: "Search your way", d: "Browse by distance (1–10 km) or search any dish or price.", i: "M15.500 14h-.8l-.3-.3A6.500 6.500 0 1 0 14 15.500l.3.3v.8l5 5 1.500-1.500-5-5zm-6 0a4.500 4.500 0 1 1 0-9 4.500 4.500 0 0 1 0 9z" },
  { t: "Exact delivery pin", d: "Drop a pin on the map so your meal reaches the right spot.", i: "M12 2a7 7 0 0 0-7 7c0 5.300 7 13 7 13s7-7.700 7-13a7 7 0 0 0-7-7zm0 9.500A2.500 2.500 0 1 1 12 6.500a2.500 2.500 0 0 1 0 5z" },
];

export default function Home() {
  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden bg-gradient-to-b from-brand-soft to-white">
        <Arcs className="text-brand/10" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 pb-16 pt-12 sm:px-6 lg:grid-cols-[1.05fr_1fr] lg:gap-8 lg:px-8 lg:pb-24 lg:pt-20">
          <div className="text-center lg:text-left">
            <span className="rise inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-xs font-bold uppercase tracking-wider text-ink ring-1 ring-brand/15 sm:text-sm">
              <span className="relative flex h-2 w-2"><span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-leaf opacity-60" /><span className="relative h-2 w-2 rounded-full bg-leaf" /></span>
              Tiffin • Dining • Subscriptions
            </span>
            <h1 style={d(100)} className="rise mt-6 text-[2.6rem] font-bold leading-[1.08] tracking-tight text-ink sm:text-6xl lg:text-[4.2rem]">
              Ghar jaisa khana,<br />at your <span className="text-brand">doorstep.</span>
            </h1>
            <p style={d(200)} className="rise mx-auto mt-6 max-w-xl text-lg leading-8 text-muted sm:text-xl lg:mx-0">
              Order daily tiffin from home kitchens near you, or grab a dining pass at top restaurants. Pick your range, pick your plan, pick your meal type.
            </p>
            <div style={d(300)} className="rise mt-9 flex flex-wrap items-center justify-center gap-3 lg:justify-start">
              <PlayStoreButton />
              <AppStoreButton />
              <Link href="#how-it-works" className="rounded-xl bg-white px-6 py-4 text-sm font-bold text-ink ring-1 ring-line transition hover:-translate-y-0.5 hover:text-brand hover:ring-brand/30">
                See how it works
              </Link>
            </div>
            <dl style={d(400)} className="rise mx-auto mt-12 grid max-w-lg grid-cols-3 divide-x divide-line rounded-2xl bg-white py-5 ring-1 ring-line lg:mx-0">
              {[["1–10 km", "Search range"], ["3 Apps", "Customer • Partner • Rider"], ["1 day–1 yr", "Plans"]].map(([a, b]) => (
                <div key={b} className="px-3 text-center"><dt className="text-lg font-bold text-ink sm:text-2xl">{a}</dt><dd className="mt-1 text-xs text-muted sm:text-sm">{b}</dd></div>
              ))}
            </dl>
          </div>
          <div style={d(200)} className="rise relative mx-auto h-[460px] w-full max-w-[540px] sm:h-[600px] lg:h-[640px]">
            <div aria-hidden className="absolute inset-x-[8%] bottom-[4%] top-[10%] rounded-[3rem] bg-brand-tint/60" />
            <div className="float-a absolute left-[4%] top-[4%] w-[48%]"><Phone src="home" alt="Swinzy home screen showing today's special tiffin" priority /></div>
            <div className="float-b absolute right-[4%] top-[14%] w-[48%]"><Phone src="dhome" alt="Swinzy dining mode screen" priority /></div>
            <div className="absolute left-0 bottom-[12%] z-10 flex items-center gap-2 rounded-full bg-white px-4 py-2.5 text-xs font-bold text-ink shadow-[0_12px_30px_-12px_rgba(24,31,31,.3)] ring-1 ring-line sm:text-sm"><span className="h-2.5 w-2.5 rounded-full bg-leaf ring-4 ring-leaf/15" />Pure Veg</div>
            <div className="absolute right-0 bottom-[4%] z-10 rounded-2xl bg-white px-4 py-3 shadow-[0_12px_30px_-12px_rgba(24,31,31,.3)] ring-1 ring-line"><p className="text-[11px] text-muted">Search range</p><p className="text-lg font-bold text-brand">10 km</p></div>
          </div>
        </div>
      </section>

      {/* TICKER */}
      <div className="fade-x overflow-hidden border-y border-line py-5" aria-hidden>
        <div className="marquee">
          {[...ticker, ...ticker, ...ticker, ...ticker].map((t, i) => (
            <span key={i} className="mx-5 flex items-center gap-10 whitespace-nowrap text-sm font-medium text-ink/70 sm:text-base">
              {t}<span className="h-1.5 w-1.5 rounded-full bg-brand" />
            </span>
          ))}
        </div>
      </div>

      {/* TIFFIN SCROLL ANIMATION */}
      <TiffinScroll />

      {/* HOW IT WORKS */}
      <section id="how-it-works" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <Heading eyebrow="How it works" title="Fresh food in 3 simple steps" />
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {steps.map((s, i) => (
            <Reveal key={s.n} delay={i * 100}>
              <div className="group flex h-full flex-col overflow-hidden rounded-[20px] bg-white ring-1 ring-line transition duration-300 hover:-translate-y-1 hover:shadow-[0_20px_40px_-20px_rgba(24,31,31,.25)]">
                <div className="h-64 overflow-hidden bg-brand-soft px-10 pt-8 sm:h-72">
                  <Phone src={s.img} alt={s.title} crop className="h-[150%] w-full transition duration-500 group-hover:-translate-y-3" />
                </div>
                <div className="p-6 sm:p-7">
                  <span className="text-sm font-bold text-brand">Step {s.n}</span>
                  <h3 className="mt-2 text-xl font-bold text-ink sm:text-2xl">{s.title}</h3>
                  <p className="mt-2 text-[15px] leading-7 text-muted">{s.text}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" className="py-16 lg:py-24">
        <div className="mx-auto max-w-7xl space-y-16 px-4 sm:px-6 lg:space-y-24 lg:px-8">
          <Heading eyebrow="Services" title="Two ways to enjoy great food" />

          <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
            <Reveal className="flex justify-center gap-4 rounded-[28px] bg-leaf-soft px-6 pt-10 sm:gap-6 sm:px-10">
              <div className="w-[46%] max-w-[240px]"><Phone src="menu" alt="Kitchen menu with dinner tiffin options" /></div>
              <div className="mt-10 w-[46%] max-w-[240px]"><Phone src="cart" alt="Cart with add-on extras" /></div>
            </Reveal>
            <Reveal delay={100}>
              <span className="rounded-full bg-leaf-soft px-4 py-1.5 text-sm font-bold text-leaf">Tiffin mode</span>
              <h3 className="mt-5 text-3xl font-bold tracking-tight text-ink sm:text-4xl">Daily tiffin from home kitchens</h3>
              <p className="mt-4 text-lg leading-8 text-muted">Discover kitchens within your range, check their lunch and dinner menus, add extras like chaas and dahi, and get fresh food delivered to your pin.</p>
              <ul className="mt-6 space-y-3">
                {["Lunch & dinner menus with booking windows", "Add-on extras in one tap", "Order now or subscribe for a plan", "Choose Regular, Swaminarayan or Jain"].map((t) => (
                  <li key={t} className="flex gap-3 text-[15px] font-medium text-body"><Tick />{t}</li>
                ))}
              </ul>
            </Reveal>
          </div>

          <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
            <Reveal className="order-2 min-w-0 lg:order-1">
              <span className="rounded-full bg-brand-soft px-4 py-1.5 text-sm font-bold text-brand">Dining mode</span>
              <h3 className="mt-5 text-3xl font-bold tracking-tight text-ink sm:text-4xl">Dining passes for every day</h3>
              <p className="mt-4 text-lg leading-8 text-muted">Prefer eating out? Switch to Dining mode, find popular restaurants and book a pass. Eat daily, save more with longer passes.</p>
              <ul className="mt-6 space-y-3">
                {["1-day, 1-month, 6-month and 1-year passes", "Lunch, Dinner or Lunch & Dinner", "Active passes with QR code & OTP", "Bookmark your favourite places"].map((t) => (
                  <li key={t} className="flex gap-3 text-[15px] font-medium text-body"><Tick />{t}</li>
                ))}
              </ul>
            </Reveal>
            <Reveal delay={100} className="order-1 flex justify-center gap-4 rounded-[28px] bg-brand-soft px-6 pt-10 sm:gap-6 sm:px-10 lg:order-2">
              <div className="w-[46%] max-w-[240px]"><Phone src="dsw" alt="Switching to dining mode" /></div>
              <div className="mt-10 w-[46%] max-w-[240px]"><Phone src="dpass" alt="Dining pass durations and prices" /></div>
            </Reveal>
          </div>

          <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
            <Reveal className="min-w-0 flex justify-center gap-4 rounded-[28px] bg-surface px-5 pt-8 ring-1 ring-line sm:gap-6 sm:px-10 sm:pt-10">
              <div className="w-[46%] max-w-[240px]"><Phone src="partner-dashboard" alt="Swinzy Partner dashboard with earnings and today's meal summary" /></div>
              <div className="mt-8 w-[46%] max-w-[240px] sm:mt-10"><Phone src="partner-orders" alt="Swinzy Partner live order queue" /></div>
            </Reveal>
            <Reveal delay={100} className="min-w-0">
              <span className="rounded-full bg-brand-soft px-4 py-1.5 text-sm font-bold text-brand">Kitchen, Restaurant &amp; Dining Partner App</span>
              <h3 className="mt-5 text-3xl font-bold tracking-tight text-ink sm:text-4xl">Built for kitchens &amp; dining venues</h3>
              <p className="mt-4 text-lg leading-8 text-muted">Manage daily tiffin subscriptions, restaurant menus, and live customer orders from one partner dashboard. Go ON DUTY, publish Lunch &amp; Dinner dishes with offers, and track every rupee earned.</p>
              <ul className="mt-6 space-y-3">
                {[
                  "Live earnings, active subscriptions & Today's Meal Summary",
                  "Live Order Queue for incoming Requests & Running orders",
                  "Menu builder with Safe Pickup, Home Delivery & Subscriptions",
                  "Master Catalog extras (Dahi, Chaas) & Verified Documents",
                ].map((t) => (
                  <li key={t} className="flex gap-3 text-[15px] font-medium text-body"><Tick />{t}</li>
                ))}
              </ul>
              <div className="mt-7">
                <Link href="/partner" className="inline-flex items-center gap-2 rounded-xl bg-ink px-6 py-3.5 text-sm font-bold text-white transition hover:bg-black">
                  Explore Partner App &amp; Apply <span aria-hidden>→</span>
                </Link>
              </div>
            </Reveal>
          </div>

          <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
            <Reveal className="order-2 min-w-0 lg:order-1">
              <span className="rounded-full bg-amber-50 px-4 py-1.5 text-sm font-bold text-amber-700">Swinzy Delivery Partner App</span>
              <h3 className="mt-5 text-3xl font-bold tracking-tight text-ink sm:text-4xl">Fast, GPS-sorted tiffin deliveries</h3>
              <p className="mt-4 text-lg leading-8 text-muted">Our dedicated Rider &amp; Partner App keeps every lunch and dinner dispatch moving on time. Tap START DUTY to go live and receive orders sorted by your nearest GPS route.</p>
              <ul className="mt-6 space-y-3">
                {[
                  "One-tap START DUTY with live Active, Out & Done shift counts",
                  "Auto-appears when kitchens mark orders 'Out for Delivery'",
                  "Nearest GPS route sorting for faster multi-stop tiffin runs",
                  "Verified rider & kitchen profile with Today's Deliveries log",
                ].map((t) => (
                  <li key={t} className="flex gap-3 text-[15px] font-medium text-body"><Tick />{t}</li>
                ))}
              </ul>
              <div className="mt-7">
                <Link href="/partner#delivery-partner" className="inline-flex items-center gap-2 rounded-xl bg-ink px-6 py-3.5 text-sm font-bold text-white transition hover:bg-black">
                  Explore Delivery Partner App <span aria-hidden>→</span>
                </Link>
              </div>
            </Reveal>
            <Reveal delay={100} className="order-1 min-w-0 flex justify-center gap-4 rounded-[28px] bg-amber-50/70 px-5 pt-8 ring-1 ring-amber-200/60 sm:gap-6 sm:px-10 sm:pt-10 lg:order-2">
              <div className="w-[46%] max-w-[240px]"><Phone src="delivery-home" alt="Swinzy Delivery active queue sorted by GPS route" /></div>
              <div className="mt-8 w-[46%] max-w-[240px] sm:mt-10"><Phone src="delivery-profile" alt="Swinzy Delivery partner profile and today's deliveries" /></div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 3-SIDE ECOSYSTEM EXPLORER */}
      <section id="ecosystem" className="bg-surface py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Heading
            eyebrow="3-Side Platform"
            title="One connected ecosystem, three dedicated apps"
            sub="Explore how Customers, Kitchen & Dining Partners, and Delivery Partners work together seamlessly across every meal."
          />
          <EcosystemShowcase initialSide="partner" />
        </div>
      </section>

      {/* PLANS */}
      <section id="plans" className="bg-cream py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Heading eyebrow="Plans & meal types" title="Your routine, your plan, your food" sub="Book a single day or subscribe for as long as you like, with a preparation style that fits your family." />
          <Reveal className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {durations.map((x, i) => (
              <div key={x} className={`rounded-2xl px-4 py-5 text-center text-base font-bold transition duration-200 hover:-translate-y-0.5 sm:text-lg ${i === 1 ? "bg-brand text-white" : "bg-white text-ink ring-1 ring-line hover:text-brand hover:ring-brand/30"}`}>{x}</div>
            ))}
          </Reveal>
          <div className="mt-6 grid gap-5 md:grid-cols-3">
            {meals.map((m, i) => (
              <Reveal key={m.name} delay={i * 100}>
                <div className="h-full rounded-[20px] bg-white p-7 shadow-[inset_0_0_0_2px_rgba(238,27,63,.12)] transition duration-300 hover:-translate-y-1 hover:shadow-[inset_0_0_0_2px_rgba(238,27,63,.35)]">
                  <span className={`rounded-full px-3 py-1 text-xs font-bold ${m.color}`}>{m.note}</span>
                  <h3 className="mt-4 text-2xl font-bold text-ink">{m.name}</h3>
                  <p className="mt-2 text-[15px] leading-7 text-muted">{m.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* GALLERY */}
      <section className="overflow-hidden py-16 lg:py-24">
        <Heading eyebrow="Inside the app" title="Simple. Clean. Delicious." />
        <div className="no-scrollbar mt-12 flex snap-x gap-5 overflow-x-auto px-6 pb-8 pt-2 lg:justify-center">
          {gallery.map(([s, label]) => (
            <figure key={s} className="group w-[200px] shrink-0 snap-center sm:w-[220px]">
              <div className="rounded-[2.6rem] bg-brand-soft p-3 transition duration-300 group-hover:-translate-y-2 group-hover:bg-brand-tint">
                <Phone src={s} alt={`Swinzy app – ${label}`} />
              </div>
              <figcaption className="mt-4 text-center text-sm font-medium text-body">{label}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* TRUST */}
      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8 lg:pb-24">
        <Heading eyebrow="Why Swinzy" title="Built for everyday trust" />
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {trust.map((t, i) => (
            <Reveal key={t.t} delay={i * 80}>
              <div className="group h-full rounded-[20px] bg-surface p-7 transition duration-300 hover:-translate-y-1 hover:bg-brand-soft">
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-white text-brand ring-1 ring-line transition group-hover:bg-brand group-hover:text-white group-hover:ring-brand"><svg viewBox="0 0 24 24" className="h-6 w-6 fill-current" aria-hidden><path d={t.i} /></svg></span>
                <h3 className="mt-5 text-lg font-bold text-ink">{t.t}</h3>
                <p className="mt-2 text-[15px] leading-7 text-muted">{t.d}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-surface py-16 lg:py-24">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <Heading eyebrow="FAQ" title="Questions? Answers." />
          <div className="mt-10"><Faq items={FAQS.slice(0, 6)} /></div>
          <p className="mt-8 text-center"><Link href="/faq" className="font-bold text-brand underline underline-offset-4 hover:text-brand-deep">See all FAQs →</Link></p>
        </div>
      </section>

      {/* CTA */}
      <section className="px-4 py-16 sm:px-6 lg:py-24">
        <Reveal className="relative mx-auto max-w-6xl overflow-hidden rounded-[28px] bg-brand px-6 py-14 text-center text-white sm:px-12 sm:py-20">
          <Arcs className="text-white/15" />
          <div className="relative">
            <Image src="/logo.png" alt="" width={72} height={72} className="mx-auto h-[72px] w-[72px] rounded-2xl ring-4 ring-white/25" />
            <h2 className="mx-auto mt-6 max-w-2xl text-3xl font-bold tracking-tight sm:text-5xl">Hungry? Your next meal is a tap away.</h2>
            <p className="mx-auto mt-4 max-w-xl text-lg text-white/90">Download Swinzy and discover tiffin and dining near you.</p>
            <div className="mt-9 flex flex-wrap justify-center gap-3"><PlayStoreButton dark={false} /><AppStoreButton /></div>
            <p className="mt-6 text-sm text-white/80">{SITE.tagline}</p>
          </div>
        </Reveal>
      </section>
    </>
  );
}

function Heading({ eyebrow, title, sub }: { eyebrow: string; title: string; sub?: string }) {
  return (
    <Reveal className="mx-auto max-w-2xl px-4 text-center">
      <p className="text-sm font-bold uppercase tracking-widest text-brand">{eyebrow}</p>
      <h2 className="mt-3 text-3xl font-bold tracking-tight text-ink sm:text-5xl">{title}</h2>
      {sub && <p className="mt-4 text-lg text-muted">{sub}</p>}
    </Reveal>
  );
}

function Tick() {
  return (
    <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-leaf-soft text-leaf">
      <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12.500l4.500 4.500L19 7.500" /></svg>
    </span>
  );
}
