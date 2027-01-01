"use client";

import * as React from "react";
import { Avatar } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardHeader } from "@/components/ui/card";
import { Field } from "@/components/ui/field";
import { Input, Textarea } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { useToast } from "@/components/ui/toast";
import { CURRENT_USER } from "@/lib/nav";

const TIMEZONES = [
  "UTC",
  "America/New_York",
  "America/Los_Angeles",
  "Europe/London",
  "Europe/Berlin",
  "Asia/Jakarta",
  "Asia/Singapore",
  "Asia/Tokyo",
];

type Profile = {
  name: string;
  email: string;
  company: string;
  timezone: string;
  bio: string;
};

const INITIAL: Profile = {
  name: CURRENT_USER.name,
  email: CURRENT_USER.email,
  company: "Lumen Labs",
  timezone: "UTC",
  bio: "Operator, designer and occasional writer. I care about calm interfaces and fast tools.",
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function ProfileForm() {
  const { toast } = useToast();
  const [profile, setProfile] = React.useState<Profile>(INITIAL);
  const [errors, setErrors] = React.useState<Partial<Record<keyof Profile, string>>>(
    {},
  );

  const dirty = JSON.stringify(profile) !== JSON.stringify(INITIAL);

  const update = (patch: Partial<Profile>) => {
    setProfile((current) => ({ ...current, ...patch }));
    setErrors((current) => {
      const next = { ...current };
      for (const key of Object.keys(patch) as (keyof Profile)[]) {
        delete next[key];
      }
      return next;
    });
  };

  const onSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors: Partial<Record<keyof Profile, string>> = {};
    if (!profile.name.trim()) nextErrors.name = "Name is required.";
    if (!EMAIL_PATTERN.test(profile.email.trim())) {
      nextErrors.email = "Enter a valid email address.";
    }
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    toast({
      title: "Profile saved",
      description: "Your changes will show up across the workspace.",
      variant: "success",
    });
  };

  const onReset = () => {
    setProfile(INITIAL);
    setErrors({});
  };

  return (
    <form onSubmit={onSubmit} noValidate>
      <Card>
        <CardHeader
          title="Profile"
          description="This information is shown on your account and activity."
        />

        <div className="mb-5 flex items-center gap-4">
          <Avatar name={profile.name || "User"} size="xl" />
          <div className="min-w-0">
            <p className="truncate font-medium text-fg">
              {profile.name || "Your name"}
            </p>
            <p className="text-sm text-muted">{CURRENT_USER.role}</p>
            <p className="mt-1 text-xs text-muted">
              Initials are generated automatically from your name.
            </p>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Full name" error={errors.name}>
            <Input
              value={profile.name}
              onChange={(event) => update({ name: event.target.value })}
              autoComplete="name"
              aria-invalid={Boolean(errors.name)}
              placeholder="Your full name"
            />
          </Field>
          <Field label="Email address" error={errors.email}>
            <Input
              type="email"
              value={profile.email}
              onChange={(event) => update({ email: event.target.value })}
              autoComplete="email"
              aria-invalid={Boolean(errors.email)}
              placeholder="you@company.com"
            />
          </Field>
          <Field label="Company">
            <Input
              value={profile.company}
              onChange={(event) => update({ company: event.target.value })}
              autoComplete="organization"
            />
          </Field>
          <Field label="Timezone" hint="Used for scheduled posts and reports.">
            <Select
              value={profile.timezone}
              onChange={(timezone) => update({ timezone })}
              options={TIMEZONES.map((zone) => ({
                value: zone,
                label: zone.replace("_", " "),
              }))}
              ariaLabel="Timezone"
            />
          </Field>
        </div>

        <div className="mt-4">
          <Field label="Bio" hint="A short description for teammates.">
            <Textarea
              value={profile.bio}
              onChange={(event) => update({ bio: event.target.value })}
              rows={4}
              placeholder="What do you work on?"
            />
          </Field>
        </div>

        <div className="mt-5 flex flex-wrap justify-end gap-2 border-t border-line pt-4">
          <Button variant="secondary" onClick={onReset} disabled={!dirty}>
            Reset
          </Button>
          <Button type="submit">Save changes</Button>
        </div>
      </Card>
    </form>
  );
}
