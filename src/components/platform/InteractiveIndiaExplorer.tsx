"use client";

import { Compass, MapPin, Search, Sparkles } from "lucide-react";
import { useMemo, useState } from "react";
import { InteractiveIndiaGlobe } from "@/components/3d/InteractiveIndiaGlobe";
import { StateCulturalCard } from "@/components/cultural/StateCulturalCard";
import { ALL_INDIA_REGIONS, INDIA_COVERAGE_STATS } from "@/data/india";
import type { MacroZone, StateCulturalProfile } from "@/types/india";

const ZONES: Array<MacroZone | "All"> = [
  "All",
  "North",
  "West",
  "South",
  "East",
  "Central",
  "Northeast",
  "Islands",
];

interface InteractiveIndiaExplorerProps {
  onSelectRegion: (region: StateCulturalProfile) => void;
  onSearchStateBusinesses: (region: StateCulturalProfile) => void;
}

export function InteractiveIndiaExplorer({
  onSelectRegion,
  onSearchStateBusinesses,
}: InteractiveIndiaExplorerProps) {
  const [selectedRegion, setSelectedRegion] = useState<StateCulturalProfile>(
    ALL_INDIA_REGIONS[0]
  );
  const [zoneFilter, setZoneFilter] = useState<MacroZone | "All">("All");
  const [kindFilter, setKindFilter] = useState<"all" | "state" | "union_territory">("all");
  const [searchText, setSearchText] = useState("");
  const [showAllGrid, setShowAllGrid] = useState(false);

  const filteredRegions = useMemo(() => {
    const q = searchText.trim().toLowerCase();
    return ALL_INDIA_REGIONS.filter((r) => {
      if (zoneFilter !== "All" && r.geo.macroZone !== zoneFilter) return false;
      if (kindFilter !== "all" && r.geo.kind !== kindFilter) return false;
      if (!q) return true;
      return (
        r.geo.name.toLowerCase().includes(q) ||
        r.geo.capital.toLowerCase().includes(q) ||
        r.geo.featuredCities.some((c) => c.toLowerCase().includes(q)) ||
        r.items.some((i) => i.name.toLowerCase().includes(q))
      );
    });
  }, [zoneFilter, kindFilter, searchText]);

  const visibleGrid = showAllGrid
    ? filteredRegions
    : filteredRegions.slice(0, 9);

  return (
    <section
      id="india-explorer"
      className="relative z-20 border-t border-gold-antique/20 bg-gradient-to-b from-indigo-midnight via-indigo-deep/80 to-indigo-midnight px-6 py-24 md:px-12 lg:px-20"
    >
      <div className="mx-auto max-w-7xl">
        {/* Scene 12 Header */}
        <div className="max-w-3xl">
          <span className="text-xs font-semibold uppercase tracking-[0.22em] text-saffron-amber">
            SCENE 12 — DISCOVER THE ENTIRE INDIA
          </span>
          <h2 className="mt-3 font-serif text-4xl font-semibold text-ivory md:text-5xl">
            Every State. Every Union Territory.
          </h2>
          <p className="mt-3 text-base leading-relaxed text-sandstone-beige/85">
            Explore all {INDIA_COVERAGE_STATS.statesCount} Indian States and{" "}
            {INDIA_COVERAGE_STATS.unionTerritoriesCount} Union Territories.
            Select any pin on the spatial map or filter below to inspect
            landmarks, cuisines, crafts, and local business hubs.
          </p>
        </div>

        {/* Map + Active Region Spotlight */}
        <div className="mt-12 grid items-center gap-8 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <InteractiveIndiaGlobe
              regions={ALL_INDIA_REGIONS}
              selectedRegion={selectedRegion}
              onSelectRegion={setSelectedRegion}
            />
          </div>

          <div className="glass-panel rounded-3xl p-6 shadow-editorial md:p-8 lg:col-span-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="rounded-full bg-saffron-warm/15 px-3 py-1 text-xs font-semibold text-saffron-glow">
                {selectedRegion.geo.kind === "union_territory"
                  ? "Union Territory"
                  : "State"}{" "}
                · {selectedRegion.geo.id}
              </span>
              <span className="text-xs text-sandstone-beige/75">
                {selectedRegion.geo.macroZone} India · Capital:{" "}
                {selectedRegion.geo.capital}
              </span>
            </div>

            <h3 className="mt-4 font-serif text-3xl font-semibold text-ivory md:text-4xl">
              {selectedRegion.geo.name}
            </h3>
            <p className="mt-2 font-serif text-lg italic text-gold-champagne">
              {selectedRegion.tagline}
            </p>
            <p className="mt-3 text-sm leading-relaxed text-sandstone-beige/85">
              {selectedRegion.editorialIntro}
            </p>

            {/* Districts & Cities */}
            <div className="mt-5">
              <p className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-gold-champagne">
                <MapPin className="h-3.5 w-3.5 text-saffron-amber" />
                Featured Districts & Cities
              </p>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {selectedRegion.geo.featuredCities.map((city) => (
                  <span
                    key={city}
                    className="rounded-lg border border-gold-antique/20 bg-indigo-midnight/80 px-2.5 py-1 text-xs text-ivory/90"
                  >
                    {city}
                  </span>
                ))}
              </div>
            </div>

            {/* Cultural Snapshot */}
            <div className="mt-5 space-y-2">
              <p className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-gold-champagne">
                <Sparkles className="h-3.5 w-3.5 text-saffron-amber" />
                Landmarks, Cuisine & Crafts
              </p>
              <div className="grid gap-2 sm:grid-cols-2">
                {selectedRegion.items.slice(0, 4).map((item) => (
                  <div
                    key={item.id}
                    className="rounded-xl border border-gold-antique/15 bg-indigo-midnight/70 p-3"
                  >
                    <p className="text-[10px] uppercase tracking-wider text-saffron-amber">
                      {item.category.replace("_", " ")}
                    </p>
                    <p className="mt-0.5 text-sm font-semibold text-ivory">
                      {item.name}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => onSelectRegion(selectedRegion)}
                className="inline-flex items-center gap-2 rounded-full bg-gold-antique px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-indigo-midnight transition-transform hover:scale-[1.02]"
              >
                <Compass className="h-4 w-4" />
                Open Cultural Collage
              </button>
              <button
                type="button"
                onClick={() => onSearchStateBusinesses(selectedRegion)}
                className="inline-flex items-center gap-2 rounded-full border border-saffron-warm/60 px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-saffron-glow transition-colors hover:bg-saffron-warm hover:text-indigo-midnight"
              >
                Explore Local Businesses
              </button>
            </div>
          </div>
        </div>

        {/* All 36 State & UT Cultural Discovery Cards */}
        <div className="mt-16">
          <div className="flex flex-col gap-4 rounded-3xl border border-gold-antique/20 bg-indigo-deep/65 p-4 md:flex-row md:items-center md:justify-between md:p-5">
            <div className="flex flex-wrap items-center gap-2">
              {ZONES.map((zone) => (
                <button
                  key={zone}
                  type="button"
                  onClick={() => setZoneFilter(zone)}
                  className={`rounded-full px-3 py-1.5 text-xs font-medium transition-colors ${
                    zoneFilter === zone
                      ? "bg-saffron-warm text-indigo-midnight"
                      : "border border-gold-antique/20 text-sandstone-beige hover:border-gold-antique/50"
                  }`}
                >
                  {zone}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <select
                value={kindFilter}
                onChange={(e) =>
                  setKindFilter(
                    e.target.value as "all" | "state" | "union_territory"
                  )
                }
                aria-label="Filter states or union territories"
                className="rounded-full border border-gold-antique/25 bg-indigo-midnight px-3.5 py-1.5 text-xs text-ivory focus:border-saffron-warm focus:outline-none"
              >
                <option value="all">All 36 Regions</option>
                <option value="state">28 States</option>
                <option value="union_territory">8 Union Territories</option>
              </select>

              <div className="relative">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-sandstone-beige/60" />
                <input
                  type="text"
                  value={searchText}
                  onChange={(e) => setSearchText(e.target.value)}
                  placeholder="Filter state, city, craft..."
                  className="w-52 rounded-full border border-gold-antique/25 bg-indigo-midnight py-1.5 pl-8 pr-3 text-xs text-ivory placeholder:text-sandstone-beige/50 focus:border-saffron-warm focus:outline-none"
                />
              </div>
            </div>
          </div>

          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {visibleGrid.map((region) => (
              <StateCulturalCard
                key={region.geo.id}
                region={region}
                onExplore={onSelectRegion}
              />
            ))}
          </div>

          {filteredRegions.length > 9 && (
            <div className="mt-10 text-center">
              <button
                type="button"
                onClick={() => setShowAllGrid((prev) => !prev)}
                className="rounded-full border border-gold-antique/40 bg-indigo-deep px-7 py-3 text-xs font-semibold uppercase tracking-wider text-gold-champagne transition-colors hover:border-saffron-warm hover:text-ivory"
              >
                {showAllGrid
                  ? "Show Compact Selection"
                  : `View All ${filteredRegions.length} Regions`}
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
