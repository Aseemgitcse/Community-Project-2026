import type { BusinessSearchQuery, BusinessSearchResult } from "@/types/business";

/**
 * Typed client adapter for LocalRoots AI business search.
 * Connects to `/api/businesses/search` (backed by Supabase PostgreSQL + LGD geography).
 * Never returns fabricated businesses or ratings when the database is unconfigured.
 */
export async function searchLocalBusinesses(
  params: BusinessSearchQuery
): Promise<BusinessSearchResult> {
  const searchParams = new URLSearchParams();
  if (params.query.trim()) searchParams.set("q", params.query.trim());
  if (params.stateUtId) searchParams.set("stateUtId", params.stateUtId);
  if (params.district?.trim()) searchParams.set("district", params.district.trim());
  if (params.city?.trim()) searchParams.set("city", params.city.trim());
  if (params.locality?.trim()) searchParams.set("locality", params.locality.trim());
  if (params.pinCode?.trim()) searchParams.set("pinCode", params.pinCode.trim());
  if (params.category && params.category !== "all") {
    searchParams.set("category", params.category);
  }
  if (params.businessType && params.businessType !== "all") {
    searchParams.set("businessType", params.businessType);
  }
  if (params.verificationStatus && params.verificationStatus !== "all") {
    searchParams.set("verificationStatus", params.verificationStatus);
  }
  if (typeof params.minRating === "number" && params.minRating > 0) {
    searchParams.set("minRating", String(params.minRating));
  }

  try {
    const res = await fetch(`/api/businesses/search?${searchParams.toString()}`, {
      cache: "no-store",
    });
    if (!res.ok) {
      return {
        items: [],
        total: 0,
        source: "unconfigured",
        notice: `Search endpoint returned HTTP ${res.status}. Connect Supabase credentials to enable live business listings.`,
      };
    }
    return (await res.json()) as BusinessSearchResult;
  } catch {
    return {
      items: [],
      total: 0,
      source: "unconfigured",
      notice:
        "Live business directory is awaiting Supabase connection. Cultural & geographic discovery remains active.",
    };
  }
}
