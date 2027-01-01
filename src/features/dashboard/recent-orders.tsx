import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Avatar } from "@/components/ui/avatar";
import { Table, THead, Th, Td, Tr } from "@/components/ui/table";
import { OrderStatusBadge } from "@/features/orders/order-status";
import type { Order } from "@/lib/data/orders";
import { formatCurrency, formatDate } from "@/lib/format";

export function RecentOrders({
  orders,
  className,
}: {
  orders: Order[];
  className?: string;
}) {
  return (
    <section className={className} aria-labelledby="recent-orders-title">
      <div className="mb-3 flex items-center justify-between gap-3">
        <div>
          <h2 id="recent-orders-title" className="text-sm font-semibold text-fg">
            Recent orders
          </h2>
          <p className="mt-0.5 text-xs text-muted">
            The latest invoices across all customers
          </p>
        </div>
        <Link
          href="/orders"
          className="inline-flex items-center gap-1 rounded-md px-1 text-xs font-medium text-accent-text outline-none hover:underline focus-visible:ring-2 focus-visible:ring-accent"
        >
          View all
          <ArrowUpRight className="size-3.5" aria-hidden="true" />
        </Link>
      </div>

      <Table minWidth={620} aria-label="Recent orders">
        <THead>
          <Th>Customer</Th>
          <Th>Invoice</Th>
          <Th>Status</Th>
          <Th>Issued</Th>
          <Th className="text-right">Amount</Th>
        </THead>
        <tbody>
          {orders.map((order) => (
            <Tr key={order.id}>
              <Td>
                <div className="flex items-center gap-2.5">
                  <Avatar name={order.customerName} size="sm" />
                  <div className="min-w-0">
                    <p className="truncate font-medium text-fg">
                      {order.customerName}
                    </p>
                    <p className="truncate text-xs text-muted">
                      {order.company}
                    </p>
                  </div>
                </div>
              </Td>
              <Td className="font-mono text-xs text-muted">{order.id}</Td>
              <Td>
                <OrderStatusBadge status={order.status} />
              </Td>
              <Td className="text-muted">{formatDate(order.issuedAt)}</Td>
              <Td className="text-right font-medium tabular-nums text-fg">
                {formatCurrency(order.total)}
              </Td>
            </Tr>
          ))}
        </tbody>
      </Table>
    </section>
  );
}
