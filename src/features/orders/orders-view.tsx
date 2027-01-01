"use client";

import * as React from "react";
import {
  CircleDollarSign,
  Clock,
  Download,
  ReceiptText,
  Search,
  Undo2,
} from "lucide-react";
import { Avatar } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Drawer } from "@/components/ui/drawer";
import { EmptyState } from "@/components/ui/empty-state";
import { Input } from "@/components/ui/input";
import { Pagination } from "@/components/ui/pagination";
import { StatCard } from "@/components/ui/stat-card";
import { Table, THead, Th, Td, Tr } from "@/components/ui/table";
import { useToast } from "@/components/ui/toast";
import {
  ORDER_STATUS_META,
  OrderStatusBadge,
} from "@/features/orders/order-status";
import {
  ORDER_STATUSES,
  type Order,
  type OrderStatus,
} from "@/lib/data/orders";
import {
  formatCurrency,
  formatCurrencyPrecise,
  formatDate,
  formatNumber,
} from "@/lib/format";
import { cn } from "@/lib/utils";

const PAGE_SIZE = 8;

function buildInvoiceText(order: Order) {
  const lines = [
    `LUMEN — INVOICE ${order.id}`,
    `Status: ${ORDER_STATUS_META[order.status].label}`,
    `Issued: ${formatDate(order.issuedAt, "long")}`,
    `Due: ${formatDate(order.dueAt, "long")}`,
    `Billed to: ${order.customerName} <${order.customerEmail}> — ${order.company}`,
    `Payment method: ${order.method}`,
    "",
    "Items",
    ...order.items.map(
      (item) =>
        `- ${item.description} × ${item.quantity} @ ${formatCurrencyPrecise(item.unitPrice)} = ${formatCurrencyPrecise(item.quantity * item.unitPrice)}`,
    ),
    "",
    `Subtotal: ${formatCurrencyPrecise(order.subtotal)}`,
    `Tax (8%): ${formatCurrencyPrecise(order.tax)}`,
    `Total: ${formatCurrencyPrecise(order.total)}`,
  ];
  return lines.join("\n");
}

function InvoiceDetail({ order }: { order: Order }) {
  const meta: [string, string][] = [
    ["Issued", formatDate(order.issuedAt, "long")],
    ["Due", formatDate(order.dueAt, "long")],
    ["Payment method", order.method],
    ["Company", order.company],
  ];

  return (
    <div className="flex flex-col gap-5">
      <div className="flex items-start gap-3">
        <Avatar name={order.customerName} size="lg" />
        <div className="min-w-0">
          <p className="truncate font-medium text-fg">{order.customerName}</p>
          <p className="truncate text-sm text-muted">{order.customerEmail}</p>
          <div className="mt-2">
            <OrderStatusBadge status={order.status} />
          </div>
        </div>
      </div>

      <dl className="grid grid-cols-2 gap-x-4 gap-y-3 rounded-[12px] bg-surface-2 p-4 text-sm">
        {meta.map(([label, value]) => (
          <div key={label} className="min-w-0">
            <dt className="text-xs text-muted">{label}</dt>
            <dd className="mt-0.5 truncate font-medium text-fg">{value}</dd>
          </div>
        ))}
      </dl>

      <div>
        <p className="mb-2 text-xs font-medium text-muted">Line items</p>
        <ul className="divide-y divide-line rounded-[12px] ring-1 ring-line">
          {order.items.map((item) => (
            <li
              key={item.description}
              className="flex items-start justify-between gap-3 px-3.5 py-3 text-sm"
            >
              <div className="min-w-0">
                <p className="font-medium text-fg">{item.description}</p>
                <p className="mt-0.5 text-xs text-muted">
                  {item.quantity} × {formatCurrencyPrecise(item.unitPrice)}
                </p>
              </div>
              <p className="shrink-0 font-medium tabular-nums text-fg">
                {formatCurrencyPrecise(item.quantity * item.unitPrice)}
              </p>
            </li>
          ))}
        </ul>
      </div>

      <dl className="flex flex-col gap-2 text-sm">
        <div className="flex justify-between">
          <dt className="text-muted">Subtotal</dt>
          <dd className="tabular-nums text-fg">
            {formatCurrencyPrecise(order.subtotal)}
          </dd>
        </div>
        <div className="flex justify-between">
          <dt className="text-muted">Tax (8%)</dt>
          <dd className="tabular-nums text-fg">
            {formatCurrencyPrecise(order.tax)}
          </dd>
        </div>
        <div className="flex justify-between border-t border-line pt-2 text-base font-semibold">
          <dt className="text-fg">Total</dt>
          <dd className="tabular-nums text-fg">
            {formatCurrencyPrecise(order.total)}
          </dd>
        </div>
      </dl>
    </div>
  );
}

