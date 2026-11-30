import { NextResponse } from "next/server";
import type { BusinessSearchResult } from "@/types/business";

/**
 * Server-side business search endpoint.
 * Intentionally avoids returning fabricated demo businesses.
 * Wire this route to your existing Supabase repository / RPC once
 * NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY are configured.
 */
export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!supabaseUrl || !supabaseAnonKey) {
    const payload: BusinessSearchResult = {
      items: [],
      total: 0,
      source: "unconfigured",
      notice:
        "Supabase environment variables are not configured in this standalone UI workspace. Connect your existing LocalRoots AI Supabase repository to stream live verified listings.",
    };
    return NextResponse.json(payload, { status: 200 });
  }

  // Forward safe read-only filter params to Supabase PostgREST when configured
  const q = searchParams.get("q")?.trim() ?? "";
  const stateUtId = searchParams.get("stateUtId")?.trim() ?? "";
  const verificationStatus = searchParams.get("verificationStatus")?.trim() ?? "";

  try {
    const postgrestUrl = new URL(`${supabaseUrl}/rest/v1/businesses`);
    postgrestUrl.searchParams.set(
      "select",
      "id,slug,name,category,description,state_id,district_name,city_name,locality,pin_code,verification_status"
    );
    postgrestUrl.searchParams.set("limit", "24");
    if (q) {
      postgrestUrl.searchParams.set("name", `ilike.*${q}*`);
    }
    if (stateUtId) {
      postgrestUrl.searchParams.set("state_id", `eq.${stateUtId}`);
    }
    if (verificationStatus === "verified") {
      postgrestUrl.searchParams.set("verification_status", "eq.verified");
    }

    const res = await fetch(postgrestUrl.toString(), {
      headers: {
        apikey: supabaseAnonKey,
        Authorization: `Bearer ${supabaseAnonKey}`,
      },
      cache: "no-store",
    });

    if (!res.ok) {
      return NextResponse.json<BusinessSearchResult>({
        items: [],
        total: 0,
        source: "unconfigured",
        notice: `Connected Supabase responded with status ${res.status}. Verify schema/RLS alignment with your LocalRoots migrations.`,
      });
    }

    const rows = (await res.json()) as Array<Record<string, unknown>>;
    const items = rows.map((row) => ({
      id: String(row.id ?? ""),
      slug: String(row.slug ?? row.id ?? ""),
      name: String(row.name ?? "Unnamed Business"),
      category: String(row.category ?? "Local Business"),
      businessType: "shop" as const,
      description: String(row.description ?? ""),
      location: {
        country: "India" as const,
        stateUtId: String(row.state_id ?? ""),
        stateUtName: String(row.state_id ?? ""),
        districtName: row.district_name ? String(row.district_name) : undefined,
        cityOrTown: row.city_name ? String(row.city_name) : undefined,
        locality: row.locality ? String(row.locality) : undefined,
        pinCode: row.pin_code ? String(row.pin_code) : undefined,
      },
      rating: null,
      reviewCount: 0,
      verificationStatus:
        row.verification_status === "verified"
          ? ("verified" as const)
          : ("unverified" as const),
      tags: [],
      isLiveRecord: true,
    }));

    return NextResponse.json<BusinessSearchResult>({
      items,
      total: items.length,
      source: "supabase",
    });
  } catch {
    return NextResponse.json<BusinessSearchResult>({
      items: [],
      total: 0,
      source: "unconfigured",
      notice: "Could not reach configured Supabase endpoint.",
    });
  }
}
