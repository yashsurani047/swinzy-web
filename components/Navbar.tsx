"use client";
import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";
import { NAV, SITE } from "@/lib/site";

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link href="/" className="flex items-center gap-2.5" aria-label="Swinzy home">
      <Image src="/logo.png" alt="" width={40} height={40} className="h-10 w-10 rounded-xl" priority />
      <span className={`text-2xl font-bold tracking-tight ${light ? "text-white" : "text-ink"}`}>Swinzy</span>
    </Link>
  );
}

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 8);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  return (
    <header className={`sticky top-0 z-50 border-b bg-white/95 backdrop-blur-lg transition-colors ${scrolled ? "border-line" : "border-transparent"}`}>
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:h-[72px] sm:px-6 lg:px-8">
        <Logo />
        <nav className="hidden items-center gap-8 lg:flex" aria-label="Main">
          {NAV.map((n) => (
            <Link key={n.href} href={n.href} className="text-[15px] font-medium text-body transition-colors hover:text-brand">
              {n.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <a href={SITE.playStoreUrl} target="_blank" rel="noopener noreferrer"
            className="hidden rounded-xl bg-brand px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-brand-deep sm:inline-block">
            Download Now
          </a>
          <button onClick={() => setOpen(!open)} aria-label="Toggle menu" aria-expanded={open}
            className="grid h-11 w-11 place-items-center rounded-xl bg-surface text-ink lg:hidden">
            <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
              {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
            </svg>
          </button>
        </div>
      </div>
      {open && (
        <div className="fixed inset-x-0 top-16 bottom-0 z-40 overflow-y-auto bg-white px-6 pb-10 pt-6 lg:hidden">
          <nav className="flex flex-col" aria-label="Mobile">
            {[...NAV, { href: "/faq", label: "FAQ" }, { href: "/partner", label: "Become a kitchen partner" }].map((n) => (
              <Link key={n.href} href={n.href} onClick={() => setOpen(false)}
                className="border-b border-line py-4 text-lg font-medium text-ink">
                {n.label}
              </Link>
            ))}
          </nav>
          <a href={SITE.playStoreUrl} target="_blank" rel="noopener noreferrer"
            className="mt-8 block rounded-xl bg-brand py-4 text-center text-base font-bold text-white">
            Download Now
          </a>
        </div>
      )}
    </header>
  );
}
