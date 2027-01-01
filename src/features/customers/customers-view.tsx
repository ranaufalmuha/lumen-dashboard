"use client";

import * as React from "react";
import Link from "next/link";
import {
  ArrowUpDown,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  CircleDollarSign,
  Clock,
  Search,
  Users,
} from "lucide-react";
import { Avatar } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button, buttonVariants } from "@/components/ui/button";
import { Drawer } from "@/components/ui/drawer";
import { EmptyState } from "@/components/ui/empty-state";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Pagination } from "@/components/ui/pagination";
import { StatCard } from "@/components/ui/stat-card";
import { Table, THead, Th, Td, Tr } from "@/components/ui/table";
import {
  CUSTOMER_STATUS_META,
  CustomerPlanBadge,
  CustomerStatusBadge,
} from "@/features/customers/customer-badges";
import {
  CUSTOMER_PLANS,
  CUSTOMER_STATUSES,
  type Customer,
  type CustomerPlan,
  type CustomerStatus,
} from "@/lib/data/customers";
import {
  formatCurrency,
  formatDate,
  formatNumber,
  formatRelative,
} from "@/lib/format";
import { cn } from "@/lib/utils";

const PAGE_SIZE = 8;

type SortKey = "name" | "mrr" | "joinedAt";
type SortDir = "asc" | "desc";

function SortHeader({
  label,
  column,
  sort,
  onSort,
  className,
}: {
  label: string;
  column: SortKey;
  sort: { key: SortKey; dir: SortDir };
  onSort: (key: SortKey) => void;
  className?: string;
}) {
  const active = sort.key === column;
  return (
    <Th
      aria-sort={
        active ? (sort.dir === "asc" ? "ascending" : "descending") : "none"
      }
      className={className}
    >
      <button
        type="button"
        onClick={() => onSort(column)}
        className={cn(
          "inline-flex items-center gap-1 rounded-md outline-none hover:text-fg focus-visible:ring-2 focus-visible:ring-accent",
          active && "text-fg",
        )}
      >
        {label}
        {active ? (
          sort.dir === "asc" ? (
            <ChevronUp className="size-3" aria-hidden="true" />
          ) : (
            <ChevronDown className="size-3" aria-hidden="true" />
          )
        ) : (
          <ArrowUpDown className="size-3 opacity-50" aria-hidden="true" />
        )}
      </button>
    </Th>
  );
}

function QuickView({ customer }: { customer: Customer }) {
  const details: [string, string][] = [
    ["Company", customer.company],
    ["Role", customer.role],
    ["Location", `${customer.city}, ${customer.country}`],
    ["Joined", formatDate(customer.joinedAt)],
    ["Last active", formatRelative(customer.lastActiveAt)],
    ["Monthly revenue", formatCurrency(customer.mrr)],
    ["Lifetime value", formatCurrency(customer.lifetimeValue)],
    ["Orders", formatNumber(customer.orders)],
  ];

  return (
    <div className="flex flex-col gap-5">
      <div className="flex items-start gap-3">
        <Avatar name={customer.name} size="lg" />
        <div className="min-w-0">
          <p className="truncate font-medium text-fg">{customer.email}</p>
          <p className="text-xs text-muted">{customer.id}</p>
          <div className="mt-2 flex flex-wrap gap-1.5">
            <CustomerStatusBadge status={customer.status} />
            <CustomerPlanBadge plan={customer.plan} />
          </div>
        </div>
      </div>

      <dl className="grid grid-cols-2 gap-x-4 gap-y-3 rounded-[12px] bg-surface-2 p-4 text-sm">
        {details.map(([label, value]) => (
          <div key={label} className="min-w-0">
            <dt className="text-xs text-muted">{label}</dt>
            <dd className="mt-0.5 truncate font-medium text-fg">{value}</dd>
          </div>
        ))}
      </dl>

      <div>
        <p className="mb-1.5 text-xs font-medium text-muted">Tags</p>
        <div className="flex flex-wrap gap-1.5">
          {customer.tags.map((tag) => (
            <Badge key={tag} variant="neutral">
              {tag}
            </Badge>
          ))}
        </div>
      </div>

      <div>
        <p className="mb-1.5 text-xs font-medium text-muted">Notes</p>
        <p className="text-sm leading-relaxed text-muted">{customer.notes}</p>
      </div>
    </div>
  );
}

