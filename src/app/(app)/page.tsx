import type { Metadata } from "next";
import Link from "next/link";
import {
  Activity,
  ArrowUpRight,
  CircleDollarSign,
  TrendingDown,
  Users,
  type LucideIcon,
} from "lucide-react";
import { DonutChart } from "@/components/charts/donut-chart";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardHeader } from "@/components/ui/card";
import { PageHeader } from "@/components/ui/page-header";
import { StatCard } from "@/components/ui/stat-card";
import { ActivityFeed } from "@/features/dashboard/activity-feed";
import { RecentOrders } from "@/features/dashboard/recent-orders";
import { RevenueCard } from "@/features/dashboard/revenue-card";
import { recentActivity } from "@/lib/data/activity";
import { orders } from "@/lib/data/orders";
import { kpis, planMix, revenueSeries } from "@/lib/data/overview";
import { formatNumber } from "@/lib/format";

export const metadata: Metadata = { title: "Overview" };

const KPI_ICONS: Record<string, LucideIcon> = {
  revenue: CircleDollarSign,
  customers: Users,
  conversion: Activity,
  churn: TrendingDown,
};

export default function OverviewPage() {
  const trackedCustomers = planMix.reduce((sum, slice) => sum + slice.value, 0);

  return (
    <>
      <PageHeader
        title="Overview"
        description="Welcome back, Amelia. Here’s what’s happening across Lumen today."
      >
        <Link
          href="/analytics"
          className={buttonVariants({ variant: "primary" })}
        >
          View analytics
          <ArrowUpRight className="size-4" aria-hidden="true" />
        </Link>
      </PageHeader>

      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {kpis.map((kpi) => {
          const Icon = KPI_ICONS[kpi.key] ?? Activity;
          return (
            <StatCard
              key={kpi.key}
              label={kpi.label}
              value={kpi.value}
              delta={kpi.delta}
              trend={kpi.trend}
              good={kpi.good}
              hint={kpi.hint}
              icon={<Icon />}
            />
          );
        })}
      </div>

      <div className="mt-3 grid gap-3 xl:grid-cols-3">
        <RevenueCard points={revenueSeries} className="xl:col-span-2" />
        <Card className="flex flex-col">
          <CardHeader
            title="Plan mix"
            description="Active and trial customers by plan"
          />
          <DonutChart
            segments={planMix}
            centerValue={formatNumber(trackedCustomers)}
            centerLabel="customers"
            ariaLabel="Active and trial customers by plan"
            className="my-auto flex-col sm:flex-col"
          />
        </Card>
      </div>

      <div className="mt-3 grid gap-3 xl:grid-cols-3">
        <RecentOrders orders={orders.slice(0, 5)} className="xl:col-span-2" />
        <ActivityFeed
          items={recentActivity.slice(0, 7)}
          className="min-w-0"
        />
      </div>
    </>
  );
}
