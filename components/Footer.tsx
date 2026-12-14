import Link from "next/link";
import Image from "next/image";
import { SITE } from "@/lib/site";

const pages = [
  ["About Us", "/about"],
  ["Contact Us", "/contact"],
  ["Kitchen, Dining & Delivery Partners", "/partner"],
  ["FAQ", "/faq"],
];
const legal = [
  ["Terms & Conditions", "/terms-and-conditions"],
  ["Privacy Policy", "/privacy-policy"],
  ["Refund & Cancellation", "/refund-policy"],
  ["Delivery Policy", "/delivery-policy"],
  ["Delete Account", "/delete-account"],
];

const socials: [string, string, string][] = [
  ["Facebook", SITE.social.facebook, "M13.500 22v-8.200h2.800l.5-3.300h-3.300V8.400c0-.9.400-1.700 1.800-1.700h1.600V3.800S15.500 3.500 14.200 3.500c-2.700 0-4.400 1.600-4.400 4.500v2.500H7v3.300h2.800V22h3.700z"],
  ["Instagram", SITE.social.instagram, "M7.800 2h8.400C19.400 2 22 4.600 22 7.800v8.400a5.800 5.800 0 0 1-5.800 5.800H7.800C4.600 22 2 19.400 2 16.200V7.800A5.800 5.800 0 0 1 7.800 2zm-.2 2A3.600 3.600 0 0 0 4 7.600v8.800C4 18.400 5.600 20 7.600 20h8.800a3.600 3.600 0 0 0 3.600-3.600V7.600C20 5.600 18.400 4 16.400 4H7.600zm9.650 1.500a1.250 1.250 0 1 1 0 2.500 1.250 1.250 0 0 1 0-2.500zM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6z"],
  ["X", SITE.social.x, "M17.800 3h3.100l-6.800 7.800L22 21h-6.200l-4.800-6.300L5.500 21H2.400l7.200-8.300L2 3h6.400l4.400 5.800L17.800 3zm-1.100 16.200h1.700L7.400 4.700H5.600l11.100 14.500z"],
];

