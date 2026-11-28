# Swinzy website (Next.js 16, App Router, TypeScript, Tailwind v4)

Marketing + Play Store compliance site for the Swinzy app.

## Pages
`/` home · `/about` · `/contact` · `/faq` · `/partner` (kitchen sign-up) ·
`/privacy-policy` · `/terms-and-conditions` · `/refund-policy` · `/delivery-policy` ·
`/delete-account` (Play Store account-deletion URL) · plus `sitemap.xml`, `robots.txt`, 404 page.

## Run
```bash
npm install
cp .env.example .env.local   # fill in values
npm run dev                  # http://localhost:3000
npm run build && npm start   # production
```

## Before going live
1. Edit `lib/site.ts` – company name, email, phone, address, real Play Store package id, social links (all marked TODO).
2. Set `.env.local` – `NEXT_PUBLIC_SITE_URL`, and `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, `CONTACT_FROM_EMAIL` so the contact / delete-account / partner forms send email.
3. Have the policy pages (`app/*-policy`, `terms-and-conditions`) reviewed by a legal professional.
4. In Play Console use: Privacy policy URL = `/privacy-policy`, Account deletion URL = `/delete-account`.

Screenshots live in `public/screens`, logo in `public/logo.png`.
# swinzy-web
