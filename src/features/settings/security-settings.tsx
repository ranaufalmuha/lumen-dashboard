"use client";

import * as React from "react";
import { Laptop, Smartphone } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardHeader } from "@/components/ui/card";
import { Field } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { useToast } from "@/components/ui/toast";

type Session = {
  id: string;
  device: string;
  meta: string;
  icon: "laptop" | "phone";
  current: boolean;
};

const INITIAL_SESSIONS: Session[] = [
  {
    id: "ses-1",
    device: "MacBook Pro · Chrome",
    meta: "Jakarta, Indonesia · Active now",
    icon: "laptop",
    current: true,
  },
  {
    id: "ses-2",
    device: "iPhone 15 · Safari",
    meta: "Jakarta, Indonesia · 2 hours ago",
    icon: "phone",
    current: false,
  },
  {
    id: "ses-3",
    device: "Windows · Edge",
    meta: "Singapore · 3 days ago",
    icon: "laptop",
    current: false,
  },
];

type PasswordErrors = { current?: string; next?: string; confirm?: string };

export function SecuritySettings() {
  const { toast } = useToast();
  const [passwords, setPasswords] = React.useState({
    current: "",
    next: "",
    confirm: "",
  });
  const [errors, setErrors] = React.useState<PasswordErrors>({});
  const [twoFactor, setTwoFactor] = React.useState(false);
  const [sessions, setSessions] = React.useState(INITIAL_SESSIONS);

  const update = (key: keyof typeof passwords, value: string) => {
    setPasswords((current) => ({ ...current, [key]: value }));
    setErrors((current) => ({ ...current, [key]: undefined }));
  };

  const onPasswordSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors: PasswordErrors = {};
    if (!passwords.current) {
      nextErrors.current = "Enter your current password.";
    }
    if (passwords.next.length < 8) {
      nextErrors.next = "Use at least 8 characters.";
    } else if (passwords.next === passwords.current) {
      nextErrors.next = "Choose a password you have not used here.";
    }
    if (passwords.confirm !== passwords.next) {
      nextErrors.confirm = "Passwords do not match.";
    }
    setErrors(nextErrors);
    if (Object.values(nextErrors).some(Boolean)) return;

    setPasswords({ current: "", next: "", confirm: "" });
    toast({
      title: "Password updated",
      description: "Use your new password the next time you sign in.",
      variant: "success",
    });
  };

  const toggleTwoFactor = (value: boolean) => {
    setTwoFactor(value);
    toast({
      title: value ? "Two-factor enabled (demo)" : "Two-factor disabled (demo)",
      description: value
        ? "Connect an authenticator app to finish setup."
        : "Your account is protected by your password only.",
    });
  };

  const signOutSession = (session: Session) => {
    setSessions((current) => current.filter((item) => item.id !== session.id));
    toast({
      title: "Session signed out",
      description: `${session.device} was signed out.`,
      variant: "success",
    });
  };

  return (
    <div className="flex flex-col gap-3">
      <Card>
        <CardHeader
          title="Change password"
          description="Update the password you use to sign in."
        />
        <form onSubmit={onPasswordSubmit} noValidate>
          <div className="grid gap-4 sm:grid-cols-2">
            <Field
              label="Current password"
              error={errors.current}
              className="sm:col-span-2 sm:max-w-sm"
            >
              <Input
                type="password"
                value={passwords.current}
                onChange={(event) => update("current", event.target.value)}
                autoComplete="current-password"
                aria-invalid={Boolean(errors.current)}
              />
            </Field>
            <Field
              label="New password"
              error={errors.next}
              hint="At least 8 characters."
            >
              <Input
                type="password"
                value={passwords.next}
                onChange={(event) => update("next", event.target.value)}
                autoComplete="new-password"
                aria-invalid={Boolean(errors.next)}
              />
            </Field>
            <Field label="Confirm new password" error={errors.confirm}>
              <Input
                type="password"
                value={passwords.confirm}
                onChange={(event) => update("confirm", event.target.value)}
                autoComplete="new-password"
                aria-invalid={Boolean(errors.confirm)}
              />
            </Field>
          </div>
          <div className="mt-5 flex justify-end border-t border-line pt-4">
            <Button type="submit">Update password</Button>
          </div>
        </form>
      </Card>

      <Card>
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="text-sm font-semibold text-fg">
                Two-factor authentication
              </h2>
              <Badge variant={twoFactor ? "success" : "neutral"}>
                {twoFactor ? "On" : "Off"}
              </Badge>
            </div>
            <p className="mt-1 text-xs leading-relaxed text-muted">
              Require a one-time code from an authenticator app in addition to
              your password.
            </p>
          </div>
          <Switch
            label="Two-factor authentication"
            checked={twoFactor}
            onChange={toggleTwoFactor}
          />
        </div>
      </Card>

      <Card>
        <CardHeader
          title="Active sessions"
          description="Devices currently signed in to your account."
        />
        <ul className="divide-y divide-line">
          {sessions.map((session) => {
            const Icon = session.icon === "laptop" ? Laptop : Smartphone;
            return (
              <li
                key={session.id}
                className="flex flex-wrap items-center justify-between gap-3 py-3 first:pt-0 last:pb-0"
              >
                <div className="flex min-w-0 items-center gap-3">
                  <span className="grid size-9 shrink-0 place-items-center rounded-[10px] bg-surface-2 text-muted">
                    <Icon className="size-4" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="flex flex-wrap items-center gap-2 text-sm font-medium text-fg">
                      <span className="truncate">{session.device}</span>
                      {session.current ? (
                        <Badge variant="accent">This device</Badge>
                      ) : null}
                    </p>
                    <p className="mt-0.5 text-xs text-muted">{session.meta}</p>
                  </div>
                </div>
                {session.current ? null : (
                  <Button
                    variant="danger-ghost"
                    size="sm"
                    onClick={() => signOutSession(session)}
                  >
                    Sign out
                  </Button>
                )}
              </li>
            );
          })}
        </ul>
      </Card>
    </div>
  );
}
