"use client";

import { useSearchParams, useRouter, usePathname } from "next/navigation";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const PERIODS = [
  { label: "7d", days: 7 },
  { label: "30d", days: 30 },
  { label: "90d", days: 90 },
] as const;

export function PeriodFilter() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();

  const currentDays = searchParams.get("days") || "30";

  function setPeriod(days: number) {
    const params = new URLSearchParams(searchParams.toString());
    const endDate = new Date();
    const startDate = new Date();
    startDate.setDate(startDate.getDate() - days);

    params.set("days", String(days));
    params.set("startDate", startDate.toISOString().split("T")[0]);
    params.set("endDate", endDate.toISOString().split("T")[0]);

    router.replace(`${pathname}?${params.toString()}`, { scroll: false });
  }

  return (
    <div className="flex items-center gap-2">
      <span className="text-sm text-muted-foreground">Periodo:</span>
      {PERIODS.map((period) => (
        <Button
          key={period.label}
          variant="outline"
          size="sm"
          className={cn(
            "h-7 px-3 text-xs",
            currentDays === String(period.days) &&
              "bg-primary text-primary-foreground hover:bg-primary/90"
          )}
          onClick={() => setPeriod(period.days)}
        >
          {period.label}
        </Button>
      ))}
    </div>
  );
}
