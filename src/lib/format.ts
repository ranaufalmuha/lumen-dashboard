/** Fixed "now" for all mock data so server and client render identical output. */
export const MOCK_NOW = new Date("2026-12-31T09:00:00Z");

const currency = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});

const currencyPrecise = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

const compact = new Intl.NumberFormat("en-US", {
  notation: "compact",
  maximumFractionDigits: 1,
});

export function formatCurrency(value: number) {
  return currency.format(value);
}

export function formatCurrencyPrecise(value: number) {
  return currencyPrecise.format(value);
}

export function formatNumber(value: number) {
  return value.toLocaleString("en-US");
}

export function formatCompact(value: number) {
  return compact.format(value);
}

export function formatPercent(value: number, digits = 1) {
  return `${value > 0 ? "+" : ""}${value.toFixed(digits)}%`;
}

export type DateStyle = "short" | "medium" | "long";

const DATE_OPTIONS: Record<DateStyle, Intl.DateTimeFormatOptions> = {
  short: { month: "short", day: "numeric" },
  medium: { month: "short", day: "numeric", year: "numeric" },
  long: { month: "long", day: "numeric", year: "numeric" },
};

export function formatDate(iso: string, style: DateStyle = "medium") {
  return new Date(iso).toLocaleDateString("en-US", {
    ...DATE_OPTIONS[style],
    timeZone: "UTC",
  });
}

export function formatMonth(iso: string) {
  return new Date(iso).toLocaleDateString("en-US", {
    month: "short",
    timeZone: "UTC",
  });
}

export function formatRelative(iso: string, now: Date = MOCK_NOW) {
  const diff = now.getTime() - new Date(iso).getTime();
  const minutes = Math.round(diff / 60_000);
  if (minutes < 1) return "just now";
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.round(minutes / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.round(hours / 24);
  if (days < 7) return `${days}d ago`;
  return formatDate(iso, "medium");
}

export function formatDuration(seconds: number) {
  const m = Math.floor(seconds / 60);
  const s = Math.round(seconds % 60);
  return `${m}m ${String(s).padStart(2, "0")}s`;
}

export function initials(name: string) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");
}

export function slugify(value: string) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);
}

export function daysAgo(days: number) {
  return new Date(MOCK_NOW.getTime() - days * 86_400_000);
}

export function hoursAgo(hours: number) {
  return new Date(MOCK_NOW.getTime() - hours * 3_600_000);
}

export function daysFromNow(days: number) {
  return new Date(MOCK_NOW.getTime() + days * 86_400_000);
}

/** Small deterministic PRNG (mulberry32) so generated mock data never changes between renders. */
export function seeded(seed: number) {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = state;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
