import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import ContactForm from "@/components/ContactForm";
import Phone from "@/components/Phone";
import Reveal from "@/components/Reveal";
import EcosystemShowcase from "@/components/EcosystemShowcase";
import { DELIVERY_SCREENS, PARTNER_SCREENS } from "@/lib/ecosystem";

export const metadata: Metadata = {
  title: "Partners – Kitchens, Dining & Delivery",
  description:
    "Partner with Swinzy as a home kitchen, restaurant & dining venue, or delivery rider. Explore the Swinzy Partner and Swinzy Delivery apps.",
};

const partnerCapabilities = [
  {
    title: "Live Earnings & Production Dashboard",
    detail:
      "Track all-time and today's revenue, active meal plans, paused subscriptions, and Lunch/Dinner production completion with a single ON DUTY switch.",
  },
  {
    title: "Live Order Queue & Instant Alerts",
    detail:
      "Switch between incoming Requests and Running orders (#ORD), see Preparing status and totals, and receive real-time push alerts.",
  },
  {
    title: "My Food List & Smart Pricing",
    detail:
      "Organize All, Lunch, and Dinner dishes with verified badges, customer ratings, offer prices, and discount tags (e.g. SAVE ₹20 / % OFF).",
  },
  {
    title: "Flexible Service & Subscription Options",
    detail:
      "Enable Safe Pickup, Home Delivery, or Allow Subscription per dish, and attach Master Catalog extras like Curd (Dahi) or Masala Chaas.",
  },
  {
    title: "Dining Passes for Restaurants",
    detail:
      "Sell 1-day to 1-year Lunch and Dinner passes to local diners with built-in QR code and OTP pass verification.",
  },
  {
    title: "Verified Profile & Document Checks",
    detail:
      "Complete KYC and kitchen document verification, manage your Daily Meal Schedule, Address Book, Reviews, and Earnings from the drawer.",
  },
];

const deliveryCapabilities = [
  {
    title: "One-Tap START DUTY Control",
    detail:
      "Start or pause your shift anytime with live header pills showing Active, Out for Delivery, and Done order counts.",
  },
  {
    title: "Auto-Dispatch from Kitchens",
    detail:
      "The moment a kitchen marks an order 'Out for Delivery', it lands automatically in your Active queue with zero manual claims.",
  },
  {
    title: "Nearest GPS Route Sorting",
    detail:
      "Active tiffins and meals are automatically ordered by your nearest GPS route so Lunch and Dinner runs finish faster.",
  },
  {
    title: "Kitchen-Linked Rider Profile",
    detail:
      "Access Active and Delivered tabs, verify your Swinzy Partner Account details, service area, and Today's Deliveries.",
  },
];

const onboardingTracks = [
  {
    badge: "Home Kitchens & Tiffin Services",
    title: "Cook & sell daily subscriptions",
    text: "Reach customers within 1–10 km looking for Regular, Swaminarayan, and Jain meals with Razorpay payouts.",
  },
  {
    badge: "Restaurants & Dining Partners",
    title: "Offer daily & monthly dining passes",
    text: "Turn walk-in seats into recurring regulars with 1-day, 1-month, 6-month, and 1-year Lunch & Dinner passes.",
  },
  {
    badge: "Delivery Partners & Riders",
    title: "Deliver on GPS-sorted local routes",
    text: "Use the Swinzy Delivery app to go on duty and deliver freshly packed tiffins across your neighbourhood.",
  },
];

