"use client";

import { type ReactNode } from "react";

interface SettingsCardProps {
  /** Bold label */
  label: string;
  /** Supporting description text */
  description?: string;
  /** Right-side action (button, toggle, chevron, etc.) */
  action?: ReactNode;
  children?: ReactNode;
}

export default function SettingsCard({
  label,
  description,
  action,
  children,
}: SettingsCardProps) {
  return (
    <div className="rounded-panel bg-mist px-4 py-4">
      <div className="flex items-center justify-between gap-4">
        <div className="min-w-0 flex-1">
          <div style={{ font: "var(--text-title)" }} className="text-ink">
            {label}
          </div>
          {description && (
            <div style={{ font: "var(--text-body)" }} className="mt-0.5 text-slate">
              {description}
            </div>
          )}
        </div>
        {action && <div className="shrink-0">{action}</div>}
      </div>
      {children && <div className="mt-3">{children}</div>}
    </div>
  );
}

