import { Skeleton } from "@/components/ui/skeleton";

export default function AppLoading() {
  return (
    <div role="status" aria-live="polite" aria-busy="true">
      <span className="sr-only">Loading page…</span>
      <div className="mb-5 flex items-end justify-between gap-3">
        <div className="space-y-2">
          <Skeleton className="h-7 w-44" />
          <Skeleton className="h-4 w-72 max-w-[60vw]" />
        </div>
        <Skeleton className="h-9 w-28" />
      </div>

      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {Array.from({ length: 4 }, (_, i) => (
          <Skeleton key={i} className="h-[116px] rounded-[14px]" />
        ))}
      </div>

      <div className="mt-3 grid gap-3 xl:grid-cols-3">
        <Skeleton className="h-[320px] rounded-[14px] xl:col-span-2" />
        <Skeleton className="h-[320px] rounded-[14px]" />
      </div>

      <div className="mt-3 grid gap-3 xl:grid-cols-3">
        <Skeleton className="h-[280px] rounded-[14px] xl:col-span-2" />
        <Skeleton className="h-[280px] rounded-[14px]" />
      </div>
    </div>
  );
}