export function OrdersView({ orders }: { orders: Order[] }) {
  const { toast } = useToast();
  const [status, setStatus] = React.useState<"all" | OrderStatus>("all");
  const [query, setQuery] = React.useState("");
  const [page, setPage] = React.useState(1);
  const [selectedId, setSelectedId] = React.useState<string | null>(null);
  const [drawerOpen, setDrawerOpen] = React.useState(false);

  const selected = React.useMemo(
    () => orders.find((order) => order.id === selectedId) ?? null,
    [orders, selectedId],
  );

  const counts = React.useMemo(() => {
    const result: Record<"all" | OrderStatus, number> = {
      all: orders.length,
      paid: 0,
      pending: 0,
      overdue: 0,
      refunded: 0,
    };
    for (const order of orders) result[order.status] += 1;
    return result;
  }, [orders]);

  const totals = React.useMemo(() => {
    let billed = 0;
    let outstanding = 0;
    let refunded = 0;
    for (const order of orders) {
      if (order.status === "paid") billed += order.total;
      else if (order.status === "refunded") refunded += order.total;
      else outstanding += order.total;
    }
    return { billed, outstanding, refunded };
  }, [orders]);

  const filtered = React.useMemo(() => {
    const needle = query.trim().toLowerCase();
    return orders.filter(
      (order) =>
        (status === "all" || order.status === status) &&
        (!needle ||
          `${order.id} ${order.customerName} ${order.customerEmail} ${order.company}`
            .toLowerCase()
            .includes(needle)),
    );
  }, [orders, status, query]);

  const pageCount = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(page, pageCount);
  const rows = filtered.slice(
    (safePage - 1) * PAGE_SIZE,
    safePage * PAGE_SIZE,
  );

  const downloadInvoice = (order: Order) => {
    const blob = new Blob([buildInvoiceText(order)], {
      type: "text/plain;charset=utf-8",
    });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = `${order.id}.txt`;
    anchor.click();
    URL.revokeObjectURL(url);
    toast({
      title: `${order.id} downloaded`,
      description: "A text copy of the invoice was saved to your downloads.",
      variant: "success",
    });
  };

  return (
    <>
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          label="Total billed"
          value={formatCurrency(totals.billed)}
          hint="paid invoices"
          icon={<CircleDollarSign />}
        />
        <StatCard
          label="Outstanding"
          value={formatCurrency(totals.outstanding)}
          hint="pending and overdue"
          icon={<Clock />}
        />
        <StatCard
          label="Refunded"
          value={formatCurrency(totals.refunded)}
          hint="returned to customers"
          icon={<Undo2 />}
        />
        <StatCard
          label="Invoices"
          value={formatNumber(orders.length)}
          hint={`${counts.overdue} overdue`}
          icon={<ReceiptText />}
        />
      </div>

      <div className="mt-5 flex flex-wrap items-center gap-2">
        <div
          role="group"
          aria-label="Filter by status"
          className="flex flex-wrap items-center gap-1.5"
        >
          {(["all", ...ORDER_STATUSES] as const).map((key) => {
            const label = key === "all" ? "All" : ORDER_STATUS_META[key].label;
            const active = status === key;
            return (
              <button
                key={key}
                type="button"
                aria-pressed={active}
                onClick={() => {
                  setStatus(key);
                  setPage(1);
                }}
                className={cn(
                  "inline-flex h-8 items-center gap-1.5 rounded-full px-3 text-xs font-medium ring-1 transition-colors outline-none focus-visible:ring-2 focus-visible:ring-accent",
                  active
                    ? "bg-accent-soft text-accent-text ring-accent/30"
                    : "bg-surface text-muted ring-line hover:bg-surface-2 hover:text-fg",
                )}
              >
                {label}
                <span className="tabular-nums opacity-70">{counts[key]}</span>
              </button>
            );
          })}
        </div>

        <div className="relative ml-auto w-full max-w-xs">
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
            placeholder="Search invoice or customer…"
            aria-label="Search orders"
            className="pl-9"
          />
        </div>
      </div>

      <div className="mt-3">
        {rows.length === 0 ? (
          <EmptyState
            icon={<ReceiptText />}
            title="No orders found"
            description="No invoices match your search and status filter."
            action={
              <Button
                variant="secondary"
                onClick={() => {
                  setStatus("all");
                  setQuery("");
                  setPage(1);
                }}
              >
                Clear filters
              </Button>
            }
          />
        ) : (
          <Table minWidth={820} aria-label="Orders">
            <THead>
              <Th>Invoice</Th>
              <Th>Customer</Th>
              <Th>Issued</Th>
              <Th>Due</Th>
              <Th>Status</Th>
              <Th className="text-right">Amount</Th>
              <Th className="text-right">
                <span className="sr-only">Actions</span>
              </Th>
            </THead>
            <tbody>
              {rows.map((order) => (
                <Tr key={order.id}>
                  <Td className="font-mono text-xs text-fg">{order.id}</Td>
                  <Td>
                    <div className="flex items-center gap-2.5">
                      <Avatar name={order.customerName} size="sm" />
                      <div className="min-w-0">
                        <p className="truncate font-medium text-fg">
                          {order.customerName}
                        </p>
                        <p className="truncate text-xs text-muted">
                          {order.customerEmail}
                        </p>
                      </div>
                    </div>
                  </Td>
                  <Td className="whitespace-nowrap text-muted">
                    {formatDate(order.issuedAt)}
                  </Td>
                  <Td className="whitespace-nowrap text-muted">
                    {formatDate(order.dueAt)}
                  </Td>
                  <Td>
                    <OrderStatusBadge status={order.status} />
                  </Td>
                  <Td className="text-right font-medium tabular-nums text-fg">
                    {formatCurrency(order.total)}
                  </Td>
                  <Td className="text-right">
                    <Button
                      variant="secondary"
                      size="sm"
                      onClick={() => {
                        setSelectedId(order.id);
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
        title={selected ? `Invoice ${selected.id}` : "Invoice"}
        description={selected ? `Billed to ${selected.company}` : undefined}
        footer={
          selected ? (
            <div className="flex items-center justify-between gap-2">
              <Button variant="secondary" onClick={() => setDrawerOpen(false)}>
                Close
              </Button>
              <Button onClick={() => downloadInvoice(selected)}>
                <Download className="size-4" aria-hidden="true" />
                Download invoice
              </Button>
            </div>
          ) : null
        }
      >
        {selected ? <InvoiceDetail order={selected} /> : null}
      </Drawer>
    </>
  );
}
