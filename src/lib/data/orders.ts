import { daysAgo, daysFromNow, seeded } from "@/lib/format";
import { customers, type CustomerPlan } from "@/lib/data/customers";

export type OrderStatus = "paid" | "pending" | "overdue" | "refunded";

export type OrderItem = {
  description: string;
  quantity: number;
  unitPrice: number;
};

export type Order = {
  id: string;
  customerId: string;
  customerName: string;
  customerEmail: string;
  company: string;
  status: OrderStatus;
  issuedAt: string;
  dueAt: string;
  method: string;
  items: OrderItem[];
  subtotal: number;
  tax: number;
  total: number;
};

export const ORDER_STATUSES: OrderStatus[] = [
  "paid",
  "pending",
  "overdue",
  "refunded",
];

const STATUS_CYCLE: OrderStatus[] = [
  "paid", "paid", "pending", "paid", "overdue", "paid",
  "refunded", "paid", "pending", "paid", "overdue", "paid",
];

const METHODS = [
  "Visa •••• 4242",
  "Mastercard •••• 5454",
  "Amex •••• 1005",
  "Bank transfer",
  "PayPal",
];

const PLAN_AMOUNT: Record<CustomerPlan, number> = {
  Starter: 29,
  Growth: 99,
  Scale: 299,
  Enterprise: 999,
};

const ADD_ONS: [string, number][] = [
  ["Extra seats (5)", 25],
  ["Priority support", 49],
  ["Analytics add-on", 39],
  ["Onboarding session", 150],
];

function buildOrders(): Order[] {
  const rng = seeded(77123);

  return Array.from({ length: 42 }, (_, i) => {
    const customer = customers[(i * 5 + 2) % customers.length];
    const status = STATUS_CYCLE[i % STATUS_CYCLE.length];
    const issued = daysAgo(1 + i * 3 + (i % 4));
    const items: OrderItem[] = [
      {
        description: `${customer.plan} plan — monthly`,
        quantity: 1,
        unitPrice: PLAN_AMOUNT[customer.plan],
      },
    ];

    if (rng() > 0.45) {
      const [description, price] = ADD_ONS[i % ADD_ONS.length];
      items.push({
        description,
        quantity: 1 + (i % 3),
        unitPrice: price,
      });
    }

    const subtotal = items.reduce(
      (sum, item) => sum + item.quantity * item.unitPrice,
      0,
    );
    const tax = Math.round(subtotal * 0.08);

    return {
      id: `INV-${2400 - i}`,
      customerId: customer.id,
      customerName: customer.name,
      customerEmail: customer.email,
      company: customer.company,
      status,
      issuedAt: issued.toISOString(),
      dueAt: (status === "paid" ? issued : daysFromNow(14 - i)).toISOString(),
      method: METHODS[i % METHODS.length],
      items,
      subtotal,
      tax,
      total: subtotal + tax,
    };
  });
}

export const orders: Order[] = buildOrders();

export function getOrderById(id: string) {
  return orders.find((order) => order.id === id);
}

export function getOrdersByCustomer(customerId: string) {
  return orders.filter((order) => order.customerId === customerId);
}
