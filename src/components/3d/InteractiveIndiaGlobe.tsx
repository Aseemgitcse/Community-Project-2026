"use client";

import { useMemo } from "react";
import type { StateCulturalProfile } from "@/types/india";

interface InteractiveIndiaGlobeProps {
  regions: StateCulturalProfile[];
  selectedRegion: StateCulturalProfile;
  onSelectRegion: (region: StateCulturalProfile) => void;
}

/**
 * Spatial India Explorer mapping all 28 States and 8 Union Territories
 * onto calibrated lat/lng coordinates with interactive regional pins.
 * Provides crisp SVG spatial geometry so all 36 regions remain fast,
 * accessible, and responsive on every device.
 */
export function InteractiveIndiaGlobe({
  regions,
  selectedRegion,
  onSelectRegion,
}: InteractiveIndiaGlobeProps) {
  // Project India lat (6°N–37°N) and lng (68°E–98°E) into 520x560 SVG viewBox
  const plottedRegions = useMemo(() => {
    const minLng = 67.5;
    const maxLng = 97.5;
    const minLat = 6.5;
    const maxLat = 36.8;

    return regions.map((region) => {
      const x =
        45 + ((region.geo.lng - minLng) / (maxLng - minLng)) * 430;
      const y =
        515 - ((region.geo.lat - minLat) / (maxLat - minLat)) * 470;
      return { region, x, y };
    });
  }, [regions]);

  return (
    <div className="relative flex items-center justify-center rounded-3xl border border-gold-antique/25 bg-indigo-deep/75 p-4 shadow-editorial backdrop-blur-md md:p-6">
      {/* Subtle compass grid */}
      <svg
        viewBox="0 0 520 560"
        className="h-auto w-full max-w-[520px]"
        role="img"
        aria-label="Interactive spatial map of all 28 Indian states and 8 Union Territories"
      >
        <defs>
          <radialGradient id="india-map-glow" cx="50%" cy="48%" r="50%">
            <stop offset="0%" stopColor="#C9A24D" stopOpacity="0.18" />
            <stop offset="70%" stopColor="#15614B" stopOpacity="0.08" />
            <stop offset="100%" stopColor="#0B1020" stopOpacity="0" />
          </radialGradient>
        </defs>

        <rect width="520" height="560" rx="24" fill="url(#india-map-glow)" />

        {/* Subtle longitude/latitude rings */}
        {[90, 170, 250].map((r) => (
          <circle
            key={r}
            cx="260"
            cy="280"
            r={r}
            fill="none"
            stroke="#C9A24D"
            strokeOpacity="0.12"
            strokeDasharray="4 6"
          />
        ))}

        {/* Stylized geographical landmass contour */}
        <path
          d="M175 62 L225 48 L255 88 L295 122 L345 148 L398 145 L448 135 L465 170 L432 205 L442 248 L402 252 L372 220 L338 258 L315 318 L268 388 L230 462 L208 504 L188 468 L158 388 L138 308 L102 262 L78 228 L108 192 L134 142 L152 96 Z"
          fill="#1B2447"
          fillOpacity="0.55"
          stroke="#C9A24D"
          strokeOpacity="0.32"
          strokeWidth="1.4"
        />

        {/* Regional coordinate pins */}
        {plottedRegions.map(({ region, x, y }) => {
          const isSelected = region.geo.id === selectedRegion.geo.id;
          const isUT = region.geo.kind === "union_territory";
          return (
            <g
              key={region.geo.id}
              transform={`translate(${x}, ${y})`}
              onClick={() => onSelectRegion(region)}
              className="cursor-pointer"
              role="button"
              tabIndex={0}
              aria-label={`Explore ${region.geo.name}`}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  onSelectRegion(region);
                }
              }}
            >
              {isSelected && (
                <circle
                  r={14}
                  fill={region.themePalette.secondary}
                  fillOpacity="0.25"
                />
              )}
              <circle
                r={isSelected ? 6.5 : isUT ? 4 : 4.8}
                fill={
                  isSelected
                    ? "#E07A22"
                    : isUT
                      ? "#2A8C6D"
                      : "#EAD49B"
                }
                stroke="#0B1020"
                strokeWidth="1.5"
              />
              {isSelected && (
                <text
                  x={10}
                  y={4}
                  fill="#FAF6EE"
                  fontSize="11"
                  fontWeight="600"
                  className="pointer-events-none select-none"
                >
                  {region.geo.name}
                </text>
              )}
            </g>
          );
        })}
      </svg>

      {/* Legend */}
      <div className="absolute bottom-3 left-4 right-4 flex flex-wrap items-center justify-between gap-2 rounded-xl bg-indigo-midnight/85 px-3 py-2 text-[11px] text-sandstone-beige/85 backdrop-blur">
        <span className="flex items-center gap-1.5">
          <span className="inline-block h-2.5 w-2.5 rounded-full bg-gold-champagne" />
          28 States
        </span>
        <span className="flex items-center gap-1.5">
          <span className="inline-block h-2.5 w-2.5 rounded-full bg-emerald-jade" />
          8 Union Territories
        </span>
        <span className="flex items-center gap-1.5">
          <span className="inline-block h-2.5 w-2.5 rounded-full bg-saffron-warm" />
          Active Selection
        </span>
      </div>
    </div>
  );
}
