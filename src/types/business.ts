export type VerificationStatus =
  | "verified"
  | "pending"
  | "unverified"
  | "rejected";

export type BusinessType =
  | "shop"
  | "restaurant"
  | "service"
  | "artisan"
  | "tourism"
  | "farm_direct";

export interface BusinessLocationHierarchy {
  country: "India";
  stateUtId: string;
  stateUtName: string;
  districtName?: string;
  cityOrTown?: string;
  locality?: string;
  pinCode?: string;
  lat?: number;
  lng?: number;
}

export interface BusinessListing {
  id: string;
  slug: string;
  name: string;
  category: string;
  businessType: BusinessType;
  description: string;
  location: BusinessLocationHierarchy;
  rating: number | null;
  reviewCount: number;
  verificationStatus: VerificationStatus;
  imageUrl?: string;
  tags: string[];
  operatingHours?: string;
  isLiveRecord: boolean;
}

export interface BusinessSearchQuery {
  query: string;
  stateUtId?: string;
  district?: string;
  city?: string;
  locality?: string;
  pinCode?: string;
  category?: string;
  businessType?: BusinessType | "all";
  verificationStatus?: VerificationStatus | "all";
  minRating?: number;
}

export interface BusinessSearchResult {
  items: BusinessListing[];
  total: number;
  source: "supabase" | "unconfigured";
  notice?: string;
}
