"use client";

import {
  ArrowRight,
  Compass,
  Landmark,
  Palette,
  Sparkles,
  Store,
  TrendingUp,
  UserPlus,
  UtensilsCrossed,
} from "lucide-react";
import Link from "next/link";
import { useMemo } from "react";
import { ALL_INDIA_REGIONS } from "@/data/india";
import type { CulturalCategory, StateCulturalProfile } from "@/types/india";

interface AdditionalSectionsProps {
  onSelectRegion: (region: StateCulturalProfile) => void;
}

function pickItemsByCategories(categories: CulturalCategory[], limit = 4) {
  const results: Array<{
    region: StateCulturalProfile;
    item: StateCulturalProfile["items"][number];
  }> = [];

  for (const region of ALL_INDIA_REGIONS) {
    for (const item of region.items) {
      if (categories.includes(item.category)) {
        results.push({ region, item });
        if (results.length >= limit) return results;
      }
    }
  }
  return results;
}

const VENDOR_AI_AGENTS = [
  {
    name: "Business Listing Assistant",
    summary:
      "Drafts authentic descriptions, recommends categories, and structures profile keywords.",
  },
  {
    name: "Image & Media Assistant",
    summary:
      "Tags storefront & product imagery and flags off-topic uploads before publishing.",
  },
  {
    name: "Review Intelligence",
    summary:
      "Summarises genuine customer feedback into themes—never fabricating ratings.",
  },
  {
    name: "Vendor Growth & AI Support",
    summary:
      "Recommends profile upgrades, enquiry responses, and seasonal regional trends.",
  },
];

