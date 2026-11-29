"use client";

import { type ReactNode } from "react";
import Button from "./Button";

interface HeroCardProps {
  /** Bold heading shown on the lavender header */
  title: string;
  /** Ordered list of steps displayed in the white body */
  steps?: string[];
  /** Optional CTA button in the body */
  ctaLabel?: string;
  onCtaClick?: () => void;
  /** Anything extra to render after the steps */
  children?: ReactNode;
}

export default function HeroCard({
  title,
  steps,
  ctaLabel,
  onCtaClick,
  children,
}: HeroCardProps) {
  return (
    <div className="overflow-hidden rounded-card border-2 border-ink shadow-[var(--shadow-card)]">
      {/* Lavender header */}
      <div className="bg-lavender px-6 pb-5 pt-6">
        <h2
          className="text-ink"
          style={{ font: "var(--text-h2)", letterSpacing: "var(--tracking-heading)" }}
        >
          {title}
        </h2>
      </div>

      {/* Ink divider */}
      <div className="h-[2px] bg-ink" />

      {/* Paper body */}
      <div className="flex items-end justify-between gap-4 bg-paper px-6 py-5">
        <div className="flex-1">
          {steps && steps.length > 0 && (
            <ol className="space-y-1">
              {steps.map((step, i) => (
                <li key={i} className="flex items-start gap-3">
                  <span
                    className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-pink text-ink"
                    style={{ font: "var(--text-small)" }}
                  >
                    {i + 1}
                  </span>
                  <span style={{ font: "var(--text-strong)" }}>{step}</span>
                </li>
              ))}
            </ol>
          )}
          {children}
        </div>

        {ctaLabel && (
          <Button variant="primary" onClick={onCtaClick} className="shrink-0">
            {ctaLabel}
          </Button>
        )}
      </div>
    </div>
  );
}

