import * as React from "react";
import { cn } from "@/lib/utils";

export type DonutSegment = { name: string; value: number; color: string };

export type DonutChartProps = {
  segments: DonutSegment[];
  centerValue?: string;
  centerLabel?: string;
  ariaLabel: string;
  /** Hide the numeric value / percentage columns in the legend. */
  showLegendValues?: boolean;
  className?: string;
};

const SIZE = 160;
const STROKE = 18;
const RADIUS = (SIZE - STROKE) / 2;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;
const GAP = 2;

export function DonutChart({
  segments,
  centerValue,
  centerLabel,
  ariaLabel,
  showLegendValues = true,
  className,
}: DonutChartProps) {
  const total = segments.reduce((sum, segment) => sum + segment.value, 0);
  let offset = 0;

  return (
    <div
      className={cn(
        "flex flex-col items-center gap-5 sm:flex-row sm:items-center",
        className,
      )}
    >
      <div className="relative size-40 shrink-0">
        <svg
          viewBox={`0 0 ${SIZE} ${SIZE}`}
          role="img"
          aria-label={ariaLabel}
          className="size-full -rotate-90"
        >
          <circle
            cx={SIZE / 2}
            cy={SIZE / 2}
            r={RADIUS}
            fill="none"
            stroke="var(--surface-2)"
            strokeWidth={STROKE}
          />
          {total > 0
            ? segments.map((segment) => {
                const fraction = segment.value / total;
                const length = Math.max(0, fraction * CIRCUMFERENCE - GAP);
                const dashOffset = -offset * CIRCUMFERENCE;
                offset += fraction;
                return (
                  <circle
                    key={segment.name}
                    cx={SIZE / 2}
                    cy={SIZE / 2}
                    r={RADIUS}
                    fill="none"
                    stroke={segment.color}
                    strokeWidth={STROKE}
                    strokeDasharray={`${length} ${CIRCUMFERENCE - length}`}
                    strokeDashoffset={dashOffset}
                  />
                );
              })
            : null}
        </svg>
        {centerValue || centerLabel ? (
          <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center">
            <span className="text-xl font-semibold tracking-tight text-fg">
              {centerValue}
            </span>
            {centerLabel ? (
              <span className="text-[11px] text-muted">{centerLabel}</span>
            ) : null}
          </div>
        ) : null}
      </div>

      <ul className="flex w-full min-w-0 flex-col gap-2.5">
        {segments.map((segment) => (
          <li key={segment.name} className="flex items-center gap-2 text-sm">
            <span
              className="size-2 shrink-0 rounded-full"
              style={{ background: segment.color }}
              aria-hidden="true"
            />
            <span className="flex-1 truncate text-muted">{segment.name}</span>
            {showLegendValues ? (
              <>
                <span className="font-medium tabular-nums text-fg">
                  {segment.value.toLocaleString("en-US")}
                </span>
                <span className="w-10 text-right text-xs tabular-nums text-muted">
                  {total > 0 ? Math.round((segment.value / total) * 100) : 0}%
                </span>
              </>
            ) : (
              <span className="font-medium tabular-nums text-fg">
                {total > 0 ? Math.round((segment.value / total) * 100) : 0}%
              </span>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