export function AdditionalSections({
  onSelectRegion,
}: AdditionalSectionsProps) {
  const heritagePicks = useMemo(
    () => pickItemsByCategories(["monument"], 4),
    []
  );
  const foodPicks = useMemo(() => pickItemsByCategories(["food"], 4), []);
  const artisanPicks = useMemo(
    () => pickItemsByCategories(["handicraft", "textile"], 4),
    []
  );
  const hiddenGems = useMemo(
    () =>
      ALL_INDIA_REGIONS.filter((r) =>
        [
          "meghalaya",
          "manipur",
          "lakshadweep",
          "madhya-pradesh",
        ].includes(r.slug)
      ),
    []
  );

  return (
    <div className="relative z-20 space-y-24 bg-indigo-midnight px-6 py-24 md:px-12 lg:px-20">
      {/* A. EXPLORE INDIA'S HERITAGE */}
      <section id="heritage" className="mx-auto max-w-7xl">
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-saffron-amber">
          <Landmark className="h-4 w-4" />
          A. Explore India’s Heritage
        </div>
        <h2 className="mt-2 font-serif text-3xl font-semibold text-ivory md:text-4xl">
          Monuments & Architectural Lineages
        </h2>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {heritagePicks.map(({ region, item }) => (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectRegion(region)}
              className="group rounded-3xl border border-gold-antique/20 bg-indigo-deep/70 p-5 text-left transition-all hover:-translate-y-1 hover:border-saffron-warm/50"
            >
              <span className="text-[10px] font-semibold uppercase tracking-widest text-gold-champagne">
                {region.geo.name}
              </span>
              <h3 className="mt-1.5 font-serif text-xl font-semibold text-ivory group-hover:text-saffron-glow">
                {item.name}
              </h3>
              <p className="mt-2 line-clamp-3 text-xs leading-relaxed text-sandstone-beige/80">
                {item.shortDescription}
              </p>
            </button>
          ))}
        </div>
      </section>

      {/* B. TASTE INDIA */}
      <section id="taste-india" className="mx-auto max-w-7xl">
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-saffron-amber">
          <UtensilsCrossed className="h-4 w-4" />
          B. Taste India
        </div>
        <h2 className="mt-2 font-serif text-3xl font-semibold text-ivory md:text-4xl">
          Regional Kitchens & Culinary Traditions
        </h2>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {foodPicks.map(({ region, item }) => (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectRegion(region)}
              className="group rounded-3xl border border-gold-antique/20 bg-indigo-deep/70 p-5 text-left transition-all hover:-translate-y-1 hover:border-saffron-warm/50"
            >
              <span className="text-[10px] font-semibold uppercase tracking-widest text-saffron-amber">
                {region.geo.name}
              </span>
              <h3 className="mt-1.5 font-serif text-xl font-semibold text-ivory group-hover:text-saffron-glow">
                {item.name}
              </h3>
              <p className="mt-2 line-clamp-3 text-xs leading-relaxed text-sandstone-beige/80">
                {item.shortDescription}
              </p>
            </button>
          ))}
        </div>
      </section>

      {/* C. MEET LOCAL ARTISANS */}
      <section id="artisans" className="mx-auto max-w-7xl">
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-emerald-jade">
          <Palette className="h-4 w-4" />
          C. Meet Local Artisans
        </div>
        <h2 className="mt-2 font-serif text-3xl font-semibold text-ivory md:text-4xl">
          Handlooms, Pottery & Living Crafts
        </h2>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {artisanPicks.map(({ region, item }) => (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectRegion(region)}
              className="group rounded-3xl border border-emerald-jade/25 bg-indigo-deep/70 p-5 text-left transition-all hover:-translate-y-1 hover:border-emerald-jade"
            >
              <span className="text-[10px] font-semibold uppercase tracking-widest text-emerald-jade">
                {region.geo.name}
              </span>
              <h3 className="mt-1.5 font-serif text-xl font-semibold text-ivory">
                {item.name}
              </h3>
              <p className="mt-2 line-clamp-3 text-xs leading-relaxed text-sandstone-beige/80">
                {item.culturalSignificance}
              </p>
            </button>
          ))}
        </div>
      </section>

      {/* D. EXPLORE HIDDEN GEMS */}
      <section id="hidden-gems" className="mx-auto max-w-7xl">
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-gold-champagne">
          <Compass className="h-4 w-4" />
          D. Explore Hidden Gems
        </div>
        <h2 className="mt-2 font-serif text-3xl font-semibold text-ivory md:text-4xl">
          Lesser-Known Valleys, Islands & Craft Villages
        </h2>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {hiddenGems.map((region) => (
            <button
              key={region.geo.id}
              type="button"
              onClick={() => onSelectRegion(region)}
              className="group rounded-3xl border border-gold-antique/20 bg-gradient-to-br from-indigo-deep to-indigo-midnight p-5 text-left transition-all hover:-translate-y-1 hover:border-gold-antique/60"
            >
              <span className="text-[10px] font-semibold uppercase tracking-widest text-saffron-amber">
                {region.geo.macroZone} India
              </span>
              <h3 className="mt-1.5 font-serif text-xl font-semibold text-ivory">
                {region.geo.name}
              </h3>
              <p className="mt-2 line-clamp-3 text-xs leading-relaxed text-sandstone-beige/80">
                {region.tagline}
              </p>
            </button>
          ))}
        </div>
      </section>

      {/* E. SUPPORT LOCAL BUSINESSES */}
      <section
        id="vendor-growth"
        className="mx-auto max-w-7xl rounded-[2rem] border border-gold-antique/25 bg-gradient-to-br from-indigo-deep via-indigo-velvet/60 to-indigo-midnight p-8 shadow-editorial md:p-12"
      >
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.22em] text-saffron-amber">
              <TrendingUp className="h-4 w-4" />
              E. Support Local Businesses
            </span>
            <h2 className="mt-3 font-serif text-3xl font-semibold text-ivory md:text-4xl">
              Empowering India’s Vendors with Modular AI Growth
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-sandstone-beige/85 md:text-base">
              Small shops, family kitchens, homestays, and artisan workshops
              start with a free basic listing, verify documents securely through
              admin review, and unlock modular AI agents to grow sustainably.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/vendor"
                className="inline-flex items-center gap-2 rounded-full bg-saffron-warm px-6 py-3 text-xs font-semibold uppercase tracking-wider text-indigo-midnight"
              >
                <Store className="h-4 w-4" />
                Open Vendor Dashboard
              </Link>
              <Link
                href="/admin"
                className="inline-flex items-center gap-2 rounded-full border border-gold-antique/40 px-6 py-3 text-xs font-semibold uppercase tracking-wider text-ivory"
              >
                Verification Standards
              </Link>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-6">
            {VENDOR_AI_AGENTS.map((agent) => (
              <div
                key={agent.name}
                className="rounded-2xl border border-gold-antique/20 bg-indigo-midnight/80 p-4"
              >
                <div className="flex items-center gap-2 text-xs font-semibold text-gold-champagne">
                  <Sparkles className="h-3.5 w-3.5 text-saffron-amber" />
                  {agent.name}
                </div>
                <p className="mt-2 text-xs leading-relaxed text-sandstone-beige/80">
                  {agent.summary}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* F. JOIN THE LOCALROOTS COMMUNITY */}
      <section className="mx-auto max-w-7xl rounded-[2rem] border border-saffron-warm/30 bg-gradient-to-r from-terracotta/20 via-indigo-deep to-emerald-forest/25 p-8 text-center md:p-14">
        <span className="text-xs font-semibold uppercase tracking-[0.22em] text-gold-champagne">
          F. Join the LocalRoots Community
        </span>
        <h2 className="mt-3 font-serif text-3xl font-semibold text-ivory md:text-5xl">
          Connect Customers with Genuine Local Roots
        </h2>
        <p className="mx-auto mt-3 max-w-2xl text-sm text-sandstone-beige/85 md:text-base">
          Register as a customer to discover authentic regional businesses and
          save favourites, or onboard as a vendor to build your verified digital
          presence.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Link
            href="/auth?role=customer"
            className="inline-flex items-center gap-2 rounded-full bg-ivory px-7 py-3.5 text-sm font-semibold text-indigo-midnight transition-transform hover:scale-[1.02]"
          >
            <UserPlus className="h-4 w-4" />
            Customer Registration
          </Link>
          <Link
            href="/vendor"
            className="inline-flex items-center gap-2 rounded-full bg-saffron-warm px-7 py-3.5 text-sm font-semibold text-indigo-midnight transition-transform hover:scale-[1.02]"
          >
            Vendor Onboarding
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
