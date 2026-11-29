"use client";

import { type ButtonHTMLAttributes, forwardRef } from "react";

type Variant = "primary" | "secondary";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ variant = "primary", className = "", children, ...props }, ref) => {
    const base =
      "inline-flex items-center justify-center rounded-pill border-2 border-ink " +
      "px-6 h-10 font-sans cursor-pointer select-none transition-transform active:translate-x-[1px] active:translate-y-[1px] active:shadow-none";

    const variants: Record<Variant, string> = {
      primary:
        "bg-pink text-ink shadow-[var(--shadow-button)]",
      secondary:
        "bg-paper text-ink shadow-[var(--shadow-button)]",
    };

    const disabledStyles = "disabled:opacity-40 disabled:pointer-events-none";

    return (
      <button
        ref={ref}
        className={`${base} ${variants[variant]} ${disabledStyles} ${className}`}
        style={{ font: "var(--text-button)" }}
        {...props}
      >
        {children}
      </button>
    );
  }
);

Button.displayName = "Button";
export default Button;

