"use client";

import { type ReactNode } from "react";

interface ListRowProps {
  /** Optional image URL for the 46px circular avatar */
  avatarSrc?: string;
  /** Single uppercase letter or emoji shown inside the avatar circle */
  avatarLetter?: string;
  /** Small tag below the avatar (e.g. "crush♥") */
  avatarTag?: string;
  /** Background colour token for the avatar circle */
  avatarBg?: string;
  title: string;
  subtitle?: string;
  /** Tertiary line of text */
  meta?: string;
  /** Action elements on the right side */
  actions?: ReactNode;
  /** Whether to show the bottom divider line */
  divider?: boolean;
  onClick?: () => void;
}

export default function ListRow({
  avatarSrc,
  avatarLetter,
  avatarTag,
  avatarBg = "var(--lavender)",
  title,
  subtitle,
  meta,
  actions,
  divider = true,
  onClick,
}: ListRowProps) {
  return (
    <div
      role={onClick ? "button" : undefined}
      tabIndex={onClick ? 0 : undefined}
      onClick={onClick}
      onKeyDown={onClick ? (e) => e.key === "Enter" && onClick() : undefined}
      className={
        "flex min-h-[72px] items-center gap-4 px-0 py-3" +
        (divider ? " border-b-2 border-line" : "") +
        (onClick ? " cursor-pointer" : "")
      }
    >
      {/* Avatar */}
      {(avatarSrc !== undefined || avatarLetter !== undefined) && (
        <div className="flex shrink-0 flex-col items-center gap-0.5">
          {avatarSrc ? (
            <img
              src={avatarSrc}
              alt={title}
              className="h-[46px] w-[46px] rounded-full border-2 border-ink object-cover"
            />
          ) : (
            <div
              className="flex h-[46px] w-[46px] items-center justify-center rounded-full"
              style={{ background: avatarBg, font: "var(--text-title)" }}
            >
              {avatarLetter}
            </div>
          )}
          {avatarTag && (
            <span
              className="rounded-pill bg-paper px-1.5 text-ink shadow-sm"
              style={{ font: "var(--text-small)", fontSize: "10px" }}
            >
              {avatarTag}
            </span>
          )}
        </div>
      )}

      {/* Text block */}
      <div className="min-w-0 flex-1">
        <div style={{ font: "var(--text-title)" }} className="truncate text-ink">
          {title}
        </div>
        {subtitle && (
          <div style={{ font: "var(--text-body)" }} className="truncate text-slate">
            {subtitle}
          </div>
        )}
        {meta && (
          <div style={{ font: "var(--text-body)" }} className="truncate text-slate">
            {meta}
          </div>
        )}
      </div>

      {/* Right-side actions */}
      {actions && <div className="flex shrink-0 items-center gap-2">{actions}</div>}
    </div>
  );
}

