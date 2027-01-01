"use client";

import { useSyncExternalStore } from "react";

export type Theme = "light" | "dark" | "system";
export type ResolvedTheme = "light" | "dark";

export type ThemeSnapshot = { theme: Theme; resolved: ResolvedTheme };

const STORAGE_KEY = "lumen-theme";
const listeners = new Set<() => void>();
let snapshot: ThemeSnapshot | null = null;

function systemPrefersDark() {
  return window.matchMedia("(prefers-color-scheme: dark)").matches;
}

function resolve(theme: Theme): ResolvedTheme {
  return theme === "dark" || (theme === "system" && systemPrefersDark())
    ? "dark"
    : "light";
}

function apply(resolved: ResolvedTheme) {
  document.documentElement.classList.toggle("dark", resolved === "dark");
}

function getSnapshot(): ThemeSnapshot {
  if (snapshot) return snapshot;
  let theme: Theme = "dark";
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored === "light" || stored === "dark" || stored === "system") {
      theme = stored;
    }
  } catch {
    // Storage blocked (private mode, sandboxed iframe) — fall back to system.
  }
  snapshot = { theme, resolved: resolve(theme) };
  return snapshot;
}

const SERVER_SNAPSHOT: ThemeSnapshot = { theme: "system", resolved: "light" };

function getServerSnapshot(): ThemeSnapshot {
  return SERVER_SNAPSHOT;
}

function emit() {
  for (const listener of listeners) listener();
}

export function setTheme(theme: Theme) {
  snapshot = { theme, resolved: resolve(theme) };
  try {
    localStorage.setItem(STORAGE_KEY, theme);
  } catch {
    // Ignore — the in-memory theme still applies.
  }
  apply(snapshot.resolved);
  emit();
}

export function toggleTheme() {
  setTheme(getSnapshot().resolved === "dark" ? "light" : "dark");
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  const media = window.matchMedia("(prefers-color-scheme: dark)");
  const onSystemChange = () => {
    if (getSnapshot().theme === "system") {
      snapshot = { theme: "system", resolved: media.matches ? "dark" : "light" };
      apply(snapshot.resolved);
      emit();
    }
  };
  media.addEventListener("change", onSystemChange);
  return () => {
    listeners.delete(listener);
    media.removeEventListener("change", onSystemChange);
  };
}

export function useTheme() {
  const state = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  return { ...state, setTheme, toggleTheme };
}

/** Inline script for <head> that applies the stored theme before first paint. */
export const themeInitScript = `(function(){try{var k="lumen-theme";var t=localStorage.getItem(k);t=(t==="light"||t==="dark"||t==="system")?t:"dark";var d=t==="dark"||(t==="system"&&window.matchMedia("(prefers-color-scheme: dark)").matches);document.documentElement.classList.toggle("dark",d);}catch(e){}})();`;
