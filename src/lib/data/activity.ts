import { hoursAgo } from "@/lib/format";

export type ActivityKind = "order" | "customer" | "post" | "system";

export type ActivityItem = {
  id: string;
  kind: ActivityKind;
  actor: string;
  action: string;
  target: string;
  at: string;
};

export const recentActivity: ActivityItem[] = [
  {
    id: "act-1",
    kind: "order",
    actor: "Helio Systems",
    action: "paid invoice",
    target: "INV-2400",
    at: hoursAgo(0.5).toISOString(),
  },
  {
    id: "act-2",
    kind: "customer",
    actor: "Vela Robotics",
    action: "upgraded to",
    target: "Enterprise",
    at: hoursAgo(2).toISOString(),
  },
  {
    id: "act-3",
    kind: "post",
    actor: "Amelia Hart",
    action: "published",
    target: "Introducing Lumen 2.0",
    at: hoursAgo(3).toISOString(),
  },
  {
    id: "act-4",
    kind: "order",
    actor: "Wren Publishing",
    action: "has an overdue invoice",
    target: "INV-2391",
    at: hoursAgo(5).toISOString(),
  },
  {
    id: "act-5",
    kind: "customer",
    actor: "Maya Chen",
    action: "started a trial on",
    target: "Growth",
    at: hoursAgo(8).toISOString(),
  },
  {
    id: "act-6",
    kind: "post",
    actor: "Theo Brooks",
    action: "drafted",
    target: "Tokens that scale",
    at: hoursAgo(11).toISOString(),
  },
  {
    id: "act-7",
    kind: "order",
    actor: "Kestrel Digital",
    action: "was refunded for",
    target: "INV-2392",
    at: hoursAgo(22).toISOString(),
  },
  {
    id: "act-8",
    kind: "system",
    actor: "Lumen",
    action: "completed the nightly backup for",
    target: "Workspace data",
    at: hoursAgo(26).toISOString(),
  },
  {
    id: "act-9",
    kind: "customer",
    actor: "Noah Okafor",
    action: "added 5 seats to",
    target: "Northwind Labs",
    at: hoursAgo(31).toISOString(),
  },
  {
    id: "act-10",
    kind: "post",
    actor: "Priya Patel",
    action: "edited",
    target: "How we cut page loads in half",
    at: hoursAgo(40).toISOString(),
  },
];
