import { MOCK_NOW } from "@/lib/format";

export type AnalyticsDay = { date: string; visitors: number; pageViews: number };
export type RangeKey = "7d" | "30d" | "90d";

export const ANALYTICS_RANGES: { key: RangeKey; label: string; days: number }[] = [
  { key: "7d", label: "7D", days: 7 },
  { key: "30d", label: "30D", days: 30 },
  { key: "90d", label: "90D", days: 90 },
];

function buildDaily(count: number): AnalyticsDay[] {
  const end = new Date(MOCK_NOW);
  end.setUTCHours(0, 0, 0, 0);

  return Array.from({ length: count }, (_, i) => {
    const date = new Date(
      end.getTime() - (count - 1 - i) * 86_400_000,
    ).toISOString().slice(0, 10);
    const weekly = Math.sin((i / 7) * Math.PI * 2);
    const visitors = Math.round(2100 + i * 16 + weekly * 310 + ((i * 37) % 140));
    const perVisitor = 2.35 + ((i * 7) % 5) * 0.08;
    return { date, visitors, pageViews: Math.round(visitors * perVisitor) };
  });
}

export const analyticsDaily: AnalyticsDay[] = buildDaily(90);

export type ChannelRow = { name: string; value: number; color: string };

export const channels: ChannelRow[] = [
  { name: "Organic search", value: 38400, color: "var(--accent)" },
  { name: "Direct", value: 22600, color: "var(--chart-2)" },
  { name: "Paid search", value: 14100, color: "var(--chart-3)" },
  { name: "Referral", value: 9700, color: "var(--chart-5)" },
  { name: "Social", value: 6200, color: "var(--chart-4)" },
  { name: "Email", value: 4800, color: "var(--muted)" },
];

export const devices: ChannelRow[] = [
  { name: "Desktop", value: 58, color: "var(--accent)" },
  { name: "Mobile", value: 35, color: "var(--chart-2)" },
  { name: "Tablet", value: 7, color: "var(--chart-3)" },
];

export type TopPage = {
  path: string;
  title: string;
  views: number;
  avgTime: string;
  bounceRate: number;
};

export const topPages: TopPage[] = [
  { path: "/", title: "Home", views: 42810, avgTime: "1m 42s", bounceRate: 31.2 },
  { path: "/pricing", title: "Pricing", views: 18940, avgTime: "2m 08s", bounceRate: 24.6 },
  { path: "/blog/lumen-2", title: "Introducing Lumen 2.0", views: 12460, avgTime: "4m 10s", bounceRate: 46.8 },
  { path: "/features/analytics", title: "Analytics", views: 8930, avgTime: "2m 54s", bounceRate: 28.4 },
  { path: "/docs/getting-started", title: "Getting started", views: 7260, avgTime: "5m 22s", bounceRate: 18.9 },
  { path: "/changelog", title: "Changelog", views: 5140, avgTime: "3m 01s", bounceRate: 39.5 },
];

export type TopCountry = { name: string; code: string; visitors: number };

export const topCountries: TopCountry[] = [
  { name: "United States", code: "US", visitors: 28400 },
  { name: "United Kingdom", code: "GB", visitors: 9820 },
  { name: "Germany", code: "DE", visitors: 7640 },
  { name: "Canada", code: "CA", visitors: 5910 },
  { name: "India", code: "IN", visitors: 4680 },
  { name: "Australia", code: "AU", visitors: 3120 },
];

export type AnalyticsSummary = {
  visitors: number;
  pageViews: number;
  avgSessionSeconds: number;
  bounceRate: number;
  deltas: {
    visitors: number;
    pageViews: number;
    avgSession: number;
    bounceRate: number;
  };
};

function sum(values: number[]) {
  return values.reduce((total, value) => total + value, 0);
}

export function summarizeRange(days: number): AnalyticsSummary {
  const window = analyticsDaily.slice(-days);
  const half = Math.max(1, Math.floor(window.length / 2));
  const first = window.slice(0, half);
  const second = window.slice(half);

  const visitors = sum(window.map((day) => day.visitors));
  const pageViews = sum(window.map((day) => day.pageViews));
  const pagesPerVisitor = pageViews / Math.max(1, visitors);

  const delta = (a: number, b: number) => ((b - a) / Math.max(1, a)) * 100;

  return {
    visitors,
    pageViews,
    avgSessionSeconds: Math.round(94 + pagesPerVisitor * 46),
    bounceRate: Math.round((52 - pagesPerVisitor * 5.4) * 10) / 10,
    deltas: {
      visitors: delta(sum(first.map((d) => d.visitors)), sum(second.map((d) => d.visitors))),
      pageViews: delta(sum(first.map((d) => d.pageViews)), sum(second.map((d) => d.pageViews))),
      avgSession: days > 30 ? 3.1 : 1.4,
      bounceRate: days > 30 ? -1.8 : -0.6,
    },
  };
}
