import { PageHeader } from "@/components/ui/page-header";

export default function SettingsLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <>
      <PageHeader
        title="Settings"
        description="Manage your profile, appearance, notifications and security."
      />
      <div className="min-w-0">{children}</div>
    </>
  );
}
