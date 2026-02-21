import { Loader2 } from "lucide-react";

export default function GanttLoading() {
  return (
    <div className="space-y-6">
      <div>
        <div className="h-9 w-64 animate-pulse rounded-md bg-muted" />
        <div className="mt-2 h-5 w-48 animate-pulse rounded-md bg-muted" />
      </div>
      <div className="flex items-center justify-center py-20">
        <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
      </div>
    </div>
  );
}
