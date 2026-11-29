"use client";

import { type ReactNode } from "react";

export interface Tab {
  id: string;
  label: string;
  icon: ReactNode;
}

interface BottomNavProps {
  tabs: Tab[];
  activeTab: string;
  onTabChange?: (id: string) => void;
}

export default function BottomNav({ tabs, activeTab, onTabChange }: BottomNavProps) {
  return (
    <nav className="fixed inset-x-0 bottom-0 z-50 border-t-2 border-ink bg-paper">
      <div
        className="mx-auto flex h-[69px] max-w-[var(--column)] items-center justify-around"
      >
        {tabs.map((tab) => {
          const isActive = tab.id === activeTab;
          return (
            <button
              key={tab.id}
              onClick={() => onTabChange?.(tab.id)}
              className={
                "flex min-w-[44px] flex-col items-center gap-0.5 " +
                "cursor-pointer select-none transition-all"
              }
              aria-current={isActive ? "page" : undefined}
            >
              {/* Icon container */}
              <span
                className={
                  "flex h-[34px] w-[56px] items-center justify-center rounded-pill transition-all " +
                  (isActive
                    ? "border-2 border-ink bg-pink shadow-[var(--shadow-small)]"
                    : "border-2 border-transparent")
                }
              >
                <span className={isActive ? "text-ink" : "text-slate"}>
                  {tab.icon}
                </span>
              </span>

              {/* Label */}
              <span
                className={isActive ? "text-ink" : "text-slate"}
                style={{ font: "var(--text-small)" }}
              >
                {tab.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}