export default function Page() {
  return (
    <>
      <PageHero eyebrow="3-Side Partner Ecosystem" title="Grow with Swinzy">
        <p>
          Whether you run a home kitchen, a restaurant offering dining passes, or deliver meals on the road, Swinzy gives every partner a dedicated app.
        </p>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <Link
            href="#kitchen-partner"
            className="rounded-xl bg-brand px-5 py-3 text-sm font-bold text-white transition hover:bg-brand-deep"
          >
            Kitchen &amp; Dining App
          </Link>
          <Link
            href="#delivery-partner"
            className="rounded-xl bg-white px-5 py-3 text-sm font-bold text-ink ring-1 ring-line transition hover:text-brand hover:ring-brand/30"
          >
            Delivery Partner App
          </Link>
          <Link
            href="#apply"
            className="rounded-xl bg-ink px-5 py-3 text-sm font-bold text-white transition hover:bg-black"
          >
            Apply Now
          </Link>
        </div>
      </PageHero>

      {/* INTERACTIVE 3-SIDE APP COMPARISON */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-bold uppercase tracking-widest text-brand">How all 3 sides connect</p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
            Customer • Kitchen &amp; Dining • Delivery
          </h2>
          <p className="mt-3 text-base leading-7 text-muted">
            Switch between all three Swinzy apps to see every screen and workflow from order placement to kitchen prep and doorstep delivery.
          </p>
        </Reveal>
        <EcosystemShowcase initialSide="partner" />
      </section>

      {/* KITCHEN, RESTAURANT & DINING PARTNER SECTION */}
      <section id="kitchen-partner" className="bg-surface py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="max-w-3xl">
            <span className="rounded-full bg-leaf-soft px-4 py-1.5 text-sm font-bold text-leaf">
              Swinzy Partner App
            </span>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-ink sm:text-5xl">
              Kitchen, Restaurant &amp; Dining Partner App
            </h2>
            <p className="mt-4 text-lg leading-8 text-muted">
              Every tool a tiffin kitchen or dining restaurant needs — from managing Lunch &amp; Dinner menus and add-ons to tracking live earnings, subscriptions, and order queues.
            </p>
          </Reveal>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {partnerCapabilities.map((item, i) => (
              <Reveal key={item.title} delay={i * 60}>
                <div className="h-full rounded-2xl bg-white p-6 ring-1 ring-line">
                  <h3 className="text-lg font-bold text-ink">{item.title}</h3>
                  <p className="mt-2 text-[15px] leading-7 text-muted">{item.detail}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="mt-12 overflow-hidden rounded-[28px] bg-white p-5 ring-1 ring-line sm:p-8">
            <div className="mb-6 flex flex-wrap items-center justify-between gap-2">
              <div>
                <h3 className="text-xl font-bold text-ink">Inside Swinzy Partner App</h3>
                <p className="text-sm text-muted">All 7 live screens from dashboard and menu builder to live order queue and verification</p>
              </div>
              <span className="rounded-full bg-leaf-soft px-3.5 py-1 text-xs font-bold text-leaf">
                {PARTNER_SCREENS.length} Screens
              </span>
            </div>
            <div className="no-scrollbar flex snap-x gap-4 overflow-x-auto pb-3 pt-1 lg:grid lg:grid-cols-4 lg:gap-6 lg:overflow-visible lg:pb-0">
              {PARTNER_SCREENS.map((screen) => (
                <figure key={screen.src} className="w-[195px] shrink-0 snap-center sm:w-[215px] lg:w-auto lg:shrink">
                  <div className="rounded-[2.2rem] bg-leaf-soft p-2.5 sm:rounded-[2.4rem]">
                    <Phone src={screen.src} alt={`Swinzy Partner – ${screen.label}`} />
                  </div>
                  <figcaption className="mt-3 px-1">
                    <p className="text-sm font-bold text-ink">{screen.label}</p>
                    <p className="mt-1 text-xs leading-5 text-muted">{screen.caption}</p>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* DELIVERY PARTNER SECTION */}
      <section id="delivery-partner" className="py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-[1fr_1.15fr] lg:gap-12">
            <Reveal className="min-w-0">
              <span className="rounded-full bg-amber-50 px-4 py-1.5 text-sm font-bold text-amber-700">
                Swinzy Delivery — Rider &amp; Partner App
              </span>
              <h2 className="mt-4 text-3xl font-bold tracking-tight text-ink sm:text-5xl">
                Built for fast, reliable tiffin delivery
              </h2>
              <p className="mt-4 text-lg leading-8 text-muted">
                When kitchens mark orders &ldquo;Out for Delivery&rdquo;, riders get them automatically in their Active tab—sorted by the nearest GPS route for punctual meal handoffs.
              </p>

              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                {deliveryCapabilities.map((item) => (
                  <div key={item.title} className="min-w-0 rounded-2xl bg-surface p-5 ring-1 ring-line">
                    <h3 className="text-base font-bold text-ink">{item.title}</h3>
                    <p className="mt-1.5 text-sm leading-6 text-muted">{item.detail}</p>
                  </div>
                ))}
              </div>
            </Reveal>

            <Reveal delay={100} className="min-w-0 overflow-hidden rounded-[28px] bg-amber-50/70 p-5 ring-1 ring-amber-200/60 sm:p-8">
              <div className="mb-4 flex items-center justify-between gap-2">
                <h3 className="text-lg font-bold text-ink">Swinzy Delivery App Screens</h3>
                <span className="shrink-0 rounded-full bg-white px-3 py-1 text-xs font-bold text-amber-700 ring-1 ring-amber-200">
                  {DELIVERY_SCREENS.length} Screens
                </span>
              </div>
              <div className="no-scrollbar flex snap-x gap-4 overflow-x-auto pb-2 sm:grid sm:grid-cols-3 sm:gap-5 sm:overflow-visible sm:pb-0">
                {DELIVERY_SCREENS.map((screen) => (
                  <figure key={screen.src} className="w-[190px] shrink-0 snap-center sm:w-auto sm:shrink">
                    <Phone src={screen.src} alt={`Swinzy Delivery – ${screen.label}`} />
                    <figcaption className="mt-3 px-1">
                      <p className="text-sm font-bold text-ink">{screen.label}</p>
                      <p className="mt-0.5 text-xs leading-5 text-muted">{screen.caption}</p>
                    </figcaption>
                  </figure>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* APPLICATION FORM */}
      <section id="apply" className="bg-cream py-16 lg:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <Reveal className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-bold uppercase tracking-widest text-brand">Onboard with us</p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
              Apply as a Kitchen, Restaurant or Delivery Partner
            </h2>
            <p className="mt-3 text-base leading-7 text-muted">
              Choose your partner type below and share a few details—our onboarding team will connect with you shortly.
            </p>
          </Reveal>

          <div className="mt-12 grid gap-10 lg:grid-cols-[1fr_1.1fr]">
            <div className="space-y-4">
              {onboardingTracks.map((track) => (
                <div key={track.badge} className="rounded-2xl bg-white p-6 ring-1 ring-brand/10">
                  <span className="text-xs font-bold uppercase tracking-wider text-brand">{track.badge}</span>
                  <h3 className="mt-2 text-lg font-bold text-ink">{track.title}</h3>
                  <p className="mt-1.5 text-[15px] leading-7 text-muted">{track.text}</p>
                </div>
              ))}
            </div>
            <ContactForm variant="partner" />
          </div>
        </div>
      </section>
    </>
  );
}
