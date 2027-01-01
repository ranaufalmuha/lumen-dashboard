"use client";

import * as React from "react";
import { Moon, Sun } from "lucide-react";
import { Button } from "@/components/ui/button";
import { toggleTheme } from "@/lib/theme";

/** Toggles between light and dark. Icons swap via the `.dark` class, so there is no hydration flash. */
export function ThemeToggle() {
  return (
    <Button
      variant="secondary"
      size="icon"
      aria-label="Toggle dark mode"
      title="Toggle theme"
      onClick={toggleTheme}
    >
      <Sun className="dark:hidden" aria-hidden="true" />
      <Moon className="hidden dark:block" aria-hidden="true" />
    </Button>
  );
}
