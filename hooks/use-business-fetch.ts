"use client";

import { useBusiness } from "@/contexts/business-context";

/**
 * Returns a function that appends the current business_id to a URL.
 * In Olympus mode (no business selected), no param is added.
 */
export function useBusinessUrl() {
  const { currentBusiness } = useBusiness();

  return function buildUrl(baseUrl: string): string {
    if (!currentBusiness) return baseUrl;

    const sep = baseUrl.includes("?") ? "&" : "?";
    return `${baseUrl}${sep}business_id=${currentBusiness.id}`;
  };
}

/**
 * Returns the current business_id or null (for Olympus view).
 * Useful for including in POST/PUT request bodies.
 */
export function useBusinessId(): string | null {
  const { currentBusiness } = useBusiness();
  return currentBusiness?.id ?? null;
}
