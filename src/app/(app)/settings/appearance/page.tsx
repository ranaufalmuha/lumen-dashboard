import type { Metadata } from "next";
import { SettingsTabs } from "@/features/settings/settings-nav";
import { AppearanceSettings } from "@/features/settings/appearance-settings";

export const metadata: Metadata = { title: "Appearance settings" };

export default function AppearanceSettingsPage() {
  return (
    <>
      <SettingsTabs />
      <AppearanceSettings />
    </>
  );
}
