import type { Metadata } from "next";
import { SettingsTabs } from "@/features/settings/settings-nav";
import { ProfileForm } from "@/features/settings/profile-form";

export const metadata: Metadata = { title: "Profile settings" };

export default function ProfileSettingsPage() {
  return (
    <>
      <SettingsTabs />
      <ProfileForm />
    </>
  );
}
