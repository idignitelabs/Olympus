import { NextRequest } from "next/server";
import { SupabaseClient } from "@supabase/supabase-js";

/**
 * Extract business_id from the request query param `business_id` or `b` (slug lookup).
 * Returns null if no business filter (Olympus unified view).
 */
export function getBusinessIdFromRequest(request: NextRequest): string | null {
  const { searchParams } = request.nextUrl;
  return searchParams.get("business_id") ?? null;
}

/**
 * Apply business filter to a Supabase query.
 * If businessId is null (Olympus mode), no filter is applied (returns all data).
 */
export function applyBusinessFilter<T>(
  query: T & { eq: (column: string, value: string) => T },
  businessId: string | null,
  column: string = "business_id"
): T {
  if (businessId) {
    return query.eq(column, businessId);
  }
  return query;
}
