"use client";

import * as React from "react";
import { Eye, MousePointerClick, Percent, Timer } from "lucide-react";
import { AreaChart } from "@/components/charts/area-chart";
import { BarList } from "@/components/charts/bar-list";
import { DonutChart } from "@/components/charts/donut-chart";
import { Card, CardHeader } from "@/components/ui/card";
import { StatCard } from "@/components/ui/stat-card";
import { Table, THead, Th, Td, Tr } from "@/components/ui/table";
import {
  ANALYTICS_RANGES,
  channels,
  devices,
  summarizeRange,
  topCountries,
  topPages,
  type AnalyticsDay,
  type RangeKey,
} from "@/lib/data/analytics";
import {
  formatCompact,
  formatDate,
  formatDuration,
  formatNumber,
} from "@/lib/format";
import { cn } from "@/lib/utils";

export function AnalyticsView({ daily }: { daily: AnalyticsDay[] }) {
  const [range, setRange] = React.useState<RangeKey>("30d");

  const days =
    ANALYTICS_RANGES.find((option) => option.key === range)?.days ?? 30;
  const summary = React.useMemo(() => summarizeRange(days), [days]);
  const visible = React.useMemo(() => daily.slice(-days), [daily, days]);

  const peak = visible.reduce((best, day) =>
    day.visitors > best.visitors ? day : best,
  );
  const topCountry = topCountries[0];
  const topChannel = channels[0];
  const mobileShare =
    devices.find((device) => device.name === "Mobile")?.value ?? 0;

  const insights = [
    {
      label: "Peak traffic day",
      value: formatDate(peak.date),
      hint: `${formatNumber(peak.visitors)} visitors`,
    },
    {
      label: "Top channel",
      value: topChannel.name,
      hint: `${formatNumber(topChannel.value)} sessions`,
    },
    {
      label: "Top country",
      value: topCountry.name,
      hint: `${formatNumber(topCountry.visitors)} visitors`,
    },
    {
      label: "Mobile share",
      value: `${mobileShare}%`,
      hint: "of all sessions",
    },
  ];

  const bounceDelta = summary.deltas.bounceRate;

  return (
    <>
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          label="Visitors"
          value={formatNumber(summary.visitors)}
          delta={summary.deltas.visitors}
          trend={summary.deltas.visitors >= 0 ? "up" : "down"}
          good={summary.deltas.visitors >= 0}
          hint="vs previous period"
          icon={<Eye />}
        />
        <StatCard
          label="Page views"
          value={formatNumber(summary.pageViews)}
          delta={summary.deltas.pageViews}
          trend={summary.deltas.pageViews >= 0 ? "up" : "down"}
          good={summary.deltas.pageViews >= 0}
          hint="vs previous period"
          icon={<MousePointerClick />}
        />
        <StatCard
          label="Avg. session"
          value={formatDuration(summary.avgSessionSeconds)}
          delta={summary.deltas.avgSession}
          trend="up"
          good
          hint="vs previous period"
          icon={<Timer />}
        />
        <StatCard
          label="Bounce rate"
          value={`${summary.bounceRate}%`}
          delta={bounceDelta}
          trend={bounceDelta >= 0 ? "up" : "down"}
          good={bounceDelta <= 0}
          hint="vs previous period"
          icon={<Percent />}
        />
      </div>

      <div className="mt-3 grid gap-3 xl:grid-cols-3">
        <Card className="xl:col-span-2">
          <CardHeader
            title="Traffic"
            description="Visitors and page views over time"
            action={
              <div
                role="group"
                aria-label="Analytics range"
                className="flex rounded-[10px] bg-surface-2 p-0.5 ring-1 ring-line"
              >
                {ANALYTICS_RANGES.map((option) => (
                  <button
                    key={option.key}
                    type="button"
                    aria-pressed={range === option.key}
                    onClick={() => setRange(option.key)}
                    className={cn(
                      "h-7 rounded-lg px-2.5 text-xs font-medium transition-colors outline-none focus-visible:ring-2 focus-visible:ring-accent",
                      range === option.key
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
              Visitors
            </span>
            <span className="flex items-center gap-1.5">
              <span
                className="size-2 rounded-full bg-chart-2"
                aria-hidden="true"
              />
              Page views
            </span>
          </div>
          <AreaChart
            key={range}
            ariaLabel={`Visitors and page views over the last ${days} days`}
            labels={visible.map((day) => formatDate(day.date, "short"))}
            series={[
              {
                name: "Visitors",
                color: "var(--accent)",
                data: visible.map((day) => day.visitors),
              },
              {
                name: "Page views",
                color: "var(--chart-2)",
                data: visible.map((day) => day.pageViews),
              },
            ]}
            height={240}
            formatValue={formatNumber}
            formatAxis={formatCompact}
          />
        </Card>

        <Card className="flex flex-col">
          <CardHeader
            title="Sessions by device"
            description="Share of sessions per device type"
          />
          <DonutChart
            segments={devices}
            centerValue={`${devices[0]?.value ?? 0}%`}
            centerLabel="desktop"
            ariaLabel="Share of sessions by device: Desktop 58%, Mobile 35%, Tablet 7%"
            showLegendValues={false}
            className="my-auto flex-col sm:flex-col"
          />
        </Card>
      </div>

      <div className="mt-3 grid gap-3 xl:grid-cols-3">
        <section className="xl:col-span-2" aria-labelledby="top-pages-title">
          <div className="mb-3">
            <h2 id="top-pages-title" className="text-sm font-semibold text-fg">
              Top pages
            </h2>
            <p className="mt-0.5 text-xs text-muted">
              Most visited pages this period
            </p>
          </div>
          <Table minWidth={560} aria-label="Top pages">
            <THead>
              <Th>Page</Th>
              <Th className="text-right">Views</Th>
              <Th className="text-right">Avg. time</Th>
              <Th className="text-right">Bounce</Th>
            </THead>
            <tbody>
              {topPages.map((page) => (
                <Tr key={page.path}>
                  <Td>
                    <p className="font-medium text-fg">{page.title}</p>
                    <p className="font-mono text-xs text-muted">{page.path}</p>
                  </Td>
                  <Td className="text-right font-medium tabular-nums text-fg">
                    {formatNumber(page.views)}
                  </Td>
                  <Td className="text-right tabular-nums text-muted">
                    {page.avgTime}
                  </Td>
                  <Td
                    className={cn(
                      "text-right tabular-nums",
                      page.bounceRate > 45 ? "text-danger" : "text-muted",
                    )}
                  >
                    {page.bounceRate}%
                  </Td>
                </Tr>
              ))}
            </tbody>
          </Table>
        </section>

        <Card>
          <CardHeader
            title="Traffic by channel"
            description="Sessions per acquisition channel"
          />
          <BarList
            rows={channels.map((channel) => ({
              label: channel.name,
              value: channel.value,
              color: channel.color,
            }))}
            formatValue={(value) => formatCompact(value)}
          />
        </Card>
      </div>

      <div className="mt-3 grid gap-3 xl:grid-cols-3">
        <Card>
          <CardHeader
            title="Top countries"
            description="Visitors by location"
          />
          <BarList
            rows={topCountries.map((country) => ({
              label: `${country.name} (${country.code})`,
              value: country.visitors,
              color: "var(--chart-3)",
            }))}
            formatValue={(value) => formatCompact(value)}
          />
        </Card>

        <Card className="xl:col-span-2">
          <CardHeader
            title="Insights"
            description={`Highlights for the last ${days} days`}
          />
          <dl className="grid gap-3 sm:grid-cols-2">
            {insights.map((insight) => (
              <div
                key={insight.label}
                className="rounded-[12px] bg-surface-2 p-3.5"
              >
                <dt className="text-xs text-muted">{insight.label}</dt>
                <dd className="mt-1 text-lg font-semibold tracking-tight text-fg">
                  {insight.value}
                </dd>
                <dd className="mt-0.5 text-xs text-muted">{insight.hint}</dd>
              </div>
            ))}
          </dl>
        </Card>
      </div>
    </>
  );
}
