import type { Metadata } from "next";
import Legal from "@/components/Legal";
import { SITE } from "@/lib/site";

export const metadata: Metadata = { title: "Delivery Policy", description: "Delivery areas, timings and responsibilities for Swinzy tiffin orders." };

export default function Page() {
  return (
    <Legal title="Delivery Policy">
      <p>This policy explains how tiffin orders and subscriptions are delivered through {SITE.name}. Dining passes are redeemed at the restaurant and are not delivered.</p>

      <h2>1. Delivery area</h2>
      <p>You can search for kitchens within a range of 1 to 10 km from your delivery location. Each Partner serves its own delivery area, which may be smaller than the range you choose. The app tells you whether your address is within a Partner&apos;s delivery area before you pay.</p>

      <h2>2. Delivery timings</h2>
      <ul>
        <li>Lunch and dinner tiffins are delivered in the time slots shown on the menu. Booking windows and cut-off times are displayed in the app.</li>
        <li>Delivery times are estimates. Traffic, weather, high demand or events outside our control can cause delays.</li>
        <li>For subscriptions, meals are delivered on the days covered by your plan.</li>
      </ul>

      <h2>3. Delivery charges</h2>
      <p>Any delivery fee, platform fee and taxes are shown as separate lines in your bill before payment. Some orders may qualify for free delivery.</p>

      <h2>4. Your responsibilities</h2>
      <ul>
        <li>Enter an accurate address and confirm your pin location on the map.</li>
        <li>Keep your phone reachable. Our delivery partner may call you on arrival.</li>
        <li>Collect your order promptly. If you cannot be reached, the order may be treated as delivered and is not refundable.</li>
      </ul>

      <h2>5. Failed or delayed deliveries</h2>
      <p>If a delivery fails or is significantly delayed because of us or the Partner, you can request a refund or credit under our <a href="/refund-policy">Refund &amp; Cancellation Policy</a>.</p>

      <h2>6. Contact</h2>
      <p>For delivery help, email <a href={`mailto:${SITE.email}`}>{SITE.email}</a>.</p>
    </Legal>
  );
}
