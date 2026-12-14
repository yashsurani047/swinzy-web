// Central place for every business detail used across the site.
// TODO: replace the placeholder values marked below before going live.
export const SITE = {
  name: "Swinzy",
  tagline: "India's Fastest Growing Tiffin Service App",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.swinzy.in", // TODO: your real domain
  legalName: "Swinzy", // TODO: registered company / proprietor name
  email: "support@swinzy.in", // TODO
  grievanceOfficer: "Name of Grievance Officer", // TODO: real name / designation (required by Indian IT Rules)
  grievanceEmail: "grievance@swinzy.in", // TODO
  addressLines: [
    "Embassy Manyata Business Park",
    "Hebbal, Outer Ring Road",
    "Bengaluru, Karnataka 560045",
    "India",
  ],
  get address() { return this.addressLines.join(", "); },
  city: "Ahmedabad",
  playStoreUrl:
    "https://play.google.com/store/apps/details?id=com.swinzy.customer&pcampaignid=web_share",
  appStoreUrl: "", // optional: add when the iOS app is live
  social: {
    instagram: "https://instagram.com/swinzy", // TODO
    facebook: "https://facebook.com/swinzy", // TODO
    x: "https://x.com/swinzy", // TODO
  },
  lastUpdated: "5 October 2026",
};

export const NAV = [
  { href: "/#how-it-works", label: "How it works" },
  { href: "/#services", label: "Services" },
  { href: "/#ecosystem", label: "3-Side Apps" },
  { href: "/#plans", label: "Plans" },
  { href: "/partner", label: "Partners" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];
