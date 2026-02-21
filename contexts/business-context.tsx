"use client";

import {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  type ReactNode,
} from "react";
import { useSearchParams, useRouter, usePathname } from "next/navigation";
import type { Business } from "@/types/database";

export type BusinessView = "olympus" | string; // "olympus" = unified view, or a business slug

interface BusinessContextType {
  businesses: Business[];
  currentBusiness: Business | null;
  currentSlug: BusinessView;
  isOlympusView: boolean;
  isLoading: boolean;
  switchBusiness: (slug: BusinessView) => void;
  getBusinessById: (id: string) => Business | undefined;
  getBusinessBySlug: (slug: string) => Business | undefined;
}

const BusinessContext = createContext<BusinessContextType | undefined>(undefined);

const STORAGE_KEY = "olympus-business-slug";

export function BusinessProvider({ children }: { children: ReactNode }) {
  const [businesses, setBusinesses] = useState<Business[]>([]);
  const [currentSlug, setCurrentSlug] = useState<BusinessView>("olympus");
  const [isLoading, setIsLoading] = useState(true);
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();

  // Fetch businesses on mount
  useEffect(() => {
    async function fetchBusinesses() {
      try {
        const res = await fetch("/api/businesses");
        const json = await res.json();
        if (json.success && json.data) {
          setBusinesses(json.data);
        }
      } catch (error) {
        console.error("Failed to fetch businesses:", error);
      } finally {
        setIsLoading(false);
      }
    }
    fetchBusinesses();
  }, []);

  // Initialize slug from URL param > localStorage > default
  useEffect(() => {
    const paramSlug = searchParams.get("b");
    if (paramSlug) {
      setCurrentSlug(paramSlug);
      localStorage.setItem(STORAGE_KEY, paramSlug);
    } else {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        setCurrentSlug(stored);
      }
    }
  }, [searchParams]);

  const switchBusiness = useCallback(
    (slug: BusinessView) => {
      setCurrentSlug(slug);
      localStorage.setItem(STORAGE_KEY, slug);
      // Update URL query param
      const params = new URLSearchParams(searchParams.toString());
      if (slug === "olympus") {
        params.delete("b");
      } else {
        params.set("b", slug);
      }
      const qs = params.toString();
      router.replace(`${pathname}${qs ? `?${qs}` : ""}`);
    },
    [searchParams, router, pathname]
  );

  const currentBusiness =
    currentSlug === "olympus"
      ? null
      : businesses.find((b) => b.slug === currentSlug) ?? null;

  const isOlympusView = currentSlug === "olympus";

  const getBusinessById = useCallback(
    (id: string) => businesses.find((b) => b.id === id),
    [businesses]
  );

  const getBusinessBySlug = useCallback(
    (slug: string) => businesses.find((b) => b.slug === slug),
    [businesses]
  );

  return (
    <BusinessContext.Provider
      value={{
        businesses,
        currentBusiness,
        currentSlug,
        isOlympusView,
        isLoading,
        switchBusiness,
        getBusinessById,
        getBusinessBySlug,
      }}
    >
      {children}
    </BusinessContext.Provider>
  );
}

export function useBusiness() {
  const ctx = useContext(BusinessContext);
  if (!ctx) {
    throw new Error("useBusiness must be used within a BusinessProvider");
  }
  return ctx;
}