function Col({ title, links }: { title: string; links: string[][] }) {
  return (
    <div>
      <h3 className="text-xs font-medium text-white/50">{title}</h3>
      <ul className="mt-4 space-y-3.5">
        {links.map(([l, h]) => (
          <li key={l}><Link href={h} className="text-[15px] text-white transition-colors hover:text-brand-light">{l}</Link></li>
        ))}
      </ul>
    </div>
  );
}

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-[#303030] text-white">
      <div className="relative z-10 mx-auto max-w-7xl px-4 pt-16 sm:px-6 lg:px-8 lg:pt-20">
        <div className="grid gap-12 lg:grid-cols-[1fr_auto]">
          {/* Download card */}
          <div>
            <div className="inline-flex items-center gap-8 rounded-2xl bg-white p-5 pr-6 text-ink ring-1 ring-brand/20">
              <div>
                <p className="text-xl font-bold leading-tight">Download<br /><span className="text-brand">{SITE.name}</span> app</p>
                <div className="mt-4 inline-flex overflow-hidden rounded-full bg-surface ring-1 ring-line">
                  {SITE.appStoreUrl && (
                    <a href={SITE.appStoreUrl} target="_blank" rel="noopener noreferrer" aria-label="Download on the App Store"
                      className="grid h-9 w-12 place-items-center border-r border-line transition-colors hover:bg-white">
                      <svg viewBox="0 0 24 24" className="h-[18px] w-[18px] fill-ink" aria-hidden><path d="M16.4 12.6c0-2.300 1.900-3.400 2-3.500-1.100-1.600-2.800-1.800-3.400-1.800-1.400-.1-2.800.9-3.500.9s-1.800-.8-3-.8c-1.500 0-3 .9-3.800 2.300-1.600 2.800-.4 7 1.200 9.300.8 1.100 1.700 2.400 2.900 2.300 1.200 0 1.600-.7 3-.7s1.800.7 3 .7 2-1.100 2.800-2.200c.9-1.300 1.200-2.500 1.300-2.600-.1 0-2.500-1-2.500-3.900zM14.200 5.800c.6-.8 1.100-1.800.9-2.800-.9 0-2 .6-2.600 1.400-.6.700-1.100 1.700-.9 2.700 1 .1 2-.5 2.600-1.300z" /></svg>
                    </a>
                  )}
                  <a href={SITE.playStoreUrl} target="_blank" rel="noopener noreferrer" aria-label="Get it on Google Play"
                    className="flex h-9 items-center gap-2 px-4 text-xs font-bold transition-colors hover:bg-white">
                    <svg viewBox="0 0 24 24" className="h-[18px] w-[18px]" aria-hidden>
                      <path fill="#00D7FE" d="M3.6 2.3c-.3.3-.4.7-.4 1.300v16.800c0 .5.2 1 .4 1.300l9.500-9.700z" />
                      <path fill="#FFCE00" d="m16.300 15.300-3.200-3.300 3.200-3.300 3.800 2.200c1.100.6 1.100 1.600 0 2.200z" />
                      <path fill="#FF3A44" d="M16.300 15.300 13.100 12l-9.500 9.700c.4.400 1 .4 1.700 0z" />
                      <path fill="#00F076" d="M16.300 8.700 5.300 2.400c-.7-.4-1.300-.4-1.700 0L13.100 12z" />
                    </svg>
                    Google Play
                  </a>
                </div>
              </div>
              <a href={SITE.playStoreUrl} target="_blank" rel="noopener noreferrer" aria-label="Scan to download Swinzy on Google Play" className="hidden shrink-0 sm:block">
                <Image src="/qr-playstore.svg" alt="QR code to download Swinzy" width={88} height={88} unoptimized className="h-[88px] w-[88px]" />
              </a>
            </div>
          </div>

          {/* Link + contact columns */}
          <div className="grid grid-cols-2 gap-x-12 gap-y-10 sm:grid-cols-3 lg:gap-x-20">
            <Col title="Pages" links={pages} />
            <Col title="Legal" links={legal} />
            <div className="col-span-2 space-y-8 sm:col-span-1">
              <div>
                <h3 className="text-xs font-medium text-white/50">Contact</h3>
                <a href={`mailto:${SITE.email}`} className="mt-4 block text-[15px] transition-colors hover:text-brand-light">{SITE.email}</a>
              </div>
              <div>
                <h3 className="text-xs font-medium text-white/50">Address</h3>
                <address className="mt-4 text-[15px] not-italic leading-6">{SITE.addressLines.map((l) => <span key={l} className="block">{l}</span>)}</address>
              </div>
              <div>
                <h3 className="text-xs font-medium text-white/50">Socials</h3>
                <div className="mt-4 flex gap-2.5">
                  {socials.map(([n, h, d]) => (
                    <a key={n} href={h} target="_blank" rel="noopener noreferrer" aria-label={n}
                      className="grid h-8 w-8 place-items-center rounded-full bg-white text-brand transition duration-200 hover:-translate-y-0.5 hover:bg-brand hover:text-white">
                      <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden><path d={d} /></svg>
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Large watermark brand name */}
      <div aria-hidden className="pointer-events-none mt-10 select-none overflow-hidden pb-2 sm:pb-4">
        <p
          className="text-center font-bold leading-[0.85] tracking-tight"
          style={{
            fontSize: "clamp(5rem, 22vw, 20rem)",
            backgroundImage: "linear-gradient(to top, rgba(255, 255, 255, 0.32) 0%, rgba(255, 255, 255, 0.12) 55%, rgba(255, 255, 255, 0.02) 100%)",
            WebkitBackgroundClip: "text",
            backgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}
        >
          {SITE.name}
        </p>
      </div>

      {/* Bottom bar */}
      <div className="relative z-10 bg-[#3b3b3b] py-3.5 text-center text-sm text-white/80">
        © {new Date().getFullYear()} <span className="font-bold text-white">{SITE.legalName}</span>. All rights reserved.
      </div>
    </footer>
  );
}
