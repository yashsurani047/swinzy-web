# Google Play Console checklist for Swinzy

Use this with the policy pages on the website. **Everything in the policies must match what the app really does.** Review each item below and edit the policy pages if anything differs.

## 1. Store listing and App content
| Play Console field | What to enter |
|---|---|
| Privacy policy URL | `https://<your-domain>/privacy-policy` |
| Account deletion URL (Data safety → Data deletion) | `https://<your-domain>/delete-account` |
| Also add an in-app link | Privacy Policy, Terms, Refund, Delivery and Delete Account links in the app's Profile / drawer |
| Contact email / website | `support@<your-domain>` and your website URL |
| App category | Food & Drink |
| Target audience | 18 and over (not directed at children, so the Families policy does not apply) |
| Ads | "No, my app does not contain ads" (change if you add ads) |
| Content rating questionnaire | Complete it honestly; food-ordering app, no user-to-user chat |
| Government app / News / Health | No |
| Financial features | None (payments are only for food and meal passes; no loans, wallets or investments) |

## 2. Payments policy
- Meals, subscriptions and dining passes are **physical goods / real-world services consumed outside the app**, so Google Play Billing is not required. Razorpay is fine.
- Do not sell digital items (premium badges, unlockable content) through Razorpay. Those would need Play Billing.

## 3. Data safety form – suggested answers
Matches Section 6 of the Privacy Policy. Check each against your real SDKs (Firebase, analytics, crash reporting, maps, Razorpay SDK, etc.). Data collected by SDKs counts as collected by your app.

| Question | Suggested answer |
|---|---|
| Does the app collect or share user data? | Yes |
| Is all data encrypted in transit? | Yes (HTTPS) |
| Can users request data deletion? | Yes, with the deletion URL above |
| Location – approximate and precise | Collected, shared (delivery partners, maps), optional, purpose: App functionality |
| Name, email, phone number, address | Collected, shared (kitchens/delivery partners), purpose: App functionality, Account management, Communications |
| Purchase history | Collected, shared (kitchens), purpose: App functionality |
| Payment info | Declare if the Razorpay SDK collects it; shared with Razorpay, purpose: payments / fraud prevention |
| Photos | Collected (profile photo), optional |
| Voice or sound recordings | Only if voice search sends audio off-device; optional |
| App activity (search, in-app actions) | Collected, purpose: App functionality, Analytics |
| App info and performance (crash logs, diagnostics) | Collected, shared with service providers |
| Device or other IDs | Collected (notification token / device ID) |
| Data sold? | No |

## 4. Permissions declarations
- **Location:** foreground only. Do **not** declare background location. The in-app prominent disclosure should match Section 5 of the Privacy Policy, and appear **before** the system permission dialog.
- Notifications (Android 13+): request at a sensible moment, not on first launch.
- Camera / microphone: request only when the user taps the feature.

## 5. Before you submit
1. Fill in `lib/site.ts`: company name, Grievance Officer name, address, phone, emails, real package id, social links.
2. Set `.env.local` for the contact / delete-account forms (Resend).
3. Make sure `support@` and `grievance@` mailboxes exist and are monitored.
4. Have a lawyer review Privacy, Terms, Refund and Delivery pages.
5. Razorpay KYC needs these live pages: Contact, Terms, Privacy, Refund & Cancellation, Delivery. All are included.
6. Test the delete-account form end to end so a real request reaches you, and handle requests within 30 days.
7. Keep the policies in sync whenever you add an SDK or a new data type.
