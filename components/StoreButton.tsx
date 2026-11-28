import { SITE } from "@/lib/site";

export function PlayStoreButton({ className = "", dark = true }: { className?: string; dark?: boolean }) {
  return (
    <a
      href={SITE.playStoreUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Get Swinzy on Google Play"
      className={`inline-flex items-center gap-3 rounded-xl px-5 py-3 transition duration-200 hover:-translate-y-0.5 ${dark ? "bg-ink text-white hover:bg-black" : "bg-white text-ink ring-1 ring-line hover:ring-brand/30"} ${className}`}
    >
      <svg viewBox="0 0 24 24" className="h-7 w-7" aria-hidden><path fill="currentColor" d="M5 3.2v17.6c0 .8.9 1.300 1.600.9l14.300-8.800c.6-.4.6-1.300 0-1.700L6.600 2.300C5.900 1.900 5 2.400 5 3.200z"/></svg>
      <span className="text-left leading-tight">
        <span className="block text-[10px] uppercase tracking-wider opacity-70">Get it on</span>
        <span className="block text-lg font-bold">Google Play</span>
      </span>
    </a>
  );
}

export function AppStoreButton({ className = "" }: { className?: string }) {
  if (!SITE.appStoreUrl) return null;
  return (
    <a
      href={SITE.appStoreUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Download Swinzy on the App Store"
      className={`inline-flex items-center gap-3 rounded-xl bg-ink px-5 py-3 text-white transition duration-200 hover:-translate-y-0.5 hover:bg-black ${className}`}
    >
      <svg viewBox="0 0 24 24" className="h-7 w-7 fill-white" aria-hidden>
        <path d="M16.4 12.6c0-2.300 1.900-3.400 2-3.500-1.100-1.600-2.800-1.800-3.400-1.800-1.400-.1-2.800.9-3.500.9s-1.800-.8-3-.8c-1.500 0-3 .9-3.800 2.300-1.600 2.800-.4 7 1.200 9.300.8 1.100 1.700 2.400 2.900 2.300 1.200 0 1.600-.7 3-.7s1.800.7 3 .7 2-1.100 2.800-2.200c.9-1.300 1.200-2.500 1.300-2.600-.1 0-2.500-1-2.500-3.900zM14.200 5.800c.6-.8 1.100-1.800.9-2.800-.9 0-2 .6-2.600 1.400-.6.700-1.100 1.700-.9 2.700 1 .1 2-.5 2.600-1.300z" />
      </svg>
      <span className="text-left leading-tight">
        <span className="block text-[10px] uppercase tracking-wider opacity-70">Download on the</span>
        <span className="block text-lg font-bold">App Store</span>
      </span>
    </a>
  );
}
