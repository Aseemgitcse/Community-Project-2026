"use client";

import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import { CulturalMotifArtwork } from "@/components/cultural/CulturalMotifArtwork";
import type { CollagePreset, CulturalItem, StateCulturalProfile } from "@/types/india";

interface CulturalCollageProps {
  region: StateCulturalProfile;
  activeStep?: number; // 0..7 storytelling sequence phase
  compact?: boolean;
  onSelectItem?: (item: CulturalItem) => void;
}

function getHeroMaskClass(preset: CollagePreset): string {
  switch (preset) {
    case "sandstone-jharokha":
    case "marble-symmetry":
    case "deccan-minar":
      return "mask-arch";
    case "salt-stepwell":
    case "dravidian-stone":
      return "mask-stepwell";
    case "backwater-mist":
    case "emerald-canopy":
      return "mask-wave";
    case "alpine-crest":
    case "royal-ghats":
      return "mask-octa";
    default:
      return "rounded-3xl";
  }
}

/**
 * Mixed-media editorial cultural collage composition.
 * Each state receives an asymmetric magazine-grade layout combining
 * hero landmark masks, food & craft cutouts, editorial annotations,
 * and independently animated floating objects.
 */
export function CulturalCollage({
  region,
  activeStep = 3,
  compact = false,
  onSelectItem,
}: CulturalCollageProps) {
  const heroItem = region.items[0];
  const secondaryItems = region.items.slice(1, compact ? 3 : 5);
  const heroMask = getHeroMaskClass(region.collagePreset);
  const detached = activeStep >= 2;

  return (
    <div
      className={`relative overflow-hidden rounded-3xl border border-gold-antique/25 bg-indigo-deep/70 p-4 shadow-editorial backdrop-blur-md ${
        compact ? "min-h-[240px]" : "min-h-[420px] md:min-h-[490px]"
      }`}
    >
      {/* Regional colour aura */}
      <div
        className="pointer-events-none absolute -right-12 -top-12 h-56 w-56 rounded-full blur-3xl transition-colors duration-700"
        style={{ backgroundColor: `${region.themePalette.primary}30` }}
      />
      <div
        className="pointer-events-none absolute -bottom-14 -left-10 h-56 w-56 rounded-full blur-3xl transition-colors duration-700"
        style={{ backgroundColor: `${region.themePalette.secondary}26` }}
      />

      {/* Editorial header strip */}
      <div className="relative z-10 mb-3 flex items-center justify-between gap-2 border-b border-gold-antique/15 pb-2.5">
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-gold-champagne/80">
            {region.geo.macroZone} India · {region.geo.stateUtCode}
          </p>
          <h4 className="font-serif text-lg font-semibold text-ivory md:text-xl">
            {region.geo.name} Cultural Folio
          </h4>
        </div>
        <span className="inline-flex items-center gap-1 rounded-full border border-gold-antique/30 bg-indigo-midnight/75 px-2.5 py-1 text-[11px] text-gold-champagne">
          <Sparkles className="h-3 w-3 text-saffron-amber" />
          {region.items.filter((i) => i.has3DAsset).length} 3D Objects
        </span>
      </div>

      {/* Asymmetric mixed-media canvas */}
      <div
        className={`relative z-10 grid gap-3 ${
          compact ? "grid-cols-12" : "grid-cols-12 items-stretch"
        }`}
      >
        {/* Hero Monument / Landscape Frame */}
        {heroItem && (
          <motion.button
            type="button"
            onClick={() => onSelectItem?.(heroItem)}
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{
              opacity: 1,
              scale: detached ? 1.02 : 1,
              y: detached ? -4 : 0,
            }}
            transition={{ duration: 0.6 }}
            className={`group relative col-span-12 text-left focus:outline-none md:col-span-7 ${
              compact ? "h-44" : "h-64 md:h-80"
            }`}
          >
            <div
              className={`h-full w-full overflow-hidden border border-gold-antique/30 shadow-card transition-transform duration-500 group-hover:scale-[1.02] ${heroMask}`}
            >
              <CulturalMotifArtwork
                category={heroItem.category}
                shape={heroItem.proceduralShape}
                accentHex={heroItem.accentHex}
                secondaryHex={region.themePalette.secondary}
                title={heroItem.name}
              />
            </div>

            {/* Editorial annotation ribbon */}
            <div className="absolute bottom-3 left-3 right-3 rounded-2xl border border-gold-antique/25 bg-indigo-midnight/88 px-3.5 py-2.5 backdrop-blur-md">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[10px] font-semibold uppercase tracking-widest text-saffron-amber">
                  {heroItem.category.replace("_", " ")} · {heroItem.animationType}
                </span>
                {heroItem.districtOrCity && (
                  <span className="text-[10px] text-sandstone-beige/75">
                    {heroItem.districtOrCity}
                  </span>
                )}
              </div>
              <p className="mt-0.5 font-serif text-base font-semibold text-ivory">
                {heroItem.name}
              </p>
              {!compact && (
                <p className="mt-0.5 line-clamp-2 text-xs text-sandstone-beige/80">
                  {heroItem.shortDescription}
                </p>
              )}
            </div>
          </motion.button>
        )}

        {/* Secondary Overlapping Craft / Food / Art Cutouts */}
        <div className="col-span-12 grid grid-cols-2 gap-2.5 md:col-span-5">
          {secondaryItems.map((item, idx) => {
            const floatOffset = detached ? (idx % 2 === 0 ? -6 : 6) : 0;
            const cutoutMask =
              idx === 0
                ? "rounded-tr-[2.2rem] rounded-bl-[2.2rem] rounded-tl-xl rounded-br-xl"
                : idx === 1
                  ? "rounded-full"
                  : idx === 2
                    ? "mask-octa"
                    : "rounded-2xl";

            return (
              <motion.button
                key={item.id}
                type="button"
                onClick={() => onSelectItem?.(item)}
                animate={{ y: floatOffset }}
                whileHover={{ y: floatOffset - 5, scale: 1.03 }}
                transition={{ type: "spring", stiffness: 200, damping: 20 }}
                className={`group relative flex flex-col justify-between overflow-hidden border border-gold-antique/25 bg-indigo-midnight/75 p-2.5 text-left shadow-card ${
                  compact ? "h-36" : "h-40"
                } ${cutoutMask}`}
              >
                <div className="absolute inset-0 opacity-75 transition-opacity group-hover:opacity-95">
                  <CulturalMotifArtwork
                    category={item.category}
                    shape={item.proceduralShape}
                    accentHex={item.accentHex}
                    secondaryHex={region.themePalette.primary}
                    title={item.name}
                  />
                </div>

                <div className="relative z-10 flex items-center justify-between">
                  <span className="rounded-full bg-indigo-midnight/85 px-2 py-0.5 text-[9px] font-semibold uppercase tracking-wider text-gold-champagne">
                    {item.category.replace("_", " ")}
                  </span>
                  {item.has3DAsset && (
                    <span className="rounded-full bg-saffron-warm/90 px-1.5 py-0.5 text-[9px] font-bold text-indigo-midnight">
                      3D
                    </span>
                  )}
                </div>

                <div className="relative z-10 rounded-xl bg-indigo-midnight/85 px-2.5 py-1.5 backdrop-blur-sm">
                  <p className="line-clamp-1 text-xs font-semibold text-ivory">
                    {item.name}
                  </p>
                  <p className="text-[10px] text-sandstone-beige/70">
                    {item.animationType} motion
                  </p>
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* Provenance & attribution footer */}
      {!compact && (
        <div className="relative z-10 mt-3 flex flex-wrap items-center justify-between gap-2 text-[11px] text-sandstone-beige/65">
          <span>{region.geo.provenance}</span>
          <span>Click any element to inspect cultural details</span>
        </div>
      )}
    </div>
  );
}
