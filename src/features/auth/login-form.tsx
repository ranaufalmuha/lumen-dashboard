"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Eye, EyeOff, KeyRound, Loader2, LogIn } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Field } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { useToast } from "@/components/ui/toast";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function LoginForm() {
  const router = useRouter();
  const { toast } = useToast();
  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [showPassword, setShowPassword] = React.useState(false);
  const [remember, setRemember] = React.useState(true);
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);

  const onSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!EMAIL_PATTERN.test(email.trim())) {
      setError("Enter a valid email address.");
      return;
    }
    if (password.length < 8) {
      setError("Password must be at least 8 characters.");
      return;
    }
    setError(null);
    setLoading(true);
    window.setTimeout(() => router.push("/"), 500);
  };

  return (
    <div>
      <h1 className="text-2xl font-semibold tracking-[-0.02em] text-fg sm:text-3xl">
        Welcome back
      </h1>
      <p className="mt-2 text-sm text-muted">
        Sign in to your Lumen workspace to pick up where you left off.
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

        <Field label="Email address">
          <Input
            type="email"
            autoComplete="email"
            placeholder="you@company.com"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
          />
        </Field>

        <Field label="Password">
          <div className="relative">
            <Input
              type={showPassword ? "text" : "password"}
              autoComplete="current-password"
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

        <div className="flex items-center justify-between gap-2 text-sm">
          <Checkbox
            checked={remember}
            onChange={setRemember}
            className="items-center"
          >
            Remember me
          </Checkbox>
          <Link
            href="/forgot-password"
            className="rounded font-medium text-accent-text outline-none hover:underline focus-visible:ring-2 focus-visible:ring-accent"
          >
            Forgot password?
          </Link>
        </div>

        <Button type="submit" disabled={loading} className="w-full">
          {loading ? (
            <Loader2 className="size-4 animate-spin" aria-hidden="true" />
          ) : (
            <LogIn className="size-4" aria-hidden="true" />
          )}
          {loading ? "Signing in…" : "Sign in"}
        </Button>
      </form>

      <div className="my-6 flex items-center gap-3">
        <span className="h-px flex-1 bg-line" />
        <span className="text-xs text-muted">or</span>
        <span className="h-px flex-1 bg-line" />
      </div>

      <Button
        variant="secondary"
        className="w-full"
        onClick={() =>
          toast({
            title: "SSO is not connected",
            description: "Use email and password in this demo template.",
          })
        }
      >
        <KeyRound className="size-4" aria-hidden="true" />
        Continue with SSO
      </Button>

      <p className="mt-8 text-center text-sm text-muted">
        New to Lumen?{" "}
        <Link
          href="/signup"
          className="rounded font-medium text-accent-text outline-none hover:underline focus-visible:ring-2 focus-visible:ring-accent"
        >
          Create an account
        </Link>
      </p>
      <p className="mt-4 rounded-[10px] bg-surface-2 px-3 py-2.5 text-xs leading-relaxed text-muted ring-1 ring-line">
        Demo tip: any email and a password of 8 or more characters signs you in.
      </p>
    </div>
  );
}
