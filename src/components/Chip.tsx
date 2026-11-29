"use client";

import { type ButtonHTMLAttributes, forwardRef } from "react";

interface ChipProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  selected?: boolean;
  label: string;
}

const Chip = forwardRef<HTMLButtonElement, ChipProps>(
  ({ selected = false, label, className = "", ...props }, ref) => {
    const base =
      "inline-flex items-center justify-center h-[36px] rounded-pill px-4 " +
      "cursor-pointer select-none transition-all font-sans";

    const selectedStyles =
      "bg-blush border-2 border-ink shadow-[var(--shadow-small)]";

    const idleStyles =
      "bg-mist border-2 border-transparent";

    return (
      <button
        ref={ref}
        role="tab"
        aria-selected={selected}
        className={`${base} ${selected ? selectedStyles : idleStyles} ${className}`}
        style={{ font: "var(--text-button)" }}
        {...props}
      >
        {label}
      </button>
    );
  }
);

Chip.displayName = "Chip";
export default Chip;

