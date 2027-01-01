"use client";

import { useEffect } from "react";
import { ErrorPanel } from "@/components/feedback/error-panel";

export default function AppError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return <ErrorPanel error={error} reset={reset} inShell />;
}
