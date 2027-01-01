"use client";

import * as React from "react";
import { labelIndices, niceMax } from "@/lib/chart";
import { cn } from "@/lib/utils";

export type AreaSeries = { name: string; color: string; data: number[] };

export type AreaChartProps = {
  series: AreaSeries[];
  labels: string[];
  height?: number;
  formatValue?: (value: number) => string;
  formatAxis?: (value: number) => string;
  ariaLabel: string;
  className?: string;
};

const WIDTH = 600;
const TICKS = [1, 0.75, 0.5, 0.25, 0];

/** Responsive multi-series area chart with a hover crosshair and tooltip. Pure SVG, no chart library. */
export function AreaChart({
  series,
  labels,
  height = 200,
  formatValue = (value) => value.toLocaleString("en-US"),
  formatAxis = formatValue,
  ariaLabel,
  className,
}: AreaChartProps) {
  const [hover, setHover] = React.useState<number | null>(null);
  const gradientId = React.useId().replace(/[^a-zA-Z0-9_-]/g, "");

  const count = Math.max(1, labels.length);
  const max = niceMax(
    Math.max(1, ...series.flatMap((item) => item.data)),
  );
  const x = (index: number) => (index / Math.max(1, count - 1)) * WIDTH;
  const y = (value: number) => height - (value / max) * height;
  const linePath = (data: number[]) =>
    data
      .map(
        (value, index) =>
          `${index === 0 ? "M" : "L"}${x(index).toFixed(2)} ${y(value).toFixed(2)}`,
      )
      .join(" ");
  const areaPath = (data: number[]) =>
    `${linePath(data)} L${WIDTH} ${height} L0 ${height} Z`;

  const activeIndex =
    hover === null ? null : Math.min(Math.max(hover, 0), count - 1);
  const axisIndices = labelIndices(count, 5);

  const onPointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const ratio = Math.min(
      1,
      Math.max(0, (event.clientX - rect.left) / rect.width),
    );
    setHover(Math.round(ratio * (count - 1)));
  };

  const activeRatio = activeIndex === null ? 0 : activeIndex / Math.max(1, count - 1);
  const tooltipShift =
    activeRatio < 0.2 ? "0%" : activeRatio > 0.8 ? "-100%" : "-50%";

  return (
    <div className={cn("flex gap-2.5", className)}>
      <div
        aria-hidden="true"
        className="flex shrink-0 flex-col justify-between text-right text-[10px] tabular-nums text-faint"
        style={{ height }}
      >
        {TICKS.map((tick) => (
          <span key={tick}>{formatAxis(Math.round(max * tick))}</span>
        ))}
      </div>

      <div className="min-w-0 flex-1">
        <div
          role="img"
          aria-label={ariaLabel}
          className="relative touch-pan-y"
          style={{ height }}
          onPointerMove={onPointerMove}
          onPointerLeave={() => setHover(null)}
        >
          {TICKS.map((tick) => (
            <div
              key={tick}
              aria-hidden="true"
              className="absolute inset-x-0 border-t border-line"
              style={{ top: `${(1 - tick) * 100}%` }}
            />
          ))}

          <svg
            viewBox={`0 0 ${WIDTH} ${height}`}
            preserveAspectRatio="none"
            className="absolute inset-0 h-full w-full overflow-visible"
            aria-hidden="true"
          >
            <defs>
              {series.map((item, index) => (
                <linearGradient
                  key={item.name}
                  id={`${gradientId}-${index}`}
                  x1="0"
                  y1="0"
                  x2="0"
                  y2="1"
                >
                  <stop offset="0%" stopColor={item.color} stopOpacity="0.22" />
                  <stop offset="100%" stopColor={item.color} stopOpacity="0" />
                </linearGradient>
              ))}
            </defs>
            {series.map((item, index) => (
              <g key={item.name}>
                <path
                  d={areaPath(item.data)}
                  fill={`url(#${gradientId}-${index})`}
                />
                <path
                  d={linePath(item.data)}
                  fill="none"
                  stroke={item.color}
                  strokeWidth="2"
                  strokeLinejoin="round"
                  strokeLinecap="round"
                  vectorEffect="non-scaling-stroke"
                />
              </g>
            ))}
          </svg>

          {activeIndex !== null ? (
            <>
              <div
                aria-hidden="true"
                className="absolute inset-y-0 w-px bg-faint/60"
                style={{ left: `${activeRatio * 100}%` }}
              />
              {series.map((item) => (
                <span
                  key={item.name}
                  aria-hidden="true"
                  className="absolute size-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full ring-2 ring-surface"
                  style={{
                    left: `${activeRatio * 100}%`,
                    top: `${(1 - (item.data[activeIndex] ?? 0) / max) * 100}%`,
                    background: item.color,
                  }}
                />
              ))}
              <div
                className="pointer-events-none absolute top-1 z-20 rounded-[10px] bg-fg px-2.5 py-2 text-xs text-page shadow-lg"
                style={{
                  left: `${activeRatio * 100}%`,
                  transform: `translateX(${tooltipShift})`,
                }}
              >
                <p className="mb-1 font-semibold">{labels[activeIndex]}</p>
                {series.map((item) => (
                  <p
                    key={item.name}
                    className="flex items-center gap-1.5 whitespace-nowrap"
                  >
                    <span
                      className="size-1.5 rounded-full"
                      style={{ background: item.color }}
                      aria-hidden="true"
                    />
                    {item.name}
                    <span className="ml-auto pl-2 font-semibold tabular-nums">
                      {formatValue(item.data[activeIndex] ?? 0)}
                    </span>
                  </p>
                ))}
              </div>
            </>
          ) : null}
        </div>

        <div
          aria-hidden="true"
          className="relative mt-2 h-4 text-[10px] text-faint"
        >
          {axisIndices.map((index) => (
            <span
              key={index}
              className="absolute -translate-x-1/2 whitespace-nowrap first:translate-x-0 last:-translate-x-full"
              style={{ left: `${(index / Math.max(1, count - 1)) * 100}%` }}
            >
              {labels[index]}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
