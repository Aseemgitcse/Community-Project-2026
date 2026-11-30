"use client";

import { Compass, Menu, ShieldCheck, Store, User, X } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

const NAV_LINKS = [
  { href: "/#journey-scene-0", label: "India Journey" },
  { href: "/explore", label: "36 States & UTs" },
  { href: "/discover", label: "Discover Local" },
  { href: "/vendor", label: "For Vendors" },
  { href: "/admin", label: "Admin" },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-gold-antique/15 bg-indigo-midnight/80 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-gold-antique/45 bg-gradient-to-br from-saffron-warm to-terracotta text-indigo-midnight shadow-md">
            <Compass className="h-5 w-5" />
          </span>
          <div>
            <span className="block font-sans text-sm font-bold tracking-[0.14em] text-ivory">
              LOCALROOTS AI
            </span>
            <span className="hidden text-[10px] tracking-wider text-gold-champagne/80 sm:block">
              Every Place Has a Story
            </span>
          </div>
        </Link>

        <nav className="hidden items-center gap-6 md:flex">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-xs font-medium uppercase tracking-wider text-sandstone-beige/85 transition-colors hover:text-saffron-glow"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-2.5 md:flex">
          <Link
            href="/vendor"
            className="inline-flex items-center gap-1.5 rounded-full border border-gold-antique/35 px-3.5 py-1.5 text-xs font-semibold text-ivory transition-colors hover:border-saffron-warm"
          >
            <Store className="h-3.5 w-3.5 text-gold-champagne" />
            List Business
          </Link>
          <Link
            href="/auth"
            className="inline-flex items-center gap-1.5 rounded-full bg-saffron-warm px-4 py-1.5 text-xs font-semibold text-indigo-midnight transition-transform hover:scale-[1.02]"
          >
            <User className="h-3.5 w-3.5" />
            Sign In
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="rounded-lg border border-gold-antique/25 p-2 text-ivory md:hidden"
          aria-label="Toggle navigation menu"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="border-t border-gold-antique/15 bg-indigo-midnight px-4 pb-5 pt-3 md:hidden">
          <div className="flex flex-col gap-2">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-xl px-3 py-2 text-sm font-medium text-sandstone-beige hover:bg-indigo-deep hover:text-ivory"
              >
                {link.label}
              </Link>
            ))}
            <div className="mt-2 flex gap-2 border-t border-gold-antique/15 pt-3">
              <Link
                href="/vendor"
                onClick={() => setMobileOpen(false)}
                className="flex-1 rounded-full border border-gold-antique/35 py-2 text-center text-xs font-semibold text-ivory"
              >
                Vendor Portal
              </Link>
              <Link
                href="/auth"
                onClick={() => setMobileOpen(false)}
                className="flex-1 rounded-full bg-saffron-warm py-2 text-center text-xs font-semibold text-indigo-midnight"
              >
                <ShieldCheck className="mr-1 inline h-3.5 w-3.5" />
                Sign In
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
