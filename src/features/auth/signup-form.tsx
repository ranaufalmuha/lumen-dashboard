"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Eye, EyeOff, Loader2, UserPlus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Field } from "@/components/ui/field";
import { Input } from "@/components/ui/input";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function SignupForm() {
  const router = useRouter();
  const [name, setName] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [agreed, setAgreed] = React.useState(false);
  const [showPassword, setShowPassword] = React.useState(false);
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);

  const onSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (name.trim().length < 2) {
      setError("Tell us your name so teammates can recognize you.");
      return;
    }
    if (!EMAIL_PATTERN.test(email.trim())) {
      setError("Enter a valid email address.");
      return;
    }
    if (password.length < 8) {
      setError("Password must be at least 8 characters.");
      return;
    }
    if (!agreed) {
      setError("Please accept the terms to create your account.");
      return;
    }
    setError(null);
    setLoading(true);
    window.setTimeout(() => router.push("/"), 500);
  };

  return (
    <div>
      <h1 className="text-2xl font-semibold tracking-[-0.02em] text-fg sm:text-3xl">
        Create your account
      </h1>
      <p className="mt-2 text-sm text-muted">
        Start with the full workspace free for 14 days. No card required.
      </p>

      <form onSubmit={onSubmit} noValidate className="mt-8 flex flex-col gap-4">
        {error ? (
          <p
            role="alert"
            className="rounded-[10px] bg-danger-soft px-3.5 py-2.5 text-sm font-medium text-danger"
          >
            {error}
          </p>
        ) : null}

        <Field label="Full name">
          <Input
            autoComplete="name"
            placeholder="Amelia Hart"
            value={name}
            onChange={(event) => setName(event.target.value)}
          />
        </Field>

        <Field label="Work email">
          <Input
            type="email"
            autoComplete="email"
            placeholder="you@company.com"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
          />
        </Field>

        <Field label="Password" hint="At least 8 characters.">
          <div className="relative">
            <Input
              type={showPassword ? "text" : "password"}
              autoComplete="new-password"
              placeholder="••••••••"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              className="pr-10"
            />
            <button
              type="button"
              onClick={() => setShowPassword((value) => !value)}
              aria-label={showPassword ? "Hide password" : "Show password"}
              aria-pressed={showPassword}
              className="absolute top-1/2 right-1.5 grid size-7 -translate-y-1/2 place-items-center rounded-md text-muted outline-none hover:bg-surface-2 hover:text-fg focus-visible:ring-2 focus-visible:ring-accent"
            >
              {showPassword ? (
                <EyeOff className="size-4" aria-hidden="true" />
              ) : (
                <Eye className="size-4" aria-hidden="true" />
              )}
            </button>
          </div>
        </Field>

        <Checkbox checked={agreed} onChange={setAgreed}>
          I agree to the{" "}
          <span className="font-medium text-fg underline underline-offset-2">
            Terms of Service
          </span>{" "}
          and{" "}
          <span className="font-medium text-fg underline underline-offset-2">
            Privacy Policy
          </span>
          .
        </Checkbox>

        <Button type="submit" disabled={loading} className="w-full">
          {loading ? (
            <Loader2 className="size-4 animate-spin" aria-hidden="true" />
          ) : (
            <UserPlus className="size-4" aria-hidden="true" />
          )}
          {loading ? "Creating account…" : "Create account"}
        </Button>
      </form>

      <p className="mt-8 text-center text-sm text-muted">
        Already have an account?{" "}
        <Link
          href="/login"
          className="rounded font-medium text-accent-text outline-none hover:underline focus-visible:ring-2 focus-visible:ring-accent"
        >
          Sign in
        </Link>
      </p>
    </div>
  );
}
