import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  Calendar,
  CircleDollarSign,
  Mail,
  ReceiptText,
  Wallet,
} from "lucide-react";
import { Avatar } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardHeader } from "@/components/ui/card";
import { EmptyState } from "@/components/ui/empty-state";
import { StatCard } from "@/components/ui/stat-card";
import { Table, THead, Th, Td, Tr } from "@/components/ui/table";
import {
  CustomerPlanBadge,
  CustomerStatusBadge,
} from "@/features/customers/customer-badges";
import { OrderStatusBadge } from "@/features/orders/order-status";
import { getCustomerById } from "@/lib/data/customers";
import { getOrdersByCustomer } from "@/lib/data/orders";
import {
  formatCurrency,
  formatDate,
  formatNumber,
  formatRelative,
} from "@/lib/format";

type PageProps = { params: Promise<{ id: string }> };

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { id } = await params;
  const customer = getCustomerById(id);
  return { title: customer ? customer.name : "Customer not found" };
}

export default async function CustomerDetailPage({ params }: PageProps) {
  const { id } = await params;
  const customer = getCustomerById(id);
  if (!customer) notFound();

  const customerOrders = getOrdersByCustomer(customer.id).slice(0, 5);

  const details: [string, string][] = [
    ["Email", customer.email],
    ["Phone", customer.phone],
    ["Company", customer.company],
    ["Role", customer.role],
    ["Location", `${customer.city}, ${customer.country}`],
    ["Last active", formatRelative(customer.lastActiveAt)],
    ["Customer ID", customer.id],
  ];

  return (
    <>
      <Link
        href="/customers"
        className="mb-4 inline-flex items-center gap-1.5 rounded-md text-sm text-muted transition-colors outline-none hover:text-fg focus-visible:ring-2 focus-visible:ring-accent"
      >
        <ArrowLeft className="size-4" aria-hidden="true" />
        Back to customers
      </Link>

      <Card className="flex flex-wrap items-start justify-between gap-4">
        <div className="flex min-w-0 items-start gap-4">
          <Avatar name={customer.name} size="xl" />
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="text-xl font-semibold tracking-[-0.01em] text-fg sm:text-2xl">
                {customer.name}
              </h1>
              <CustomerStatusBadge status={customer.status} />
              <CustomerPlanBadge plan={customer.plan} />
            </div>
            <p className="mt-1 text-sm text-muted">
              {customer.role} · {customer.company}
            </p>
            <p className="text-sm text-muted">{customer.email}</p>
          </div>
        </div>
        <a
          href={`mailto:${customer.email}`}
          className={buttonVariants({ variant: "primary" })}
        >
          <Mail className="size-4" aria-hidden="true" />
          Email customer
        </a>
      </Card>

      <div className="mt-3 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          label="Monthly revenue"
          value={formatCurrency(customer.mrr)}
          hint={`${customer.plan} plan`}
          icon={<CircleDollarSign />}
        />
        <StatCard
          label="Lifetime value"
          value={formatCurrency(customer.lifetimeValue)}
          hint="estimated to date"
          icon={<Wallet />}
        />
        <StatCard
          label="Orders"
          value={formatNumber(customer.orders)}
          hint="invoices billed"
          icon={<ReceiptText />}
        />
        <StatCard
          label="Customer since"
          value={formatDate(customer.joinedAt)}
          hint={formatRelative(customer.joinedAt)}
          icon={<Calendar />}
        />
      </div>

      <div className="mt-3 grid gap-3 xl:grid-cols-3">
        <Card>
          <CardHeader title="Details" />
          <dl className="divide-y divide-line text-sm">
            {details.map(([label, value]) => (
              <div
                key={label}
                className="flex items-center justify-between gap-3 py-2.5"
              >
                <dt className="shrink-0 text-muted">{label}</dt>
                <dd className="truncate text-right font-medium text-fg">
                  {value}
                </dd>
              </div>
            ))}
            <div className="flex items-center justify-between gap-3 py-2.5">
              <dt className="shrink-0 text-muted">Tags</dt>
              <dd className="flex flex-wrap justify-end gap-1.5">
                {customer.tags.map((tag) => (
                  <Badge key={tag} variant="neutral">
                    {tag}
                  </Badge>
                ))}
              </dd>
            </div>
          </dl>
        </Card>

        <section className="xl:col-span-2" aria-labelledby="customer-orders">
          <div className="mb-3">
            <h2 id="customer-orders" className="text-sm font-semibold text-fg">
              Recent orders
            </h2>
            <p className="mt-0.5 text-xs text-muted">
              Latest invoices for this customer
            </p>
          </div>
          {customerOrders.length === 0 ? (
            <EmptyState
              icon={<ReceiptText />}
              title="No orders yet"
              description="This customer has not been billed yet."
            />
          ) : (
            <Table minWidth={520} aria-label="Recent orders">
              <THead>
                <Th>Invoice</Th>
                <Th>Issued</Th>
                <Th>Status</Th>
                <Th className="text-right">Amount</Th>
              </THead>
              <tbody>
                {customerOrders.map((order) => (
                  <Tr key={order.id}>
                    <Td className="font-mono text-xs text-muted">{order.id}</Td>
                    <Td className="text-muted">
                      {formatDate(order.issuedAt)}
                    </Td>
                    <Td>
                      <OrderStatusBadge status={order.status} />
                    </Td>
                    <Td className="text-right font-medium tabular-nums text-fg">
                      {formatCurrency(order.total)}
                    </Td>
                  </Tr>
                ))}
              </tbody>
            </Table>
          )}
        </section>
      </div>

      <Card className="mt-3">
        <CardHeader title="Notes" description="Internal context for your team" />
        <p className="text-sm leading-relaxed text-muted">{customer.notes}</p>
      </Card>
    </>
  );
}
