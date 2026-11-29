"use client";

import { forwardRef, type InputHTMLAttributes } from "react";

interface ToggleProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "type" | "onToggle"> {
  on?: boolean;
  onToggle?: (value: boolean) => void;
}

const Toggle = forwardRef<HTMLInputElement, ToggleProps>(
  ({ on = false, onToggle, className = "", ...props }, ref) => {
    return (
      <label
        className={`relative inline-flex h-[32px] w-[52px] cursor-pointer items-center ${className}`}
      >
        <input
          ref={ref}
          type="checkbox"
          checked={on}
          onChange={(e) => onToggle?.(e.target.checked)}
          className="peer sr-only"
          {...props}
        />
        {/* Track */}
        <span
          className={
            "absolute inset-0 rounded-pill border-2 transition-colors " +
            "peer-checked:border-pink peer-checked:bg-pink " +
            "border-dash bg-mist"
          }
        />
        {/* Knob */}
        <span
          className={
            "absolute left-[3px] top-[3px] h-[26px] w-[26px] rounded-full bg-paper " +
            "shadow-sm transition-transform peer-checked:translate-x-[20px]"
          }
        />
      </label>
    );
  }
);

Toggle.displayName = "Toggle";
export default Toggle;
