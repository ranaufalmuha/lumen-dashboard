"use client";

import * as React from "react";
import { Button } from "@/components/ui/button";
import { Card, CardHeader } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { useToast } from "@/components/ui/toast";

type Channel = {
  key: string;
  label: string;
  description: string;
  defaultValue: boolean;
};

const GROUPS: { title: string; description: string; channels: Channel[] }[] = [
  {
    title: "Email",
    description: "Messages sent to amelia@lumen.app.",
    channels: [
      {
        key: "email-orders",
        label: "Orders and payments",
        description: "Receipts, failed charges and overdue invoices.",
        defaultValue: true,
      },
      {
        key: "email-digest",
        label: "Weekly analytics digest",
        description: "A Monday summary of traffic, revenue and churn.",
        defaultValue: true,
      },
      {
        key: "email-mentions",
        label: "Mentions and comments",
        description: "When a teammate mentions you or replies to a post.",
        defaultValue: false,
      },
      {
        key: "email-product",
        label: "Product updates",
        description: "New features, improvements and occasional tips.",
        defaultValue: false,
      },
    ],
  },
  {
    title: "Workspace activity",
    description: "In-app alerts shown in the notification menu.",
    channels: [
      {
        key: "app-customers",
        label: "New customers",
        description: "When an account signs up or upgrades.",
        defaultValue: true,
      },
      {
        key: "app-trials",
        label: "Trials ending soon",
        description: "Two days before a trial converts or expires.",
        defaultValue: true,
      },
      {
        key: "app-overdue",
        label: "Overdue invoices",
        description: "When an invoice passes its due date.",
        defaultValue: true,
      },
      {
        key: "app-posts",
        label: "Post publishing",
        description: "When a scheduled post goes live or fails.",
        defaultValue: false,
      },
    ],
  },
];

const DEFAULTS: Record<string, boolean> = Object.fromEntries(
  GROUPS.flatMap((group) =>
    group.channels.map((channel) => [channel.key, channel.defaultValue]),
  ),
);

export function NotificationSettings() {
  const { toast } = useToast();
  const [preferences, setPreferences] =
    React.useState<Record<string, boolean>>(DEFAULTS);

  const dirty = Object.keys(DEFAULTS).some(
    (key) => preferences[key] !== DEFAULTS[key],
  );

  const setChannel = (key: string, value: boolean) =>
    setPreferences((current) => ({ ...current, [key]: value }));

  const onSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    toast({
      title: "Notification preferences saved",
      description: "You can change these anytime.",
      variant: "success",
    });
  };

  return (
    <form onSubmit={onSubmit}>
      <div className="flex flex-col gap-3">
        {GROUPS.map((group) => (
          <Card key={group.title}>
            <CardHeader
              title={group.title}
              description={group.description}
            />
            <ul className="divide-y divide-line">
              {group.channels.map((channel) => (
                <li
                  key={channel.key}
                  className="flex items-start justify-between gap-4 py-3 first:pt-0 last:pb-0"
                >
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-fg">
                      {channel.label}
                    </p>
                    <p className="mt-0.5 text-xs leading-relaxed text-muted">
                      {channel.description}
                    </p>
                  </div>
                  <Switch
                    label={channel.label}
                    checked={preferences[channel.key]}
                    onChange={(value) => setChannel(channel.key, value)}
                  />
                </li>
              ))}
            </ul>
          </Card>
        ))}

        <div className="flex flex-wrap justify-end gap-2">
          <Button
            variant="secondary"
            onClick={() => setPreferences(DEFAULTS)}
            disabled={!dirty}
          >
            Reset to defaults
          </Button>
          <Button type="submit">Save preferences</Button>
        </div>
      </div>
    </form>
  );
}
