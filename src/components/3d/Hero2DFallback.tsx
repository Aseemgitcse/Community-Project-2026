"use client";

import type { StateCulturalProfile } from "@/types/india";

interface Hero2DFallbackProps {
  activeRegion: StateCulturalProfile;
}

/**
 * Accessible, zero-WebGL fallback background providing rich gradient depth
 * and subtle architectural contour rings when WebGL is unavailable.
 */
export function Hero2DFallback({ activeRegion }: Hero2DFallbackProps) {
  return (
    <div
      className="absolute inset-0 overflow-hidden transition-colors duration-700"
      style={{
        background: `radial-gradient(circle at 50% 35%, ${activeRegion.themePalette.primary}22 0%, ${activeRegion.themePalette.atmosphere} 65%, #0B1020 100%)`,
      }}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 1200 800"
        className="h-full w-full opacity-25"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <radialGradient id="lr-glow" cx="50%" cy="45%" r="50%">
            <stop offset="0%" stopColor={activeRegion.themePalette.secondary} stopOpacity="0.45" />
            <stop offset="100%" stopColor="#0B1020" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="1200" height="800" fill="url(#lr-glow)" />
        {[140, 220, 310, 410, 520].map((r, idx) => (
          <circle
            key={r}
            cx="600"
            cy="390"
            r={r}
            fill="none"
            stroke="#C9A24D"
            strokeWidth="0.8"
            strokeDasharray={idx % 2 === 0 ? "6 8" : "2 10"}
            opacity={0.4 - idx * 0.06}
          />
        ))}
        {/* Stylized mountain & arch horizon silhouette */}
        <path
          d="M0 640 L180 560 L340 605 L520 480 L680 570 L860 510 L1040 595 L1200 545 L1200 800 L0 800 Z"
          fill="#0B1020"
          opacity="0.72"
        />
      </svg>
    </div>
  );
}
