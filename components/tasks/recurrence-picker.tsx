"use client";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { Repeat } from "lucide-react";

const RECURRENCE_OPTIONS = [
  { value: "", label: "Nao repetir" },
  { value: "daily", label: "Diaria" },
  { value: "weekly", label: "Semanal" },
  { value: "biweekly", label: "Quinzenal" },
  { value: "monthly", label: "Mensal" },
];

interface RecurrencePickerProps {
  value: string;
  onChange: (value: string) => void;
}

export function RecurrencePicker({ value, onChange }: RecurrencePickerProps) {
  return (
    <div className="space-y-2">
      <Label className="flex items-center gap-2">
        <Repeat className="h-4 w-4" />
        Repetir
      </Label>
      <Select value={value || ""} onValueChange={onChange}>
        <SelectTrigger>
          <SelectValue placeholder="Nao repetir" />
        </SelectTrigger>
        <SelectContent>
          {RECURRENCE_OPTIONS.map((option) => (
            <SelectItem key={option.value} value={option.value || "none"}>
              {option.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}
