import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

export function MovieCardSkeleton() {
  return (
    <div className="flex flex-col overflow-hidden rounded-xl border border-slate-800 bg-slate-900/50 shadow-sm backdrop-blur-sm">
      <div className="h-1.5 w-full bg-slate-800" />
      <div className="p-6">
        <div className="flex items-start justify-between gap-4">
          <div className="space-y-2 flex-1">
            <Skeleton className="h-5 w-3/4 bg-slate-800" />
            <Skeleton className="h-4 w-1/4 bg-slate-800" />
          </div>
          <Skeleton className="h-6 w-12 rounded-full bg-slate-800" />
        </div>
        <div className="mt-6 space-y-4">
          <div className="flex gap-2">
            <Skeleton className="h-5 w-16 bg-slate-800" />
            <Skeleton className="h-5 w-20 bg-slate-800" />
          </div>
          <Skeleton className="h-4 w-full bg-slate-800" />
          <Skeleton className="h-24 w-full rounded-lg bg-slate-800/50" />
        </div>
      </div>
    </div>
  );
}
