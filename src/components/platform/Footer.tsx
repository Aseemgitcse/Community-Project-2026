import { Compass, Globe2, ShieldCheck, Sparkles } from "lucide-react";
import Link from "next/link";
import { INDIA_COVERAGE_STATS } from "@/data/india";

export function Footer() {
  return (
    <footer className="border-t border-gold-antique/20 bg-indigo-midnight px-6 pb-12 pt-16 md:px-12 lg:px-20">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-saffron-warm to-terracotta text-indigo-midnight">
                <Compass className="h-5 w-5" />
              </span>
              <span className="font-sans text-base font-bold tracking-[0.14em] text-ivory">
                LOCALROOTS AI
              </span>
            </div>
            <p className="mt-4 max-w-sm font-serif text-lg italic text-gold-champagne">
              “Every Place Has a Story. Every Story Has a Root.”
            </p>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-sandstone-beige/75">
              India-wide AI-powered local business discovery and vendor growth
              platform covering {INDIA_COVERAGE_STATS.statesCount} States and{" "}
              {INDIA_COVERAGE_STATS.unionTerritoriesCount} Union Territories.
            </p>
          </div>

          <div className="md:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-champagne">
              Explore
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-sandstone-beige/80">
              <li>
                <Link href="/explore" className="hover:text-ivory">
                  All 36 States & UTs
                </Link>
              </li>
              <li>
                <Link href="/discover" className="hover:text-ivory">
                  Business Search
                </Link>
              </li>
              <li>
                <Link href="/#heritage" className="hover:text-ivory">
                  Heritage & Artisans
                </Link>
              </li>
              <li>
                <Link href="/#taste-india" className="hover:text-ivory">
                  Taste India
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-champagne">
              Platform Roles
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-sandstone-beige/80">
              <li>
                <Link href="/auth" className="hover:text-ivory">
                  Customer Sign In
                </Link>
              </li>
              <li>
                <Link href="/vendor" className="hover:text-ivory">
                  Vendor Dashboard
                </Link>
              </li>
              <li>
                <Link href="/admin" className="hover:text-ivory">
                  Admin Verification
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-champagne">
              Trust & Architecture
            </h3>
            <ul className="mt-4 space-y-2.5 text-xs text-sandstone-beige/75">
              <li className="flex items-center gap-2">
                <Globe2 className="h-4 w-4 text-emerald-jade" />
                LGD Geography Hierarchy Ready
              </li>
              <li className="flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 text-saffron-amber" />
                Server-Controlled Verification & RLS
              </li>
              <li className="flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-gold-champagne" />
                Modular Grounded AI Agents
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-gold-antique/15 pt-6 text-xs text-sandstone-beige/60">
          <span>
            LocalRoots AI · Built for authentic Indian local commerce &
            cultural discovery.
          </span>
          <span>
            {INDIA_COVERAGE_STATS.totalRegions} Regions ·{" "}
            {INDIA_COVERAGE_STATS.totalCulturalItems} Curated Cultural Entries
          </span>
        </div>
      </div>
    </footer>
  );
}
