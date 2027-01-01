import { hoursAgo } from "@/lib/format";

export type NotificationKind = "order" | "customer" | "post" | "system";

export type AppNotification = {
  id: string;
  kind: NotificationKind;
  title: string;
  body: string;
  at: string;
  read: boolean;
  href?: string;
};

export const notifications: AppNotification[] = [
  {
    id: "ntf-1",
    kind: "order",
    title: "Payment received",
    body: "INV-2400 from Helio Systems was paid — $1,079.00.",
    at: hoursAgo(0.5).toISOString(),
    read: false,
    href: "/orders",
  },
  {
    id: "ntf-2",
    kind: "customer",
    title: "New Enterprise signup",
    body: "Vela Robotics upgraded to the Enterprise plan.",
    at: hoursAgo(2).toISOString(),
    read: false,
    href: "/customers",
  },
  {
    id: "ntf-3",
    kind: "order",
    title: "Invoice overdue",
    body: "INV-2391 from Wren Publishing is 3 days past due.",
    at: hoursAgo(5).toISOString(),
    read: false,
    href: "/orders",
  },
  {
    id: "ntf-4",
    kind: "post",
    title: "Post scheduled",
    body: "“Our 2027 roadmap” is scheduled to publish on Jan 6.",
    at: hoursAgo(9).toISOString(),
    read: true,
    href: "/posts",
  },
  {
    id: "ntf-5",
    kind: "customer",
    title: "Trial ending soon",
    body: "Marcus Chen's trial ends in 2 days.",
    at: hoursAgo(26).toISOString(),
    read: true,
    href: "/customers",
  },
  {
    id: "ntf-6",
    kind: "system",
    title: "Weekly report ready",
    body: "Your analytics digest for Dec 22 – Dec 28 is available.",
    at: hoursAgo(52).toISOString(),
    read: true,
    href: "/analytics",
  },
];
