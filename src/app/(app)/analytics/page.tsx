import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/page-header";
import { AnalyticsView } from "@/features/analytics/analytics-view";
import { analyticsDaily } from "@/lib/data/analytics";

export const metadata: Metadata = { title: "Analytics" };

export default function AnalyticsPage() {
  return (
    <>
      <PageHeader
        title="Analytics"
        description="Traffic, acquisition and engagement across your site."
      />
      <AnalyticsView daily={analyticsDaily} />
    </>
  );
}