export function CustomersView({ customers }: { customers: Customer[] }) {
  const [query, setQuery] = React.useState("");
  const [status, setStatus] = React.useState<"all" | CustomerStatus>("all");
  const [plan, setPlan] = React.useState<"all" | CustomerPlan>("all");
  const [sort, setSort] = React.useState<{ key: SortKey; dir: SortDir }>({
    key: "name",
    dir: "asc",
  });
  const [page, setPage] = React.useState(1);
  const [selectedId, setSelectedId] = React.useState<string | null>(null);
  const [drawerOpen, setDrawerOpen] = React.useState(false);

  const selected = React.useMemo(
    () => customers.find((customer) => customer.id === selectedId) ?? null,
    [customers, selectedId],
  );

  const filtered = React.useMemo(() => {
    const needle = query.trim().toLowerCase();
    const rows = customers.filter(
      (customer) =>
        (status === "all" || customer.status === status) &&
        (plan === "all" || customer.plan === plan) &&
        (!needle ||
          `${customer.name} ${customer.email} ${customer.company} ${customer.id}`
            .toLowerCase()
            .includes(needle)),
    );
    const direction = sort.dir === "asc" ? 1 : -1;
    return [...rows].sort((a, b) => {
      if (sort.key === "mrr") return (a.mrr - b.mrr) * direction;
      if (sort.key === "joinedAt") {
        return (Date.parse(a.joinedAt) - Date.parse(b.joinedAt)) * direction;
      }
      return a.name.localeCompare(b.name) * direction;
    });
  }, [customers, query, status, plan, sort]);

  const pageCount = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(page, pageCount);
  const rows = filtered.slice(
    (safePage - 1) * PAGE_SIZE,
    safePage * PAGE_SIZE,
  );

  const stats = React.useMemo(
    () => ({
      total: customers.length,
      active: customers.filter((customer) => customer.status === "active")
        .length,
      trial: customers.filter((customer) => customer.status === "trial").length,
      mrr: customers.reduce((sum, customer) => sum + customer.mrr, 0),
    }),
    [customers],
  );

  const filtersActive = query !== "" || status !== "all" || plan !== "all";

  const clearFilters = () => {
    setQuery("");
    setStatus("all");
    setPlan("all");
    setPage(1);
  };

  const onSort = (key: SortKey) => {
    setSort((current) =>
      current.key === key
        ? { key, dir: current.dir === "asc" ? "desc" : "asc" }
        : { key, dir: key === "name" ? "asc" : "desc" },
    );
    setPage(1);
  };

  return (
    <>
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          label="Total customers"
          value={formatNumber(stats.total)}
          hint="across all plans"
          icon={<Users />}
        />
        <StatCard
          label="Active"
          value={formatNumber(stats.active)}
          hint="paying accounts"
          icon={<CheckCircle2 />}
        />
        <StatCard
          label="On trial"
          value={formatNumber(stats.trial)}
          hint="evaluating Lumen"
          icon={<Clock />}
        />
        <StatCard
          label="Monthly revenue"
          value={formatCurrency(stats.mrr)}
          hint="from this directory"
          icon={<CircleDollarSign />}
        />
      </div>

      <div className="mt-5 flex flex-wrap items-center gap-2">
        <div className="relative w-full max-w-xs sm:w-64">
          <Search
            className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-faint"
            aria-hidden="true"
          />
          <Input
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              setPage(1);
            }}
            placeholder="Search name, company, email…"
            aria-label="Search customers"
            className="pl-9"
          />
        </div>
        <Select
          value={status}
          onChange={(value) => {
            setStatus(value as "all" | CustomerStatus);
            setPage(1);
          }}
          options={[
            { value: "all", label: "All statuses" },
            ...CUSTOMER_STATUSES.map((value) => ({
              value,
              label: CUSTOMER_STATUS_META[value].label,
            })),
          ]}
          ariaLabel="Filter by status"
          className="w-[150px]"
        />
        <Select
          value={plan}
          onChange={(value) => {
            setPlan(value as "all" | CustomerPlan);
            setPage(1);
          }}
          options={[
            { value: "all", label: "All plans" },
            ...CUSTOMER_PLANS.map((value) => ({ value, label: value })),
          ]}
          ariaLabel="Filter by plan"
          className="w-[140px]"
        />
        {filtersActive ? (
          <Button variant="ghost" size="sm" onClick={clearFilters}>
            Clear filters
          </Button>
        ) : null}
      </div>

      <div className="mt-3">
        {rows.length === 0 ? (
          <EmptyState
            icon={<Users />}
            title="No customers found"
            description="No accounts match your search and filters. Try a different name or clear the filters."
            action={
              <Button variant="secondary" onClick={clearFilters}>
                Clear filters
              </Button>
            }
          />
        ) : (
          <Table minWidth={820} aria-label="Customers">
            <THead>
              <SortHeader
                label="Customer"
                column="name"
                sort={sort}
                onSort={onSort}
              />
              <Th>Company</Th>
              <Th>Status</Th>
              <Th>Plan</Th>
              <SortHeader
                label="MRR"
                column="mrr"
                sort={sort}
                onSort={onSort}
                className="text-right"
              />
              <SortHeader
                label="Joined"
                column="joinedAt"
                sort={sort}
                onSort={onSort}
              />
              <Th className="text-right">
                <span className="sr-only">Actions</span>
              </Th>
            </THead>
            <tbody>
              {rows.map((customer) => (
                <Tr key={customer.id}>
                  <Td>
                    <div className="flex items-center gap-2.5">
                      <Avatar name={customer.name} size="md" />
                      <div className="min-w-0">
                        <Link
                          href={`/customers/${customer.id}`}
                          className="block truncate rounded font-medium text-fg outline-none hover:underline focus-visible:ring-2 focus-visible:ring-accent"
                        >
                          {customer.name}
                        </Link>
                        <p className="truncate text-xs text-muted">
                          {customer.email}
                        </p>
                      </div>
                    </div>
                  </Td>
                  <Td className="text-muted">{customer.company}</Td>
                  <Td>
                    <CustomerStatusBadge status={customer.status} />
                  </Td>
                  <Td>
                    <CustomerPlanBadge plan={customer.plan} />
                  </Td>
                  <Td className="text-right font-medium tabular-nums text-fg">
                    {customer.mrr > 0 ? formatCurrency(customer.mrr) : "—"}
                  </Td>
                  <Td className="text-muted">
                    {formatDate(customer.joinedAt)}
                  </Td>
                  <Td className="text-right">
                    <Button
                      variant="secondary"
                      size="sm"
                      onClick={() => {
                        setSelectedId(customer.id);
                        setDrawerOpen(true);
                      }}
                    >
                      View
                    </Button>
                  </Td>
                </Tr>
              ))}
            </tbody>
          </Table>
        )}
      </div>

      <Pagination
        className="mt-3"
        page={safePage}
        pageCount={pageCount}
        total={filtered.length}
        pageSize={PAGE_SIZE}
        onPageChange={setPage}
      />

      <Drawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        title={selected?.name ?? "Customer"}
        description={
          selected ? `${selected.company} · ${selected.id}` : undefined
        }
        footer={
          selected ? (
            <div className="flex items-center justify-between gap-2">
              <Button variant="secondary" onClick={() => setDrawerOpen(false)}>
                Close
              </Button>
              <Link
                href={`/customers/${selected.id}`}
                onClick={() => setDrawerOpen(false)}
                className={buttonVariants({ variant: "primary" })}
              >
                Open full profile
              </Link>
            </div>
          ) : null
        }
      >
        {selected ? <QuickView customer={selected} /> : null}
      </Drawer>
    </>
  );
}
