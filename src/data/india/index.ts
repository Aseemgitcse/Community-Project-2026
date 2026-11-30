import { JOURNEY_STATES } from "@/data/india/states/journeyStates";
import { NORTHEAST_STATES } from "@/data/india/states/northeastStates";
import { OTHER_STATES } from "@/data/india/states/otherStates";
import { ALL_UNION_TERRITORIES } from "@/data/india/union-territories/allUnionTerritories";
import type { StateCulturalProfile } from "@/types/india";

export const ALL_STATES: StateCulturalProfile[] = [
  ...JOURNEY_STATES,
  ...NORTHEAST_STATES,
  ...OTHER_STATES,
];

export const ALL_INDIA_REGIONS: StateCulturalProfile[] = [
  ...ALL_STATES,
  ...ALL_UNION_TERRITORIES,
];

/**
 * The 12 curated cinematic scroll chapters connecting key regions across India.
 * Scene 12 transitions into the interactive all-36-region explorer.
 */
export const JOURNEY_SCENES: StateCulturalProfile[] = ALL_INDIA_REGIONS.filter(
  (region) => typeof region.journeySceneNumber === "number"
).sort(
  (a, b) => (a.journeySceneNumber ?? 99) - (b.journeySceneNumber ?? 99)
);

export function getRegionBySlug(slug: string): StateCulturalProfile | undefined {
  return ALL_INDIA_REGIONS.find((region) => region.slug === slug);
}

export function getRegionById(id: string): StateCulturalProfile | undefined {
  return ALL_INDIA_REGIONS.find((region) => region.geo.id === id);
}

export const INDIA_COVERAGE_STATS = {
  statesCount: ALL_STATES.length,
  unionTerritoriesCount: ALL_UNION_TERRITORIES.length,
  totalRegions: ALL_INDIA_REGIONS.length,
  totalCulturalItems: ALL_INDIA_REGIONS.reduce(
    (sum, region) => sum + region.items.length,
    0
  ),
};
