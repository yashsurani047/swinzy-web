import type { Metadata } from "next";
import Legal from "@/components/Legal";
import { SITE } from "@/lib/site";

export const metadata: Metadata = { title: "Refund & Cancellation Policy", description: "How cancellations and refunds work for tiffin orders, subscriptions and dining passes on Swinzy." };

export default function Page() {
  return (
    <Legal title="Refund & Cancellation Policy">
      <p>We want you to enjoy every meal. This policy explains when you can cancel and how refunds are handled for tiffin orders, subscriptions and dining passes bought on {SITE.name}.</p>

      <h2>1. Tiffin orders (single meal)</h2>
      <ul>
        <li>You can cancel before the Partner starts preparing your meal or before the booking window closes, whichever is earlier. The app shows the time left (for example &ldquo;Closes in 03h 20m&rdquo;).</li>
        <li>Once preparation has started or the meal is out for delivery, the order cannot be cancelled.</li>
        <li>If we or the Partner cancel an order, you receive a full refund.</li>
      </ul>

      <h2>2. Tiffin subscriptions</h2>
      <ul>
        <li>You may cancel a subscription before its start date for a full refund of the plan amount.</li>
        <li>After a subscription has started, the refund (if any) is the value of unused days, calculated at the per-day rate, minus any discount benefit already availed. Days already delivered or skipped after the cut-off time are not refundable.</li>
        <li>If a Partner stops service during your plan, you receive a refund for the undelivered days.</li>
      </ul>

      <h2>3. Dining passes</h2>
      <ul>
        <li>A pass can be cancelled before its start date for a full refund.</li>
        <li>After the start date, unused meals may be refunded at the per-meal rate (pass price divided by total meals) minus any discount benefit already availed, unless the Partner&apos;s pass terms in the app say otherwise.</li>
        <li>Expired passes and meals already redeemed are not refundable.</li>
      </ul>

      <h2>4. Quality or wrong-order issues</h2>
      <p>If your meal is missing, wrong, spoiled or not as described, report it through the app or at <a href={`mailto:${SITE.email}`}>{SITE.email}</a> within <b>2 hours of delivery</b> with photos where possible. After review, we may offer a replacement, credit or refund.</p>

      <h2>5. How refunds are paid</h2>
      <table>
        <thead><tr><th>Payment method</th><th>Refund to</th><th>Typical time</th></tr></thead>
        <tbody>
          <tr><td>UPI, cards, net banking, wallets</td><td>Original payment method via Razorpay</td><td>5–7 working days after approval</td></tr>
          <tr><td>Swinzy credit (if offered)</td><td>Swinzy account</td><td>Instant</td></tr>
        </tbody>
      </table>
      <p>Bank processing times can vary. Platform and delivery fees are refunded when the cancellation is caused by us or a Partner.</p>

      <h2>6. Non-refundable cases</h2>
      <ul>
        <li>Customer unavailable, wrong address or unreachable phone at delivery.</li>
        <li>Change of mind after preparation has started.</li>
        <li>Misuse, fraud or breach of our <a href="/terms-and-conditions">Terms</a>.</li>
      </ul>

      <h2>7. Contact</h2>
      <p>Need help? Email <a href={`mailto:${SITE.email}`}>{SITE.email}</a>.</p>
    </Legal>
  );
}
