import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/page-header";
import { OrdersView } from "@/features/orders/orders-view";
import { orders } from "@/lib/data/orders";

export const metadata: Metadata = { title: "Orders" };

export default function OrdersPage() {
  return (
    <>
      <PageHeader
        title="Orders"
        description="Track invoices, payments and outstanding balances."
      />
      <OrdersView orders={orders} />
    </>
  );
}
