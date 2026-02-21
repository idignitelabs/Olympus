"use client";

import { useBusiness } from "@/contexts/business-context";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";

interface MultiBusinessSelectProps {
  selectedIds: string[];
  onChange: (ids: string[]) => void;
  disabled?: boolean;
}

export function MultiBusinessSelect({
  selectedIds,
  onChange,
  disabled,
}: MultiBusinessSelectProps) {
  const { businesses } = useBusiness();

  const toggleBusiness = (id: string) => {
    if (selectedIds.includes(id)) {
      onChange(selectedIds.filter((s) => s !== id));
    } else {
      onChange([...selectedIds, id]);
    }
  };

  return (
    <div className="space-y-2">
      <Label className="text-xs font-medium text-muted-foreground">
        Negocios associados
      </Label>
      <div className="flex flex-wrap gap-3">
        {businesses.map((biz) => (
          <label
            key={biz.id}
            className="flex items-center gap-2 cursor-pointer"
          >
            <Checkbox
              checked={selectedIds.includes(biz.id)}
              onCheckedChange={() => toggleBusiness(biz.id)}
              disabled={disabled}
            />
            <div
              className="h-2.5 w-2.5 rounded-full"
              style={{ backgroundColor: biz.color }}
            />
            <span className="text-sm">{biz.name}</span>
          </label>
        ))}
      </div>
    </div>
  );
}
