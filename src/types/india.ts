export type RegionKind = "state" | "union_territory";

export type MacroZone =
  | "North"
  | "West"
  | "South"
  | "East"
  | "Central"
  | "Northeast"
  | "Islands";

export type CulturalCategory =
  | "monument"
  | "food"
  | "handicraft"
  | "textile"
  | "art_dance"
  | "landscape"
  | "flora_agriculture"
  | "tourism"
  | "symbol";

export type AnimationBehavior =
  | "FLOAT"
  | "ROTATE"
  | "APPROACH"
  | "DEPART"
  | "ORBIT"
  | "REVEAL"
  | "SCATTER"
  | "ASSEMBLE"
  | "MORPH"
  | "PARALLAX";

export type Procedural3DShape =
  | "jharokha_palace"
  | "pottery_vessel"
  | "brass_lamp"
  | "houseboat"
  | "dhol_drum"
  | "wheat_stalks"
  | "marble_dome"
  | "stepwell_terrace"
  | "gateway_arch"
  | "palace_facade"
  | "temple_gopuram"
  | "charminar_minar"
  | "living_root_arch"
  | "himalayan_peak"
  | "silk_ribbon"
  | "mask_sculpture"
  | "spice_bowl"
  | "island_coral"
  | "lotus_medallion";

export type CollagePreset =
  | "sandstone-jharokha"
  | "golden-harvest"
  | "marble-symmetry"
  | "salt-stepwell"
  | "coastal-metropolis"
  | "royal-ghats"
  | "backwater-mist"
  | "dravidian-stone"
  | "deccan-minar"
  | "emerald-canopy"
  | "alpine-crest"
  | "editorial-mosaic";

export interface GeoReference {
  id: string;
  countryCode: "IN";
  stateUtCode: string;
  name: string;
  kind: RegionKind;
  macroZone: MacroZone;
  capital: string;
  lat: number;
  lng: number;
  featuredDistricts: string[];
  featuredCities: string[];
  provenance: string;
}

export interface CulturalItem {
  id: string;
  name: string;
  stateOrUt: string;
  districtOrCity?: string;
  category: CulturalCategory;
  shortDescription: string;
  culturalSignificance: string;
  imageRef?: string;
  attribution: string;
  license: string;
  has3DAsset: boolean;
  proceduralShape?: Procedural3DShape;
  modelPath?: string;
  animationType: AnimationBehavior;
  visualPriority: 1 | 2 | 3;
  accentHex: string;
}

export interface StateCulturalProfile {
  slug: string;
  geo: GeoReference;
  tagline: string;
  editorialIntro: string;
  themePalette: {
    primary: string;
    secondary: string;
    atmosphere: string;
    highlight: string;
  };
  collagePreset: CollagePreset;
  journeySceneNumber?: number;
  journeyTitle?: string;
  items: CulturalItem[];
  localBusinessFocus: string[];
}
