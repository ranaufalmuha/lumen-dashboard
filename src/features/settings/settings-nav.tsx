"use client";

import * as React from "react";
import { usePathname, useRouter } from "next/navigation";
import { Tabs } from "@/components/ui/tabs";
import { SETTINGS_NAV } from "@/lib/nav";

/** Horizontal tabs for the settings page — no secondary sidebar. */
export function SettingsTabs() {
  const pathname = usePathname();
  const router = useRouter();

  return (
    <Tabs
      ariaLabel="Settings sections"
      value={pathname}
      onChange={(value) => router.push(value)}
      items={SETTINGS_NAV.map((item) => ({
        value: item.href,
        label: item.label,
      }))}
      className="mb-5"
    />
  );
}
