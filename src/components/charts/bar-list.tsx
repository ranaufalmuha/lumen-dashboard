import * as React from "react";
import { cn } from "@/lib/utils";

export type BarListRow = {
  label: string;
  value: number;
  color?: string;
  /** Optional override for the right-hand value label. */
  hint?: string;
};

export type BarListProps = {
  rows: BarListRow[];
  formatValue?: (value: number) => string;
  color?: string;
  className?: string;
};

/** Horizontal bar list for rankings (channels, countries, plans). */
export function BarList({
  rows,
  formatValue = (value) => value.toLocaleString("en-US"),
  color = "var(--accent)",
  className,
}: BarListProps) {
  const max = Math.max(1, ...rows.map((row) => row.value));

  return (
    <ul className={cn("flex flex-col gap-3.5", className)}>
      {rows.map((row) => (
        <li key={row.label}>
          <div className="mb-1.5 flex items-center justify-between gap-3 text-sm">
            <span className="truncate text-fg">{row.label}</span>
            <span className="shrink-0 text-xs tabular-nums text-muted">
              {row.hint ?? formatValue(row.value)}
            </span>
          </div>
          <div
            className="h-1.5 overflow-hidden rounded-full bg-surface-2"
            aria-hidden="true"
          >
            <div
              className="h-full rounded-full"
              style={{
                width: `${(row.value / max) * 100}%`,
                background: row.color ?? color,
              }}
            />
          </div>
        </li>
      ))}
    </ul>
  );
}
