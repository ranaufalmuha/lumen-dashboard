import { customers, CUSTOMER_PLANS } from "@/lib/data/customers";

export type Kpi = {
  key: string;
  label: string;
  value: string;
  delta: number;
  trend: "up" | "down";
  good: boolean;
  hint: string;
};

export const kpis: Kpi[] = [
  {
    key: "revenue",
    label: "Monthly revenue",
    value: "$48,290",
    delta: 12.4,
    trend: "up",
    good: true,
    hint: "vs November",
  },
  {
    key: "customers",
    label: "Active customers",
    value: "1,284",
    delta: 4.1,
    trend: "up",
    good: true,
    hint: "vs last month",
  },
  {
    key: "conversion",
    label: "Trial conversion",
    value: "3.42%",
    delta: 0.4,
    trend: "up",
    good: true,
    hint: "vs last month",
  },
  {
    key: "churn",
    label: "Customer churn",
    value: "1.8%",
    delta: -0.3,
    trend: "down",
    good: true,
    hint: "vs last month",
  },
];

export type RevenuePoint = { month: string; revenue: number; target: number };

export const revenueSeries: RevenuePoint[] = [
  { month: "Jan", revenue: 28400, target: 30000 },
  { month: "Feb", revenue: 30100, target: 31000 },
  { month: "Mar", revenue: 29600, target: 32000 },
  { month: "Apr", revenue: 33200, target: 33000 },
  { month: "May", revenue: 34800, target: 34000 },
  { month: "Jun", revenue: 36900, target: 35000 },
  { month: "Jul", revenue: 35400, target: 36000 },
  { month: "Aug", revenue: 38200, target: 37000 },
  { month: "Sep", revenue: 40800, target: 38000 },
  { month: "Oct", revenue: 42100, target: 40000 },
  { month: "Nov", revenue: 42960, target: 42000 },
  { month: "Dec", revenue: 48290, target: 44000 },
];

export type PlanSlice = { name: string; value: number; color: string };

const PLAN_COLORS = [
  "var(--accent)",
  "var(--chart-2)",
  "var(--chart-3)",
  "var(--chart-5)",
];

export const planMix: PlanSlice[] = CUSTOMER_PLANS.map((plan, i) => ({
  name: plan,
  value: customers.filter(
    (customer) =>
      customer.plan === plan &&
      (customer.status === "active" || customer.status === "trial"),
  ).length,
  color: PLAN_COLORS[i % PLAN_COLORS.length],
}));
