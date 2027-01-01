"use client";

import * as React from "react";
import { AreaChart } from "@/components/charts/area-chart";
import { Card, CardHeader } from "@/components/ui/card";
import type { RevenuePoint } from "@/lib/data/overview";
import { formatCompact } from "@/lib/format";
import { cn } from "@/lib/utils";

const RANGES = [
  { months: 6, label: "6M" },
  { months: 12, label: "12M" },
] as const;

export function RevenueCard({
  points,
  className,
}: {
  points: RevenuePoint[];
  className?: string;
}) {
  const [months, setMonths] = React.useState<number>(12);
  const visible = points.slice(-months);

  return (
    <Card className={className}>
      <CardHeader
        title="Revenue overview"
        description="Monthly recurring revenue against target"
        action={
          <div
            role="group"
            aria-label="Chart range"
            className="flex rounded-[10px] bg-surface-2 p-0.5 ring-1 ring-line"
          >
            {RANGES.map((option) => (
              <button
                key={option.months}
                type="button"
                aria-pressed={months === option.months}
                onClick={() => setMonths(option.months)}
                className={cn(
                  "h-7 rounded-lg px-2.5 text-xs font-medium transition-colors outline-none focus-visible:ring-2 focus-visible:ring-accent",
                  months === option.months
                    ? "bg-surface text-fg shadow-sm ring-1 ring-line"
                    : "text-muted hover:text-fg",
                )}
              >
                {option.label}
              </button>
            ))}
          </div>
        }
      />
      <div className="mb-3 flex flex-wrap items-center gap-4 text-xs text-muted">
        <span className="flex items-center gap-1.5">
          <span
            className="size-2 rounded-full bg-accent"
            aria-hidden="true"
          />
          Revenue
        </span>
        <span className="flex items-center gap-1.5">
          <span
            className="size-2 rounded-full bg-chart-2"
            aria-hidden="true"
          />
          Target
        </span>
      </div>
      <AreaChart
        ariaLabel={`Revenue compared with target over the last ${months} months`}
        labels={visible.map((point) => point.month)}
        series={[
          {
            name: "Revenue",
            color: "var(--accent)",
            data: visible.map((point) => point.revenue),
          },
          {
            name: "Target",
            color: "var(--chart-2)",
            data: visible.map((point) => point.target),
          },
        ]}
        height={220}
        formatValue={(value) => `$${formatCompact(value)}`}
        formatAxis={(value) => `$${formatCompact(value)}`}
      />
    </Card>
  );
}
