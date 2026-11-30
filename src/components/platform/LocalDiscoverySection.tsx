"use client";

import { Database, Filter, MapPin, Search, ShieldCheck, Store } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { BusinessDiscoveryCard } from "@/components/platform/BusinessDiscoveryCard";
import { ALL_INDIA_REGIONS } from "@/data/india";
import { searchLocalBusinesses } from "@/lib/discovery/businessSearchAdapter";
import type { BusinessSearchResult, BusinessType, VerificationStatus } from "@/types/business";

const BUSINESS_TYPES: Array<{ value: BusinessType | "all"; label: string }> = [
  { value: "all", label: "All Business Types" },
  { value: "shop", label: "Local Shops" },
  { value: "restaurant", label: "Regional Restaurants" },
  { value: "artisan", label: "Artisans & Handlooms" },
  { value: "service", label: "Local Services" },
  { value: "tourism", label: "Tourism Experiences" },
  { value: "farm_direct", label: "Farm-Direct Producers" },
];

interface LocalDiscoverySectionProps {
  preselectedStateId?: string;
}

export function LocalDiscoverySection({
  preselectedStateId = "",
}: LocalDiscoverySectionProps) {
  const [query, setQuery] = useState("");
  const [stateUtId, setStateUtId] = useState(preselectedStateId);
  const [district, setDistrict] = useState("");
  const [city, setCity] = useState("");
  const [locality, setLocality] = useState("");
  const [pinCode, setPinCode] = useState("");
  const [businessType, setBusinessType] = useState<BusinessType | "all">("all");
  const [verificationStatus, setVerificationStatus] = useState<
    VerificationStatus | "all"
  >("all");
  const [minRating, setMinRating] = useState<number>(0);

  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<BusinessSearchResult | null>(null);

  useEffect(() => {
    if (preselectedStateId) {
      setStateUtId(preselectedStateId);
    }
  }, [preselectedStateId]);

  const activeState = ALL_INDIA_REGIONS.find((r) => r.geo.id === stateUtId);

  const runSearch = async (e?: React.FormEvent) => {
    e?.preventDefault();
    setLoading(true);
    const res = await searchLocalBusinesses({
      query,
      stateUtId: stateUtId || undefined,
      district: district || undefined,
      city: city || undefined,
      locality: locality || undefined,
      pinCode: pinCode || undefined,
      businessType,
      verificationStatus,
      minRating,
    });
    setResult(res);
    setLoading(false);
  };

  useEffect(() => {
    void runSearch();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [stateUtId]);

  return (
    <section
      id="discover-local"
      className="relative z-20 border-t border-gold-antique/20 bg-indigo-midnight px-6 py-24 md:px-12 lg:px-20"
    >
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <span className="text-xs font-semibold uppercase tracking-[0.22em] text-saffron-amber">
              LOCALROOTS AI PLATFORM
            </span>
            <h2 className="mt-2 font-serif text-4xl font-semibold text-ivory md:text-5xl">
              Discover What’s Local.
            </h2>
            <p className="mt-3 text-base text-sandstone-beige/85">
              Search verified shops, traditional artisans, regional restaurants,
              local services, and tourism experiences across India’s Country →
              State/UT → District → City → Locality → PIN Code hierarchy.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {["Jaipur Blue Pottery", "Kerala Backwaters", "Mysore Silk", "Amritsari Kulcha"].map(
              (chip) => (
                <button
                  key={chip}
                  type="button"
                  onClick={() => setQuery(chip)}
                  className="rounded-full border border-gold-antique/25 bg-indigo-deep/70 px-3 py-1.5 text-xs text-sandstone-beige transition-colors hover:border-saffron-warm hover:text-ivory"
                >
                  {chip}
                </button>
              )
            )}
          </div>
        </div>

        {/* Multi-hierarchy Search Console */}
        <form
          onSubmit={runSearch}
          className="mt-10 rounded-3xl border border-gold-antique/25 bg-indigo-deep/80 p-5 shadow-editorial md:p-7"
        >
          <div className="grid gap-4 md:grid-cols-12">
            <div className="relative md:col-span-5">
              <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-gold-champagne" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search business, product, service, or landmark..."
                aria-label="Search local businesses"
                className="w-full rounded-2xl border border-gold-antique/25 bg-indigo-midnight py-3 pl-11 pr-4 text-sm text-ivory placeholder:text-sandstone-beige/50 focus:border-saffron-warm focus:outline-none"
              />
            </div>

            <div className="md:col-span-4">
              <select
                value={stateUtId}
                onChange={(e) => {
                  setStateUtId(e.target.value);
                  setDistrict("");
                  setCity("");
                }}
                aria-label="Filter by State or Union Territory"
                className="w-full rounded-2xl border border-gold-antique/25 bg-indigo-midnight px-4 py-3 text-sm text-ivory focus:border-saffron-warm focus:outline-none"
              >
                <option value="">All India (28 States & 8 UTs)</option>
                {ALL_INDIA_REGIONS.map((region) => (
                  <option key={region.geo.id} value={region.geo.id}>
                    {region.geo.name} (
                    {region.geo.kind === "union_territory" ? "UT" : "State"})
                  </option>
                ))}
              </select>
            </div>

            <div className="md:col-span-3">
              <button
                type="submit"
                disabled={loading}
                className="flex w-full items-center justify-center gap-2 rounded-2xl bg-saffron-warm px-6 py-3 text-sm font-semibold text-indigo-midnight transition-transform hover:scale-[1.01] disabled:opacity-60"
              >
                <Filter className="h-4 w-4" />
                {loading ? "Searching..." : "Search Directory"}
              </button>
            </div>
          </div>

          {/* Granular Hierarchy & Trust Filters */}
          <div className="mt-4 grid gap-3 border-t border-gold-antique/15 pt-4 sm:grid-cols-2 lg:grid-cols-6">
            <input
              type="text"
              value={district}
              onChange={(e) => setDistrict(e.target.value)}
              list="district-suggestions"
              placeholder="District"
              aria-label="District"
              className="rounded-xl border border-gold-antique/20 bg-indigo-midnight/85 px-3 py-2 text-xs text-ivory placeholder:text-sandstone-beige/50 focus:border-saffron-warm focus:outline-none"
            />
            <datalist id="district-suggestions">
              {activeState?.geo.featuredDistricts.map((d) => (
                <option key={d} value={d} />
              ))}
            </datalist>

            <input
              type="text"
              value={city}
              onChange={(e) => setCity(e.target.value)}
              list="city-suggestions"
              placeholder="City / Town / Village"
              aria-label="City or Town"
              className="rounded-xl border border-gold-antique/20 bg-indigo-midnight/85 px-3 py-2 text-xs text-ivory placeholder:text-sandstone-beige/50 focus:border-saffron-warm focus:outline-none"
            />
            <datalist id="city-suggestions">
              {activeState?.geo.featuredCities.map((c) => (
                <option key={c} value={c} />
              ))}
            </datalist>

            <input
              type="text"
              value={locality}
              onChange={(e) => setLocality(e.target.value)}
              placeholder="Locality / Neighbourhood"
              aria-label="Locality"
              className="rounded-xl border border-gold-antique/20 bg-indigo-midnight/85 px-3 py-2 text-xs text-ivory placeholder:text-sandstone-beige/50 focus:border-saffron-warm focus:outline-none"
            />

            <input
              type="text"
              inputMode="numeric"
              maxLength={6}
              value={pinCode}
              onChange={(e) => setPinCode(e.target.value.replace(/\D/g, ""))}
              placeholder="6-digit PIN Code"
              aria-label="PIN Code"
              className="rounded-xl border border-gold-antique/20 bg-indigo-midnight/85 px-3 py-2 text-xs text-ivory placeholder:text-sandstone-beige/50 focus:border-saffron-warm focus:outline-none"
            />

            <select
              value={businessType}
              onChange={(e) =>
                setBusinessType(e.target.value as BusinessType | "all")
              }
              aria-label="Business Type"
              className="rounded-xl border border-gold-antique/20 bg-indigo-midnight/85 px-3 py-2 text-xs text-ivory focus:border-saffron-warm focus:outline-none"
            >
              {BUSINESS_TYPES.map((t) => (
                <option key={t.value} value={t.value}>
                  {t.label}
                </option>
              ))}
            </select>

            <div className="flex gap-2">
              <select
                value={verificationStatus}
                onChange={(e) =>
                  setVerificationStatus(
                    e.target.value as VerificationStatus | "all"
                  )
                }
                aria-label="Verification Status"
                className="w-1/2 rounded-xl border border-gold-antique/20 bg-indigo-midnight/85 px-2.5 py-2 text-xs text-ivory focus:border-saffron-warm focus:outline-none"
              >
                <option value="all">Any Status</option>
                <option value="verified">Verified Only</option>
              </select>

              <select
                value={minRating}
                onChange={(e) => setMinRating(Number(e.target.value))}
                aria-label="Minimum Rating"
                className="w-1/2 rounded-xl border border-gold-antique/20 bg-indigo-midnight/85 px-2.5 py-2 text-xs text-ivory focus:border-saffron-warm focus:outline-none"
              >
                <option value={0}>Any Rating</option>
                <option value={4}>4★ & up</option>
                <option value={4.5}>4.5★ & up</option>
              </select>
            </div>
          </div>
        </form>

        {/* Results / Honest Empty & Database Integration State */}
        <div className="mt-8">
          {result && result.items.length > 0 ? (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {result.items.map((biz) => (
                <BusinessDiscoveryCard key={biz.id} business={biz} />
              ))}
            </div>
          ) : (
            <div className="rounded-3xl border border-gold-antique/20 bg-indigo-deep/55 p-8">
              <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
                <div className="max-w-2xl">
                  <div className="inline-flex items-center gap-2 rounded-full border border-emerald-jade/40 bg-emerald-forest/25 px-3 py-1 text-xs font-medium text-emerald-jade">
                    <Database className="h-3.5 w-3.5" />
                    No Fabricated Demo Businesses Shown
                  </div>
                  <h3 className="mt-3 font-serif text-2xl font-semibold text-ivory">
                    {activeState
                      ? `Ready to query verified businesses in ${activeState.geo.name}`
                      : "Connected to LocalRoots Business Search Adapter"}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-sandstone-beige/80">
                    {result?.notice ??
                      "Connect your Supabase project credentials (.env.local) and imported LGD geography tables so live verified businesses appear here without placeholder records."}
                  </p>

                  {activeState && (
                    <div className="mt-4 flex flex-wrap gap-2">
                      {activeState.localBusinessFocus.map((focus) => (
                        <button
                          key={focus}
                          type="button"
                          onClick={() => setQuery(focus)}
                          className="inline-flex items-center gap-1.5 rounded-full border border-gold-antique/25 bg-indigo-midnight px-3 py-1 text-xs text-gold-champagne hover:border-saffron-warm"
                        >
                          <MapPin className="h-3 w-3 text-saffron-amber" />
                          {focus}
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                <div className="flex flex-col gap-2.5">
                  <Link
                    href="/vendor"
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-saffron-warm px-5 py-2.5 text-xs font-semibold text-indigo-midnight"
                  >
                    <Store className="h-4 w-4" />
                    Register a Local Business
                  </Link>
                  <Link
                    href="/admin"
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-gold-antique/35 px-5 py-2.5 text-xs font-semibold text-ivory"
                  >
                    <ShieldCheck className="h-4 w-4 text-gold-champagne" />
                    Review Verification Flow
                  </Link>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
