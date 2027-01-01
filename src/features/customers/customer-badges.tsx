import { Badge, type BadgeVariant } from "@/components/ui/badge";
import type { CustomerPlan, CustomerStatus } from "@/lib/data/customers";

export const CUSTOMER_STATUS_META: Record<
  CustomerStatus,
  { label: string; variant: BadgeVariant }
> = {
  active: { label: "Active", variant: "success" },
  trial: { label: "Trial", variant: "info" },
  churned: { label: "Churned", variant: "neutral" },
  invited: { label: "Invited", variant: "accent" },
};

export function CustomerStatusBadge({ status }: { status: CustomerStatus }) {
  const meta = CUSTOMER_STATUS_META[status];
  return <Badge variant={meta.variant}>{meta.label}</Badge>;
}

export function CustomerPlanBadge({ plan }: { plan: CustomerPlan }) {
  return <Badge variant="neutral">{plan}</Badge>;
}
