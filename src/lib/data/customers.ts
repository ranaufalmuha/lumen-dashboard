import { hoursAgo, daysAgo, seeded } from "@/lib/format";

export type CustomerStatus = "active" | "trial" | "churned" | "invited";
export type CustomerPlan = "Starter" | "Growth" | "Scale" | "Enterprise";

export type Customer = {
  id: string;
  name: string;
  email: string;
  company: string;
  role: string;
  status: CustomerStatus;
  plan: CustomerPlan;
  mrr: number;
  lifetimeValue: number;
  orders: number;
  joinedAt: string;
  lastActiveAt: string;
  country: string;
  city: string;
  phone: string;
  tags: string[];
  notes: string;
};

export const CUSTOMER_STATUSES: CustomerStatus[] = [
  "active",
  "trial",
  "churned",
  "invited",
];

export const CUSTOMER_PLANS: CustomerPlan[] = [
  "Starter",
  "Growth",
  "Scale",
  "Enterprise",
];

export const PLAN_PRICE: Record<CustomerPlan, number> = {
  Starter: 29,
  Growth: 99,
  Scale: 299,
  Enterprise: 999,
};

const FIRST = [
  "Amelia", "Noah", "Sofia", "Liam", "Maya", "Ethan", "Priya", "Lucas",
  "Hana", "Mateo", "Zara", "Oliver", "Ines", "Kai", "Nadia", "Theo",
];

const LAST = [
  "Hart", "Okafor", "Lindqvist", "Reyes", "Chen", "Patel", "Novak", "Bennett",
  "Silva", "Kim", "Fischer", "Moreau", "Haddad", "Costa", "Ivanov", "Brooks",
];

const COMPANIES = [
  "Northwind Labs", "Acme Studio", "Helio Systems", "Juniper & Co",
  "Brightline", "Kestrel Digital", "Marrow Health", "Orbit Freight",
  "Palmer Interiors", "Quarry Analytics", "Saffron Foods", "Tidal Legal",
  "Umbra Security", "Vela Robotics", "Wren Publishing", "Zephyr Travel",
];

const ROLES = [
  "Founder", "Operations lead", "Head of Design", "Product manager",
  "Engineering manager", "Marketing lead", "Finance director", "CTO",
];

const LOCATIONS: [string, string][] = [
  ["Austin", "United States"],
  ["Portland", "United States"],
  ["Toronto", "Canada"],
  ["London", "United Kingdom"],
  ["Berlin", "Germany"],
  ["Lisbon", "Portugal"],
  ["Stockholm", "Sweden"],
  ["Singapore", "Singapore"],
  ["Sydney", "Australia"],
  ["Bengaluru", "India"],
  ["Amsterdam", "Netherlands"],
  ["São Paulo", "Brazil"],
];

const TAG_POOL = [
  "vip", "beta", "annual", "referral", "enterprise", "newsletter", "partner",
];

const STATUS_CYCLE: CustomerStatus[] = [
  "active", "active", "trial", "active", "churned", "active",
  "active", "invited", "active", "active", "trial", "active",
];

const PLAN_CYCLE: CustomerPlan[] = [
  "Growth", "Starter", "Scale", "Growth", "Enterprise", "Starter",
  "Growth", "Scale", "Starter", "Growth", "Enterprise", "Scale",
];

const NOTES: Record<CustomerStatus, string> = {
  active: "Expansion conversation booked for next quarter. Uses the API daily.",
  trial: "Evaluating the product against their current vendor. Follow up Friday.",
  churned: "Left after the last renewal. Worth a win-back campaign in Q2.",
  invited: "Invited from the waitlist but has not signed in yet.",
};

function buildCustomers(): Customer[] {
  const rng = seeded(20261231);

  return Array.from({ length: 48 }, (_, i) => {
    const first = FIRST[i % FIRST.length];
    const last = LAST[(i * 7 + 3) % LAST.length];
    const company = COMPANIES[(i * 5 + 1) % COMPANIES.length];
    const status = STATUS_CYCLE[i % STATUS_CYCLE.length];
    const plan = PLAN_CYCLE[(i * 3 + 2) % PLAN_CYCLE.length];
    const [city, country] = LOCATIONS[i % LOCATIONS.length];
    const domain = company
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "")
      .slice(0, 14);

    const mrr = status === "churned" || status === "invited"
      ? 0
      : Math.round(PLAN_PRICE[plan] * (0.9 + rng() * 0.35));
    const joinedDays = 35 + Math.floor(rng() * 620);
    const joinedAt = daysAgo(joinedDays).toISOString();
    const months = Math.max(1, Math.round(joinedDays / 30));
    const lastActiveAt =
      status === "churned"
        ? daysAgo(30 + Math.floor(rng() * 120)).toISOString()
        : status === "invited"
          ? joinedAt
          : hoursAgo(1 + Math.floor(rng() * 70)).toISOString();

    const tags = [TAG_POOL[i % TAG_POOL.length]];
    if (rng() > 0.55) tags.push(TAG_POOL[(i * 3 + 4) % TAG_POOL.length]);

    return {
      id: `CUS-${1042 + i}`,
      name: `${first} ${last}`,
      email: `${first.toLowerCase()}.${last.toLowerCase()}@${domain}.com`,
      company,
      role: ROLES[i % ROLES.length],
      status,
      plan,
      mrr,
      lifetimeValue: Math.round(mrr * months * (0.85 + rng() * 0.3)),
      orders: Math.max(1, Math.round(months * (0.6 + rng() * 0.9))),
      joinedAt,
      lastActiveAt,
      country,
      city,
      phone: `+1 (512) 555-01${String(10 + i).slice(-2)}`,
      tags: [...new Set(tags)],
      notes: NOTES[status],
    };
  });
}

export const customers: Customer[] = buildCustomers();

export function getCustomerById(id: string) {
  return customers.find((customer) => customer.id === id);
}
