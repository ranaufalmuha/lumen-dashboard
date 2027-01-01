"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowLeft, MailCheck, Send } from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
import { Field } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { useToast } from "@/components/ui/toast";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function ForgotPasswordForm() {
  const { toast } = useToast();
  const [email, setEmail] = React.useState("");
  const [sentTo, setSentTo] = React.useState<string | null>(null);
  const [error, setError] = React.useState<string | null>(null);

  const onSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const value = email.trim();
    if (!EMAIL_PATTERN.test(value)) {
      setError("Enter the email address you use to sign in.");
      return;
    }
    setError(null);
    setSentTo(value);
  };

  if (sentTo) {
    return (
      <div>
        <span className="grid size-12 place-items-center rounded-full bg-accent-soft text-accent-text">
          <MailCheck className="size-6" aria-hidden="true" />
        </span>
        <h1 className="mt-5 text-2xl font-semibold tracking-[-0.02em] text-fg sm:text-3xl">
          Check your inbox
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-muted">
          If an account exists for{" "}
          <span className="font-medium text-fg">{sentTo}</span>, we sent a link
          to reset your password. The link expires in 30 minutes.
        </p>

        <div className="mt-8 flex flex-col gap-2">
          <Link
            href="/login"
            className={buttonVariants({ variant: "primary", className: "w-full" })}
          >
            <ArrowLeft className="size-4" aria-hidden="true" />
            Back to sign in
          </Link>
          <Button
            variant="secondary"
            className="w-full"
            onClick={() =>
              toast({
                title: "Reset email resent",
                description: `We sent another link to ${sentTo}.`,
                variant: "success",
              })
            }
          >
            Resend email
          </Button>
          <Button
            variant="ghost"
            className="w-full"
            onClick={() => setSentTo(null)}
          >
            Use a different email
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div>
      <h1 className="text-2xl font-semibold tracking-[-0.02em] text-fg sm:text-3xl">
        Forgot your password?
      </h1>
      <p className="mt-2 text-sm text-muted">
        Enter your email and we will send you a link to choose a new one.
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

        <Button type="submit" className="w-full">
          <Send className="size-4" aria-hidden="true" />
          Send reset link
        </Button>
      </form>

      <p className="mt-8 text-center text-sm text-muted">
        Remembered it?{" "}
        <Link
          href="/login"
          className="rounded font-medium text-accent-text outline-none hover:underline focus-visible:ring-2 focus-visible:ring-accent"
        >
          Back to sign in
        </Link>
      </p>
    </div>
  );
}
