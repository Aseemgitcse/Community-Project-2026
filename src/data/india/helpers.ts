import type {
  AnimationBehavior,
  CulturalCategory,
  CulturalItem,
  Procedural3DShape,
} from "@/types/india";

interface ItemInput {
  id: string;
  name: string;
  stateOrUt: string;
  districtOrCity?: string;
  category: CulturalCategory;
  shortDescription: string;
  culturalSignificance: string;
  proceduralShape?: Procedural3DShape;
  animationType?: AnimationBehavior;
  visualPriority?: 1 | 2 | 3;
  accentHex?: string;
  attribution?: string;
  license?: string;
}

export function createCulturalItem(input: ItemInput): CulturalItem {
  return {
    id: input.id,
    name: input.name,
    stateOrUt: input.stateOrUt,
    districtOrCity: input.districtOrCity,
    category: input.category,
    shortDescription: input.shortDescription,
    culturalSignificance: input.culturalSignificance,
    attribution: input.attribution ?? "LocalRoots Curated Cultural Registry (SVG/3D Procedural Asset)",
    license: input.license ?? "Platform Original Procedural Asset — Photographic slots ready for CC-BY / Open Govt India media",
    has3DAsset: Boolean(input.proceduralShape),
    proceduralShape: input.proceduralShape,
    animationType: input.animationType ?? "FLOAT",
    visualPriority: input.visualPriority ?? 2,
    accentHex: input.accentHex ?? "#C9A24D",
  };
}
