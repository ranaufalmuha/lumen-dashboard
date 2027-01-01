import type { Metadata } from "next";
import { SettingsTabs } from "@/features/settings/settings-nav";
import { SecuritySettings } from "@/features/settings/security-settings";

export const metadata: Metadata = { title: "Security settings" };

export default function SecuritySettingsPage() {
  return (
    <>
      <SettingsTabs />
      <SecuritySettings />
    </>
  );
}
