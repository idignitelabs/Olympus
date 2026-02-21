"use client";

import { useBusiness } from "@/contexts/business-context";
import { cn } from "@/lib/utils";

interface BusinessBadgeProps {
  businessId: string | null;
  className?: string;
  size?: "sm" | "md";
}

export function BusinessBadge({ businessId, className, size = "sm" }: BusinessBadgeProps) {
  const { getBusinessById, isOlympusView } = useBusiness();

  // Only show badge in Olympus view (unified) - in single business view it's redundant
  if (!isOlympusView || !businessId) return null;

  const business = getBusinessById(businessId);
  if (!business) return null;

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full font-medium",
        size === "sm" && "px-2 py-0.5 text-xs",
        size === "md" && "px-2.5 py-1 text-sm",
        className
      )}
      style={{
        backgroundColor: `${business.color}20`,
        color: business.color,
        border: `1px solid ${business.color}40`,
      }}
    >
      <span
        className="inline-block h-1.5 w-1.5 rounded-full"
        style={{ backgroundColor: business.color }}
      />
      {business.name}
    </span>
  );
}
