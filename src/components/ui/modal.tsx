"use client";

import * as React from "react";
import { useDialog } from "@/components/ui/use-dialog";
import { cn } from "@/lib/utils";

export type ModalProps = {
  open: boolean;
  onClose: () => void;
  children: React.ReactNode;
  /** Classes for the fixed overlay root (positioning: centered, top-aligned, side sheet…). */
  className?: string;
  /** Classes for the panel itself. */
  panelClassName?: string;
  role?: "dialog" | "alertdialog";
  ariaLabel?: string;
  labelledBy?: string;
  describedBy?: string;
};

/**
 * Our own modal primitive — no native <dialog>. Handles overlay click,
 * Escape, scroll lock, focus trap and focus restore via useDialog().
 */
export function Modal({
  open,
  onClose,
  children,
  className,
  panelClassName,
  role = "dialog",
  ariaLabel,
  labelledBy,
  describedBy,
}: ModalProps) {
  const panelRef = React.useRef<HTMLDivElement>(null);
  useDialog({ open, onClose, panelRef });

  if (!open) return null;

  return (
    <div
      className={cn(
        "fixed inset-0 z-[70] flex items-center justify-center p-4 sm:p-6",
        className,
      )}
    >
      <div
        aria-hidden="true"
        className="animate-fade-in absolute inset-0 bg-black/50 backdrop-blur-[2px]"
        onClick={onClose}
      />
      <div
        ref={panelRef}
        role={role}
        aria-modal="true"
        aria-label={ariaLabel}
        aria-labelledby={labelledBy}
        aria-describedby={describedBy}
        tabIndex={-1}
        className={cn("relative z-10 outline-none", panelClassName)}
      >
        {children}
      </div>
    </div>
  );
}
