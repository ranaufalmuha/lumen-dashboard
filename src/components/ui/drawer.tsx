"use client";

import * as React from "react";
import { X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Modal } from "@/components/ui/modal";

export type DrawerProps = {
  open: boolean;
  onClose: () => void;
  title: React.ReactNode;
  description?: React.ReactNode;
  footer?: React.ReactNode;
  children: React.ReactNode;
};

/** Right-side sheet built on our own Modal primitive. */
export function Drawer({
  open,
  onClose,
  title,
  description,
  footer,
  children,
}: DrawerProps) {
  return (
    <Modal
      open={open}
      onClose={onClose}
      className="items-stretch justify-end p-0"
      panelClassName="animate-drawer-in flex h-full w-full max-w-md flex-col bg-surface shadow-2xl ring-1 ring-line"
      ariaLabel={typeof title === "string" ? title : "Details"}
    >
      <div className="flex items-start justify-between gap-4 border-b border-line px-5 py-4">
        <div className="min-w-0">
          <h2 className="text-base font-semibold text-fg">{title}</h2>
          {description ? (
            <p className="mt-0.5 text-sm text-muted">{description}</p>
          ) : null}
        </div>
        <Button
          variant="ghost"
          size="icon-sm"
          aria-label="Close panel"
          onClick={onClose}
        >
          <X />
        </Button>
      </div>
      <div className="min-h-0 flex-1 overflow-y-auto px-5 py-5">{children}</div>
      {footer ? (
        <div className="border-t border-line px-5 py-4">{footer}</div>
      ) : null}
    </Modal>
  );
}
