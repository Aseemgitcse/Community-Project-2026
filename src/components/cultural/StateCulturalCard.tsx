"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Compass, Sparkles } from "lucide-react";
import { CulturalMotifArtwork } from "@/components/cultural/CulturalMotifArtwork";
import type { StateCulturalProfile } from "@/types/india";

interface StateCulturalCardProps {
  region: StateCulturalProfile;
  onExplore: (region: StateCulturalProfile) => void;
}

/**
 * State Cultural Discovery Card featuring independent multi-layer hover parallax
 * across landmarks, food, and handicrafts.
 */
export function StateCulturalCard({
  region,
  onExplore,
}: StateCulturalCardProps) {
  const hero = region.items[0];
  const secondary = region.items[1];
  const landmarkCount = region.items.filter(
    (i) => i.category === "monument" || i.category === "tourism"
  ).length;
  const craftCount = region.items.filter(
    (i) => i.category === "handicraft" || i.category === "textile"
  ).length;

  return (
    <motion.article
      whileHover={{ y: -6 }}
      transition={{ type: "spring", stiffness: 260, damping: 22 }}
      className="group relative flex flex-col overflow-hidden rounded-3xl border border-gold-antique/20 bg-indigo-deep/80 p-4 shadow-card transition-colors duration-300 hover:border-saffron-warm/55"
    >
      {/* Dynamic hover background sheen */}
      <div
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{
          background: `radial-gradient(circle at 80% 15%, ${region.themePalette.primary}25 0%, transparent 65%)`,
        }}
      />

      {/* Multi-layer parallax collage preview */}
      <div className="relative mb-4 h-44 overflow-hidden rounded-2xl border border-gold-antique/20 bg-indigo-midnight">
        {hero && (
          <div className="h-full w-full transition-transform duration-700 group-hover:scale-105">
            <CulturalMotifArtwork
              category={hero.category}
              shape={hero.proceduralShape}
              accentHex={hero.accentHex}
              secondaryHex={region.themePalette.secondary}
              title={hero.name}
            />
          </div>
        )}

        {/* Secondary floating cutout layer shifts independently on hover */}
        {secondary && (
          <div className="absolute bottom-2.5 right-2.5 h-16 w-16 overflow-hidden rounded-xl border border-gold-antique/40 bg-indigo-midnight/90 shadow-lg transition-transform duration-500 group-hover:-translate-y-1.5 group-hover:translate-x-1 group-hover:rotate-3">
            <CulturalMotifArtwork
              category={secondary.category}
              shape={secondary.proceduralShape}
              accentHex={secondary.accentHex}
              secondaryHex={region.themePalette.primary}
              title={secondary.name}
            />
          </div>
        )}

        <div className="absolute left-3 top-3 flex items-center gap-1.5">
          <span className="rounded-full bg-indigo-midnight/85 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-gold-champagne backdrop-blur">
            {region.geo.kind === "union_territory" ? "Union Territory" : "State"}
          </span>
          <span className="rounded-full bg-indigo-midnight/85 px-2 py-0.5 text-[10px] text-sandstone-beige/85 backdrop-blur">
            {region.geo.macroZone}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="relative z-10 flex flex-1 flex-col">
        <div className="flex items-start justify-between gap-2">
          <div>
            <h3 className="font-serif text-2xl font-semibold text-ivory">
              {region.geo.name}
            </h3>
            <p className="text-xs text-sandstone-beige/70">
              Capital: {region.geo.capital}
            </p>
          </div>
          <span className="inline-flex items-center gap-1 rounded-full border border-gold-antique/25 px-2 py-0.5 text-[10px] text-gold-champagne">
            <Sparkles className="h-3 w-3 text-saffron-amber" />
            {region.items.length}
          </span>
        </div>

        <p className="mt-2.5 line-clamp-2 text-sm text-sandstone-beige/85">
          {region.tagline}
        </p>

        {/* Highlights summary */}
        <div className="mt-3 flex flex-wrap gap-1.5">
          {region.items.slice(0, 3).map((item) => (
            <span
              key={item.id}
              className="rounded-lg border border-gold-antique/15 bg-indigo-midnight/65 px-2 py-1 text-[11px] text-ivory/90"
            >
              {item.name}
            </span>
          ))}
        </div>

        <div className="mt-auto flex items-center justify-between border-t border-gold-antique/15 pt-3.5 text-xs text-sandstone-beige/70">
          <span className="inline-flex items-center gap-1">
            <Compass className="h-3.5 w-3.5 text-emerald-jade" />
            {landmarkCount} Landmarks · {craftCount} Crafts
          </span>

          <button
            type="button"
            onClick={() => onExplore(region)}
            className="inline-flex items-center gap-1 rounded-full bg-saffron-warm/15 px-3 py-1.5 font-semibold text-saffron-glow transition-colors hover:bg-saffron-warm hover:text-indigo-midnight"
          >
            Explore
            <ArrowUpRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </motion.article>
  );
}
