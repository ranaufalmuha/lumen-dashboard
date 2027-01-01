import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/page-header";
import { CustomersView } from "@/features/customers/customers-view";
import { customers } from "@/lib/data/customers";

export const metadata: Metadata = { title: "Customers" };

export default function CustomersPage() {
  return (
    <>
      <PageHeader
        title="Customers"
        description="Search, filter and manage every account in your workspace."
      />
      <CustomersView customers={customers} />
    </>
  );
}
