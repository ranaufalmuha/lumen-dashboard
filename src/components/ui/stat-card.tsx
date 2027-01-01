import * as React from "react";
import { TrendingDown, TrendingUp } from "lucide-react";
import { Card } from "@/components/ui/card";
import { formatPercent } from "@/lib/format";
import { cn } from "@/lib/utils";

export type StatCardProps = {
  label: string;
  value: string;
  icon?: React.ReactNode;
  /** Change in percent; sign is rendered automatically. */
  delta?: number;
  trend?: "up" | "down";
  /** Whether the trend is a good thing (defaults to true). */
  good?: boolean;
  hint?: string;
  className?: string;
};

export function StatCard({
  label,
  value,
  icon,
  delta,
  trend = "up",
  good = true,
  hint,
  className,
}: StatCardProps) {
  const TrendIcon = trend === "down" ? TrendingDown : TrendingUp;

  return (
    <Card className={cn("flex min-w-0 flex-col gap-3", className)}>
      <div className="flex items-start justify-between gap-3">
        <p className="truncate text-sm text-muted">{label}</p>
        {icon ? (
          <span className="grid size-8 shrink-0 place-items-center rounded-[10px] bg-surface-2 text-muted [&>svg]:size-4">
            {icon}
          </span>
        ) : null}
      </div>
      <div className="min-w-0">
        <p className="truncate text-2xl font-semibold tracking-[-0.02em] text-fg">
          {value}
        </p>
        {delta !== undefined ? (
          <p className="mt-1.5 flex flex-wrap items-center gap-1 text-xs text-muted">
            <span
              className={cn(
                "inline-flex items-center gap-0.5 font-medium",
                good ? "text-success" : "text-danger",
              )}
            >
              <TrendIcon className="size-3.5" aria-hidden="true" />
              {formatPercent(delta)}
            </span>
            {hint ? <span>{hint}</span> : null}
          </p>
        ) : hint ? (
          <p className="mt-1.5 text-xs text-muted">{hint}</p>
        ) : null}
      </div>
    </Card>
  );
}
