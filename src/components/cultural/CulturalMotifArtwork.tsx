"use client";

import type { CulturalCategory, Procedural3DShape } from "@/types/india";

interface CulturalMotifArtworkProps {
  category: CulturalCategory;
  shape?: Procedural3DShape;
  accentHex: string;
  secondaryHex: string;
  title: string;
}

/**
 * Curated geometric architectural & craft vector artwork used in editorial
 * collage frames when photographic imageRef assets are not yet attached.
 */
export function CulturalMotifArtwork({
  category,
  shape,
  accentHex,
  secondaryHex,
  title,
}: CulturalMotifArtworkProps) {
  return (
    <div
      className="relative flex h-full w-full items-center justify-center overflow-hidden"
      style={{
        background: `linear-gradient(145deg, ${accentHex}26 0%, #121933 62%, ${secondaryHex}30 100%)`,
      }}
    >
      <svg
        viewBox="0 0 240 240"
        className="h-4/5 w-4/5 opacity-85"
        role="img"
        aria-label={title}
      >
        <defs>
          <linearGradient id={`grad-${shape ?? category}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor={accentHex} stopOpacity="0.92" />
            <stop offset="100%" stopColor={secondaryHex} stopOpacity="0.85" />
          </linearGradient>
        </defs>

        {/* Subtle mandala grid */}
        <circle
          cx="120"
          cy="120"
          r="92"
          fill="none"
          stroke={accentHex}
          strokeOpacity="0.22"
          strokeDasharray="4 6"
        />
        <circle
          cx="120"
          cy="120"
          r="64"
          fill="none"
          stroke="#FAF6EE"
          strokeOpacity="0.14"
        />

        {category === "monument" || shape === "jharokha_palace" || shape === "marble_dome" || shape === "temple_gopuram" ? (
          <g fill={`url(#grad-${shape ?? category})`} stroke="#FAF6EE" strokeOpacity="0.35" strokeWidth="1.2">
            {/* Layered traditional arch & dome silhouette */}
            <path d="M52 190 L52 110 Q52 72 120 44 Q188 72 188 110 L188 190 Z" fillOpacity="0.32" />
            <path d="M76 190 L76 122 Q76 92 120 74 Q164 92 164 122 L164 190 Z" fillOpacity="0.6" />
            <path d="M100 190 L100 142 Q100 122 120 112 Q140 122 140 142 L140 190 Z" fill="#0B1020" fillOpacity="0.7" />
            <circle cx="120" cy="36" r="6" fill="#C9A24D" />
          </g>
        ) : category === "food" ? (
          <g stroke="#FAF6EE" strokeOpacity="0.4" strokeWidth="1.2">
            {/* Traditional thali platter */}
            <circle cx="120" cy="126" r="66" fill={accentHex} fillOpacity="0.25" />
            <circle cx="120" cy="126" r="52" fill="none" stroke={secondaryHex} strokeWidth="2" />
            <circle cx="120" cy="134" r="22" fill={secondaryHex} fillOpacity="0.55" />
            {[
              [90, 96],
              [120, 86],
              [150, 96],
              [84, 134],
              [156, 134],
            ].map(([cx, cy], i) => (
              <circle key={i} cx={cx} cy={cy} r="12" fill={accentHex} fillOpacity="0.65" />
            ))}
          </g>
        ) : category === "textile" || category === "handicraft" ? (
          <g fill="none" stroke={accentHex} strokeWidth="1.8">
            {/* Woven ikat / geometric loom motif */}
            <polygon points="120,42 192,120 120,198 48,120" fill={accentHex} fillOpacity="0.2" />
            <polygon points="120,66 168,120 120,174 72,120" stroke={secondaryHex} strokeWidth="2" />
            <polygon points="120,90 144,120 120,150 96,120" fill="#FAF6EE" fillOpacity="0.22" />
            <circle cx="120" cy="120" r="8" fill={secondaryHex} />
          </g>
        ) : category === "landscape" || category === "flora_agriculture" ? (
          <g>
            <circle cx="164" cy="74" r="18" fill={secondaryHex} fillOpacity="0.65" />
            <path
              d="M28 178 L78 106 L116 148 L152 88 L212 178 Z"
              fill={accentHex}
              fillOpacity="0.45"
              stroke="#FAF6EE"
              strokeOpacity="0.3"
            />
            <path
              d="M28 190 Q90 172 150 188 T214 184"
              fill="none"
              stroke={secondaryHex}
              strokeWidth="2.5"
            />
          </g>
        ) : (
          <g>
            {/* Classical medallion / lamp motif */}
            <path
              d="M120 46 C142 74 166 96 166 130 C166 158 146 180 120 180 C94 180 74 158 74 130 C74 96 98 74 120 46 Z"
              fill={accentHex}
              fillOpacity="0.38"
              stroke={secondaryHex}
              strokeWidth="1.8"
            />
            <circle cx="120" cy="124" r="18" fill={secondaryHex} fillOpacity="0.7" />
          </g>
        )}
      </svg>

      {/* Subtle woven texture lines */}
      <div
        className="pointer-events-none absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            "repeating-linear-gradient(45deg, rgba(250,246,238,0.06) 0px, rgba(250,246,238,0.06) 1px, transparent 1px, transparent 10px)",
        }}
      />
    </div>
  );
}
