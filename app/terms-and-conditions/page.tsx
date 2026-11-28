import type { Metadata } from "next";
import Legal from "@/components/Legal";
import { SITE } from "@/lib/site";

export const metadata: Metadata = { title: "Terms & Conditions", description: "The terms that apply when you use the Swinzy app and website." };

export default function Page() {
  return (
    <Legal title="Terms & Conditions">
      <p>These Terms &amp; Conditions (&ldquo;Terms&rdquo;) govern your use of the {SITE.name} mobile application and website (the &ldquo;Services&rdquo;) operated by {SITE.legalName}. By creating an account or using the Services, you agree to these Terms.</p>

      <h2>1. About Swinzy</h2>
      <p>{SITE.name} is a technology platform that connects customers with independent home kitchens, tiffin providers and restaurants (&ldquo;Partners&rdquo;) for meal delivery, subscriptions and dining passes. Partners are independent businesses responsible for preparing food and honouring their offers; {SITE.name} facilitates discovery, ordering, payment and support.</p>

      <h2>2. Eligibility and account</h2>
      <ul>
        <li>You must be at least 18 years old and able to enter a binding contract.</li>
        <li>You register with your mobile number and verify with an OTP. Keep your account secure; you are responsible for all activity on it.</li>
        <li>Provide accurate information, including your delivery address and phone number.</li>
      </ul>

      <h2>3. Orders, plans and dining passes</h2>
      <ul>
        <li><b>Tiffin orders:</b> You can order for a single meal or subscribe for a plan (for example 1 day, 1–6 months or 1 year), subject to what a Partner offers. Booking windows and cut-off times are shown in the app.</li>
        <li><b>Meal types:</b> You may choose Regular, Swaminarayan or Jain preparation where offered. Partners are responsible for the preparation style; kitchens may handle common ingredients, so strict allergen or religious guarantees depend on the Partner.</li>
        <li><b>Dining passes:</b> A dining pass entitles you to the number of meals shown for the selected duration, meal type and start date, redeemable at the Partner using the QR code or OTP in the app. Passes are personal and non-transferable unless the app says otherwise.</li>
        <li><b>Acceptance:</b> An order or pass is confirmed once payment succeeds and the app shows confirmation.</li>
      </ul>

      <h2>4. Prices and payments</h2>
      <p>Prices are shown in Indian Rupees and may include taxes and charges such as a platform fee or delivery fee, itemised at checkout. Payments are processed by Razorpay using the methods shown at checkout. By paying, you agree to Razorpay&apos;s terms. We may cancel an order if payment fails or looks fraudulent.</p>

      <h2>5. Cancellations and refunds</h2>
      <p>Cancellations and refunds are governed by our <a href="/refund-policy">Refund &amp; Cancellation Policy</a>, which forms part of these Terms.</p>

      <h2>6. Delivery</h2>
      <p>Delivery is governed by our <a href="/delivery-policy">Delivery Policy</a>. You must be reachable and provide an accurate address and pin location.</p>

      <h2>7. Your responsibilities</h2>
      <ul>
        <li>Do not misuse the Services, attempt to hack, scrape or disrupt them, or use them for unlawful purposes.</li>
        <li>Do not abuse Partners, delivery staff or our team, or submit false complaints or reviews.</li>
        <li>Do not resell, share or misuse dining passes or promotional codes.</li>
      </ul>

      <h2>8. Reviews and content</h2>
      <p>If you post reviews or other content, you grant {SITE.name} a non-exclusive, royalty-free licence to display it in the Services. Content must be honest, lawful and not offensive.</p>

      <p>You can report any review, content or user that violates these Terms from the app (Help &amp; Support) or at <a href={`mailto:${SITE.email}`}>{SITE.email}</a>. We review reports and may remove content or suspend accounts.</p>
      <h2>9. Intellectual property</h2>
      <p>The {SITE.name} name, logo, app and website content are owned by {SITE.legalName} or its licensors and may not be copied or used without written permission.</p>

      <h2>10. Disclaimers and limitation of liability</h2>
      <p>The Services are provided on an &ldquo;as is&rdquo; and &ldquo;as available&rdquo; basis. We do not prepare the food and are not liable for the quality, quantity or safety of food provided by Partners, beyond what the law requires. To the fullest extent permitted by law, {SITE.name}&apos;s total liability for any claim relating to an order is limited to the amount you paid for that order. Nothing in these Terms limits liability that cannot be limited by law.</p>

      <h2>11. Suspension and termination</h2>
      <p>We may suspend or terminate your access if you breach these Terms or misuse the Services. You may stop using the Services and delete your account at any time from the <a href="/delete-account">Delete Account page</a>.</p>

      <h2>11A. Role of Swinzy and Partners</h2>
      <p>{SITE.name} acts as an intermediary platform. Partners are independent businesses responsible for holding all licences and registrations required to prepare and sell food, including FSSAI registration or licence where applicable, and for food quality, hygiene, labelling and accuracy of menus and prices. We are not an employer or agent of any Partner or delivery person.</p>
      <h2>11B. Payments and app stores</h2>
      <p>Meals, subscriptions and dining passes are physical goods and real-world services consumed outside the app. They are paid for through Razorpay and not through Google Play or Apple in-app billing. Google and Apple are not parties to your purchase and have no obligation to provide support or refunds for it.</p>
      <h2>11C. Force majeure and severability</h2>
      <p>We are not liable for delay or failure caused by events beyond our reasonable control, such as severe weather, strikes, curfews, outages or government orders. If any part of these Terms is found unenforceable, the rest remains in effect.</p>
      <h2>12. Changes to the Terms</h2>
      <p>We may update these Terms. Continued use after changes means you accept the updated Terms.</p>

      <h2>13. Governing law and disputes</h2>
      <p>These Terms are governed by the laws of India. Courts at {SITE.city}, Gujarat have exclusive jurisdiction, subject to any mandatory consumer rights you have under applicable law.</p>

      <h2>14. Contact</h2>
      <p>{SITE.legalName}, {SITE.address}<br />Email: <a href={`mailto:${SITE.email}`}>{SITE.email}</a></p>
    </Legal>
  );
}
