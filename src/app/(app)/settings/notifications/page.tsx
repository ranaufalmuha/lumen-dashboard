import type { Metadata } from "next";
import { SettingsTabs } from "@/features/settings/settings-nav";
import { NotificationSettings } from "@/features/settings/notification-settings";

export const metadata: Metadata = { title: "Notification settings" };

export default function NotificationSettingsPage() {
  return (
    <>
      <SettingsTabs />
      <NotificationSettings />
    </>
  );
}
