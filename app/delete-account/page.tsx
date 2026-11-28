import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import ContactForm from "@/components/ContactForm";
import { SITE } from "@/lib/site";

export const metadata: Metadata = { title: "Delete your account", description: "Request deletion of your Swinzy account and associated personal data." };

export default function Page() {
  return (
    <>
      <PageHero eyebrow="Account" title="Delete your Swinzy account"><p>Request deletion of your account and personal data. We&apos;re sorry to see you go.</p></PageHero>
      <section className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-[1.1fr_1fr] lg:py-20">
        <div className="prose-legal">
          <p>This page lets you request deletion of your <b>{SITE.name}</b> account (app by {SITE.legalName}) and the personal data linked to it, without needing to open the app. You can also delete it in the app under <b>Profile Details &rarr; Delete account</b>.</p>
          <h2>How it works</h2>
          <ul>
            <li>Fill in the form with the <b>mobile number registered</b> to your {SITE.name} account.</li>
            <li>We verify that the request is from you (we may call or send an OTP to that number).</li>
            <li>We delete your account within <b>30 days</b> and confirm by email.</li>
          </ul>
          <p>You can also email <a href={`mailto:${SITE.email}`}>{SITE.email}</a> from your registered email address with the subject &ldquo;Delete my account&rdquo;.</p>
          <h2>What gets deleted</h2>
          <ul>
            <li>Your profile (name, phone number, email, photo)</li>
            <li>Saved addresses and favourites</li>
            <li>Notification tokens and app preferences</li>
            <li>Reviews and bookmarks linked to your account, and support messages (apart from those we must keep for open disputes)</li>
          </ul>
          <h2>What we may keep</h2>
          <ul>
            <li>Order, invoice and payment records are kept for up to 8 years in line with Indian tax and accounting laws, and are kept apart from your profile.</li>
            <li>Information needed to resolve open disputes, prevent fraud or comply with legal obligations. This is retained only for the legally required period, then deleted.</li>
          </ul>
          <p>Want to remove only some data (for example saved addresses) and keep your account? Mention it in the form or email us and we will do that instead.</p>
          <h2>Before you delete</h2>
          <ul>
            <li>Active subscriptions and dining passes will end. Refunds follow our <a href="/refund-policy">Refund &amp; Cancellation Policy</a>.</li>
            <li>Deletion is permanent and cannot be undone.</li>
          </ul>
        </div>
        <ContactForm variant="delete" />
      </section>
    </>
  );
}
