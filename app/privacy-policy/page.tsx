import type { Metadata } from "next";
import Legal from "@/components/Legal";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How Swinzy collects, uses, shares, stores and protects your personal data, your choices, and how to delete your account and data.",
};

const Y = "Yes";
const N = "No";

export default function Page() {
  return (
    <Legal title="Privacy Policy">
      <p>
        This Privacy Policy explains how {SITE.legalName} (&ldquo;{SITE.name}&rdquo;, &ldquo;we&rdquo;, &ldquo;us&rdquo;, &ldquo;our&rdquo;) collects, uses, shares, stores and protects your personal data when you use the {SITE.name} mobile application for Android and iOS and this website (together, the &ldquo;Services&rdquo;). {SITE.name} lets you order tiffin from nearby home kitchens, subscribe to meal plans and buy dining passes at partner restaurants.
      </p>
      <p>
        It is published in line with the Information Technology Act, 2000, the Information Technology (Reasonable Security Practices and Procedures and Sensitive Personal Data or Information) Rules, 2011, the Digital Personal Data Protection Act, 2023 (&ldquo;DPDP Act&rdquo;) and the Google Play User Data policy. By using the Services you agree to this Policy. If you do not agree, please do not use the Services.
      </p>

      <div className="my-6 rounded-2xl bg-brand-soft p-5 text-[15px] leading-7 text-ink">
        <p style={{ margin: 0 }}><b>In short:</b> we collect only what we need to run your orders (your name, phone number, delivery address and location). We do <b>not sell</b> your personal data and we do not show third-party advertising. Card and UPI details are handled by Razorpay and are never stored on our servers. You can delete your account and data at any time on our <a href="/delete-account">Delete Account page</a>.</p>
      </div>

      <h2>1. Who is responsible for your data</h2>
      <p>{SITE.legalName}, {SITE.address}, is the data fiduciary / controller for the personal data processed through the Services. Contact details are in Section 15.</p>

      <h2>2. Information we collect</h2>
      <h3>a) Information you give us</h3>
      <ul>
        <li><b>Account details:</b> name, mobile number (verified by OTP), email address (optional) and profile photo (optional).</li>
        <li><b>Delivery details:</b> saved addresses, landmarks, map pin and delivery instructions.</li>
        <li><b>Order details:</b> items, meal type (Regular, Swaminarayan or Jain), subscriptions, dining passes, cooking instructions, favourites, bookmarks and order history. Meal-type choices may reflect dietary or religious practice; we use them only to fulfil your order.</li>
        <li><b>Support and forms:</b> messages and details you send through the app, email, or the contact, partner and delete-account forms on our website.</li>
        <li><b>Reviews:</b> ratings and comments you choose to post.</li>
      </ul>
      <h3>b) Information collected automatically</h3>
      <ul>
        <li><b>Location:</b> your approximate or precise location, only when you allow it (see Section 5).</li>
        <li><b>Device and app data:</b> device model, operating system and version, app version, language, IP address, device and notification identifiers, crash logs and performance diagnostics.</li>
        <li><b>Usage data:</b> screens viewed, searches (for example a dish name or price), range you choose (1–10 km), and actions such as adding to cart.</li>
        <li><b>Website data:</b> basic server logs and essential cookies (see Section 12).</li>
      </ul>
      <h3>c) Payment information</h3>
      <p>Payments are processed by <b>Razorpay</b>. Your card, UPI, net banking or wallet details are entered on Razorpay&apos;s secure interface and are <b>not stored on our servers</b>. We receive only the payment status, transaction ID, amount, and method type needed for orders and refunds.</p>
      <h3>d) What we do not collect</h3>
      <p>We do not collect your contacts, SMS or call logs, files, or background location. We do not knowingly collect biometric or health data, and we do not collect government ID numbers through the app.</p>

      <h2>3. Why we use your information</h2>
      <table>
        <thead><tr><th>Purpose</th><th>Data used</th></tr></thead>
        <tbody>
          <tr><td>Create your account, log you in and keep it secure (OTP)</td><td>Name, phone, email, device identifiers</td></tr>
          <tr><td>Show kitchens and restaurants in your range and set delivery</td><td>Location, addresses, search and range</td></tr>
          <tr><td>Process orders, subscriptions and dining passes</td><td>Order details, meal type, address, payment status</td></tr>
          <tr><td>Take payments, issue refunds, prevent fraud and misuse</td><td>Payment status and IDs, device and IP data</td></tr>
          <tr><td>Send order updates, pass reminders and service messages</td><td>Phone, email, notification token</td></tr>
          <tr><td>Customer support and dispute resolution</td><td>Account, order and message data</td></tr>
          <tr><td>Improve and debug the Services, measure performance</td><td>Usage data, diagnostics, crash logs</td></tr>
          <tr><td>Comply with law, tax and accounting duties</td><td>Order and transaction records</td></tr>
        </tbody>
      </table>
      <p>Under the DPDP Act we process personal data on the basis of your consent and for certain legitimate uses (for example, providing a service you requested or complying with law). You may withdraw consent at any time; this will not affect processing done earlier, but we may not be able to provide some features.</p>

      <h2>4. Who we share information with</h2>
      <p>We do <b>not sell</b> your personal data and we do not share it for third-party advertising. We share it only as follows:</p>
      <table>
        <thead><tr><th>Recipient</th><th>What and why</th></tr></thead>
        <tbody>
          <tr><td>Home kitchens and restaurants (&ldquo;Partners&rdquo;)</td><td>Your name, order details, meal type, cooking instructions and delivery or pass details so they can prepare and serve your order.</td></tr>
          <tr><td>Delivery partners</td><td>Your name, phone number, delivery address and map pin for the order.</td></tr>
          <tr><td>Razorpay</td><td>Payment details you enter at checkout, to process payments and refunds. See Razorpay&apos;s privacy policy.</td></tr>
          <tr><td>Service providers acting on our behalf</td><td>Cloud hosting and storage, SMS/OTP and email delivery, push notifications, maps and geocoding (such as Google Maps), voice-to-text where you use voice search, and analytics and crash reporting. They may use data only to provide their service to us and under confidentiality and security obligations.</td></tr>
          <tr><td>Authorities and professional advisers</td><td>When required by law, court order or government request, or to protect rights, safety and prevent fraud.</td></tr>
          <tr><td>Business transfers</td><td>If we merge with or are acquired by another company, your data may transfer to it, subject to this Policy.</td></tr>
        </tbody>
      </table>

      <h2>5. Location data and other app permissions</h2>
      <p><b>Location disclosure.</b> {SITE.name} collects your location data when the app is open and in use (&ldquo;foreground&rdquo;) to show kitchens within your chosen range (1–10 km), to place your delivery pin on the map, and to check that your address is within a Partner&apos;s delivery area. We do <b>not</b> collect location in the background. Before asking for the location permission, the app explains why it is needed. You can decline; you can then enter or search an address manually where the app allows.</p>
      <table>
        <thead><tr><th>Permission</th><th>Why we ask</th><th>Required?</th></tr></thead>
        <tbody>
          <tr><td>Location (approximate / precise, while using the app)</td><td>Find nearby kitchens, set your delivery pin</td><td>Optional</td></tr>
          <tr><td>Notifications</td><td>Order status, subscription and dining pass reminders</td><td>Optional</td></tr>
          <tr><td>Camera / photos</td><td>Only if you add a profile photo</td><td>Optional</td></tr>
          <tr><td>Microphone / speech recognition</td><td>Only if you use voice search</td><td>Optional</td></tr>
          <tr><td>Internet access</td><td>To use the Services</td><td>Required</td></tr>
        </tbody>
      </table>
      <p>You can change or withdraw any permission at any time in your device settings.</p>

      <h2 id="data-safety">6. Data safety summary</h2>
      <p>This table summarises the data types the app handles, in the categories used by Google Play&apos;s Data safety section.</p>
      <div className="overflow-x-auto">
        <table>
          <thead><tr><th>Data type</th><th>Collected</th><th>Shared</th><th>Optional</th><th>Used for</th></tr></thead>
          <tbody>
            <tr><td>Approximate &amp; precise location</td><td>{Y}</td><td>{Y} (delivery partners, maps provider)</td><td>{Y}</td><td>App functionality</td></tr>
            <tr><td>Name, phone number, email</td><td>{Y}</td><td>{Y} (Partners, delivery partners)</td><td>Email optional</td><td>Account, app functionality, communications</td></tr>
            <tr><td>Address</td><td>{Y}</td><td>{Y} (Partners, delivery partners)</td><td>{N}</td><td>Delivery</td></tr>
            <tr><td>Purchase history</td><td>{Y}</td><td>{Y} (Partners)</td><td>{N}</td><td>Orders, support, legal records</td></tr>
            <tr><td>Payment information</td><td>Handled by Razorpay</td><td>{Y} (Razorpay)</td><td>{N}</td><td>Payments, refunds, fraud prevention</td></tr>
            <tr><td>Photos (profile picture)</td><td>{Y}</td><td>{N}</td><td>{Y}</td><td>Personalisation</td></tr>
            <tr><td>Voice / audio (voice search)</td><td>Processed to convert speech to text</td><td>{N}</td><td>{Y}</td><td>App functionality</td></tr>
            <tr><td>Search and in-app activity</td><td>{Y}</td><td>{N}</td><td>{N}</td><td>App functionality, analytics</td></tr>
            <tr><td>Support messages</td><td>{Y}</td><td>{N}</td><td>{Y}</td><td>Customer support</td></tr>
            <tr><td>Crash logs and diagnostics</td><td>{Y}</td><td>{Y} (service providers)</td><td>{N}</td><td>Stability, analytics</td></tr>
            <tr><td>Device or other IDs</td><td>{Y}</td><td>{Y} (service providers)</td><td>{N}</td><td>Notifications, fraud prevention, analytics</td></tr>
          </tbody>
        </table>
      </div>
      <p>Data is encrypted in transit (HTTPS/TLS). You can request deletion of your data (see Section 9). We do not sell data and do not use data for third-party advertising.</p>

      <h2>7. How long we keep your data</h2>
      <table>
        <thead><tr><th>Data</th><th>Retention</th></tr></thead>
        <tbody>
          <tr><td>Account profile, addresses, favourites, preferences</td><td>While your account is active; deleted within 30 days of a verified deletion request.</td></tr>
          <tr><td>Order, invoice and payment records</td><td>Up to 8 years after the transaction, as required by Indian tax and accounting laws, then deleted. After account deletion these are kept without profile details where possible.</td></tr>
          <tr><td>Support conversations</td><td>Up to 3 years after closing, to handle follow-ups and disputes.</td></tr>
          <tr><td>Location data</td><td>Used when you use the app; precise location is not stored beyond the delivery addresses and pins you save.</td></tr>
          <tr><td>Logs, crash and diagnostic data</td><td>Typically up to 12 months.</td></tr>
          <tr><td>Data needed for open disputes, fraud investigation or legal claims</td><td>Until the matter is closed and any limitation period ends.</td></tr>
        </tbody>
      </table>

      <h2>8. Your rights and choices</h2>
      <p>Subject to applicable law, you have the right to:</p>
      <ul>
        <li><b>Access</b> a summary of your personal data and how it is processed;</li>
        <li><b>Correct or update</b> inaccurate or incomplete data (most details can be edited in the app under Profile);</li>
        <li><b>Erase</b> your personal data and delete your account (Section 9);</li>
        <li><b>Withdraw consent</b> or change permissions at any time;</li>
        <li><b>Opt out</b> of promotional messages using the link or setting provided; service messages about your orders will continue;</li>
        <li><b>Nominate</b> another person to exercise your rights if you die or become incapacitated (DPDP Act); and</li>
        <li><b>Grievance redressal</b> – contact our Grievance Officer (Section 15). If unresolved, you may approach the Data Protection Board of India once it is operational.</li>
      </ul>
      <p>To exercise these rights, email <a href={`mailto:${SITE.email}`}>{SITE.email}</a> from your registered email, or use the in-app Help &amp; Support. We may need to verify your identity first.</p>

      <h2 id="delete">9. Deleting your account and data</h2>
      <ul>
        <li><b>In the app:</b> Profile Details &rarr; Delete account (if available in your version).</li>
        <li><b>On the web, without installing the app:</b> use our <a href="/delete-account">Delete Account page</a> or email <a href={`mailto:${SITE.email}`}>{SITE.email}</a> from your registered email with the subject &ldquo;Delete my account&rdquo;.</li>
      </ul>
      <p>We verify the request and delete your profile, saved addresses, favourites, notification tokens and preferences within <b>30 days</b>. Active subscriptions and dining passes end on deletion; refunds follow our <a href="/refund-policy">Refund &amp; Cancellation Policy</a>. We keep only records we are legally required to retain (for example, transaction records), as described in Section 7. You may also ask us to delete specific data without deleting your account by writing to us.</p>

      <h2>10. Data security</h2>
      <p>We use reasonable technical and organisational safeguards, including encryption in transit, access controls limited to staff who need access, secure cloud infrastructure and monitoring. Payment data is handled by Razorpay, which is PCI-DSS compliant. No system is completely secure, so we cannot guarantee absolute security. If a personal data breach affecting you occurs, we will notify you and the authorities as required by law.</p>

      <h2>11. Children</h2>
      <p>The Services are intended for people aged <b>18 and above</b> and are not directed at children. We do not knowingly collect personal data from anyone under 18. If you believe a child has given us personal data, write to us and we will delete it promptly.</p>

      <h2>12. Cookies and similar technologies (website)</h2>
      <p>Our website uses only essential cookies and local storage needed for it to work (for example, remembering menu state and protecting forms from spam). We do not use advertising cookies. If we later add analytics, we will update this Policy and ask for consent where required.</p>

      <h2>13. Where your data is stored</h2>
      <p>Your data is stored and processed on secure servers, primarily in India. Some service providers may process data in other countries; where this happens we require them to protect it with safeguards at least as protective as this Policy and applicable Indian law.</p>

      <h2>14. Third-party links and services</h2>
      <p>The Services may link to or use third-party services such as Google Maps and Razorpay. Their handling of your data is governed by their own privacy policies, which we encourage you to read.</p>

      <h2>15. Contact and Grievance Officer</h2>
      <p>For questions, complaints or to exercise your rights, contact our Grievance Officer. We acknowledge requests within <b>48 hours</b> and aim to resolve them within <b>30 days</b>.</p>
      <p><b>{SITE.legalName}</b><br />Grievance Officer: {SITE.grievanceOfficer}<br />{SITE.address}<br />Email: <a href={`mailto:${SITE.grievanceEmail}`}>{SITE.grievanceEmail}</a> · General: <a href={`mailto:${SITE.email}`}>{SITE.email}</a></p>

      <h2>16. Changes to this Policy</h2>
      <p>We may update this Policy to reflect changes in our practices or the law. We will post the updated version here with a new &ldquo;Last updated&rdquo; date and, for material changes, notify you in the app or by message and, where required, ask for your consent again.</p>
    </Legal>
  );
}
