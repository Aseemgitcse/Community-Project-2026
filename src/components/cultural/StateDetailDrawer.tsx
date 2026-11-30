"use client";

import { AnimatePresence, motion } from "framer-motion";
import { MapPin, Sparkles, Store, X } from "lucide-react";
import Link from "next/link";
import { CulturalCollage } from "@/components/cultural/CulturalCollage";
import type { StateCulturalProfile } from "@/types/india";

interface StateDetailDrawerProps {
  region: StateCulturalProfile | null;
  onClose: () => void;
  onSearchBusinesses?: (region: StateCulturalProfile) => void;
}

export function StateDetailDrawer({
  region,
  onClose,
  onSearchBusinesses,
}: StateDetailDrawerProps) {
  return (
    <AnimatePresence>
      {region && (
        <div
          className="fixed inset-0 z-50 flex justify-end bg-black/70 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={`${region.geo.name} cultural details`}
        >
          <div className="absolute inset-0" onClick={onClose} />

          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 28, stiffness: 260 }}
            className="relative z-10 flex h-full w-full max-w-2xl flex-col overflow-y-auto border-l border-gold-antique/25 bg-indigo-midnight p-6 shadow-2xl md:p-8"
          >
            <div className="flex items-start justify-between gap-4 border-b border-gold-antique/20 pb-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-saffron-amber">
                  {region.geo.kind === "union_territory"
                    ? "Union Territory"
                    : "Indian State"}{" "}
                  · {region.geo.id}
                </p>
                <h2 className="mt-1 font-serif text-3xl font-semibold text-ivory md:text-4xl">
                  {region.geo.name}
                </h2>
                <p className="mt-1 text-sm text-sandstone-beige/80">
                  Capital: {region.geo.capital} · {region.geo.macroZone} India
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="rounded-full border border-gold-antique/30 p-2 text-sandstone-beige transition-colors hover:bg-indigo-deep hover:text-ivory"
                aria-label="Close regional explorer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <p className="mt-5 font-serif text-lg italic leading-relaxed text-sandstone-beige">
              “{region.tagline}”
            </p>
            <p className="mt-2 text-sm leading-relaxed text-sandstone-beige/85">
              {region.editorialIntro}
            </p>

            {/* Editorial Collage */}
            <div className="mt-5">
              <CulturalCollage region={region} activeStep={4} compact />
            </div>

            {/* Districts & Cities */}
            <div className="mt-6 rounded-2xl border border-gold-antique/20 bg-indigo-deep/70 p-4">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-gold-champagne">
                <MapPin className="h-4 w-4 text-saffron-warm" />
                Key Districts & Cities ({region.geo.provenance})
              </div>
              <div className="mt-3 flex flex-wrap gap-2">
                {region.geo.featuredCities.map((city) => (
                  <span
                    key={city}
                    className="rounded-full border border-gold-antique/25 bg-indigo-midnight px-3 py-1 text-xs text-ivory"
                  >
                    {city}
                  </span>
                ))}
              </div>
            </div>

            {/* Cultural Inventory */}
            <div className="mt-6 space-y-3">
              <h3 className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-gold-champagne">
                <Sparkles className="h-4 w-4 text-saffron-amber" />
                Verified Cultural & Heritage Highlights
              </h3>
              {region.items.map((item) => (
                <div
                  key={item.id}
                  className="rounded-2xl border border-gold-antique/15 bg-indigo-deep/65 p-4"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h4 className="font-serif text-lg font-semibold text-ivory">
                      {item.name}
                    </h4>
                    <span className="rounded-full bg-saffron-warm/15 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-saffron-glow">
                      {item.category.replace("_", " ")} · {item.animationType}
                    </span>
                  </div>
                  <p className="mt-1.5 text-sm text-sandstone-beige/90">
                    {item.shortDescription}
                  </p>
                  <p className="mt-1.5 text-xs text-sandstone-beige/70">
                    Significance: {item.culturalSignificance}
                  </p>
                  <p className="mt-2 text-[10px] text-sandstone-beige/50">
                    Source: {item.attribution} · {item.license}
                  </p>
                </div>
              ))}
            </div>

            {/* Local Business Focus */}
            <div className="mt-6 rounded-2xl border border-emerald-jade/30 bg-emerald-forest/20 p-4">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-emerald-jade">
                <Store className="h-4 w-4" />
                Local Business Categories to Discover
              </div>
              <ul className="mt-2.5 grid gap-1.5 text-sm text-ivory/90 sm:grid-cols-2">
                {region.localBusinessFocus.map((focus) => (
                  <li key={focus} className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-saffron-amber" />
                    {focus}
                  </li>
                ))}
              </ul>
            </div>

            {/* Actions */}
            <div className="mt-6 flex flex-wrap gap-3 border-t border-gold-antique/20 pt-5">
              {onSearchBusinesses && (
                <button
                  type="button"
                  onClick={() => {
                    onSearchBusinesses(region);
                    onClose();
                  }}
                  className="inline-flex items-center gap-2 rounded-full bg-saffron-warm px-5 py-2.5 text-sm font-semibold text-indigo-midnight transition-transform hover:scale-[1.02]"
                >
                  Search Businesses in {region.geo.name}
                </button>
              )}
              <Link
                href={`/states/${region.slug}`}
                className="inline-flex items-center gap-2 rounded-full border border-gold-antique/35 px-5 py-2.5 text-sm font-semibold text-ivory transition-colors hover:bg-indigo-deep"
              >
                Open Full State Page
              </Link>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
