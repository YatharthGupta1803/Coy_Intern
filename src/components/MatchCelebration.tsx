"use client";

import { useState } from "react";
import type { DiscoverProfile } from "@/lib/types";
import Button from "./Button";

const CloseIcon = () => (
  <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
  </svg>
);

const ReplayIcon = () => (
  <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.2}>
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0l3.181 3.183a8.25 8.25 0 0013.803-3.7M4.031 9.865a8.25 8.25 0 0113.803-3.7l3.181 3.182"
    />
  </svg>
);

const HeartFilledIcon = () => (
  <svg width="30" height="30" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth={1.5}>
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z"
    />
  </svg>
);

const ChatBubbleIcon = () => (
  <svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.2}>
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M8.625 12a.375.375 0 11-.75 0 .375.375 0 01.75 0zm4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zM2.25 12.76c0 1.6 1.123 2.994 2.707 3.227 1.087.16 2.185.283 3.293.369V21l4.076-4.076a1.526 1.526 0 011.037-.443 48.282 48.282 0 005.68-.494c1.584-.233 2.707-1.626 2.707-3.228V6.741c0-1.602-1.123-2.995-2.707-3.228A48.394 48.394 0 0012 3c-2.392 0-4.744.175-7.043.513C3.373 3.746 2.25 5.14 2.25 6.741v6.018z"
    />
  </svg>
);

interface MatchCelebrationProps {
  profile: DiscoverProfile;
  onClose: () => void;
  onSayHi: (icebreaker?: string) => void;
}

export default function MatchCelebration({
  profile,
  onClose,
  onSayHi,
}: MatchCelebrationProps) {
  const [playKey, setPlayKey] = useState(0);
  const [selectedIcebreaker, setSelectedIcebreaker] = useState<string | null>(null);

  const city = profile.place?.split(",")[0];
  const icebreakers = [
    profile.hobbies[0] ? `Tell me about ${profile.hobbies[0]}` : "Hey! How's your week going?",
    city ? `Best spot in ${city}?` : "Coffee sometime?",
  ];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`It's a match with ${profile.name}`}
      className="fixed inset-0 z-50 overflow-y-auto bg-paper"
    >
      <div
        key={playKey}
        className="anim-play relative mx-auto flex min-h-screen w-full max-w-[var(--column)] flex-col justify-between overflow-hidden bg-paper px-4 pb-6 pt-4"
      >
        {/* Top Bar: Close + Brand + Replay */}
        <header className="z-20 flex items-center justify-between">
          <button
            type="button"
            aria-label="Close match celebration"
            onClick={onClose}
            className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border-2 border-ink bg-paper text-ink shadow-[var(--shadow-small)] transition-transform active:translate-y-[1px]"
          >
            <CloseIcon />
          </button>

          <span
            className="text-ink"
            style={{ font: "var(--text-h2)", letterSpacing: "var(--tracking-heading)" }}
          >
            coy<span className="text-pink">.</span>
          </span>

          <button
            type="button"
            onClick={() => setPlayKey((k) => k + 1)}
            className="inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-pill border-2 border-ink bg-paper px-3 text-ink shadow-[var(--shadow-small)] transition-transform active:translate-y-[1px]"
            style={{ font: "var(--text-small)" }}
          >
            <ReplayIcon />
            <span>Replay</span>
          </button>
        </header>

        {/* Centerpiece: Converging Dual-Card Match Stage */}
        <main className="z-10 flex flex-1 flex-col items-center justify-center gap-6 py-4">
          <div className="relative flex h-[276px] w-full max-w-[336px] items-center justify-center overflow-visible rounded-card border-2 border-ink bg-lavender shadow-[var(--shadow-card)]">
            {/* Geometric Neo-Brutalist Sparkle Bursts */}
            <svg
              className="anim-burst-1 pointer-events-none absolute -top-2 left-6 h-7 w-7 text-pink"
              viewBox="0 0 24 24"
              fill="currentColor"
              aria-hidden="true"
            >
              <path
                d="M12 1L14.5 9.5L23 12L14.5 14.5L12 23L9.5 14.5L1 12L9.5 9.5Z"
                stroke="var(--ink)"
                strokeWidth="1.5"
                strokeLinejoin="round"
              />
            </svg>
            <svg
              className="anim-burst-2 pointer-events-none absolute right-5 top-2 h-5 w-5 text-paper"
              viewBox="0 0 24 24"
              fill="currentColor"
              aria-hidden="true"
            >
              <circle cx="12" cy="12" r="8" stroke="var(--ink)" strokeWidth="2" />
            </svg>
            <svg
              className="anim-burst-3 pointer-events-none absolute bottom-2 left-10 h-6 w-6 text-pink"
              viewBox="0 0 24 24"
              fill="currentColor"
              aria-hidden="true"
            >
              <circle cx="12" cy="12" r="6" stroke="var(--ink)" strokeWidth="2" />
            </svg>

            {/* Left Card: You */}
            <div className="anim-card-left absolute left-2 top-3 w-[156px] overflow-hidden rounded-panel border-2 border-ink bg-paper shadow-[var(--shadow-card)]">
              <div className="flex aspect-[3/3.6] items-center justify-center overflow-hidden border-b-2 border-ink bg-blush">
                <span
                  className="flex h-16 w-16 items-center justify-center rounded-full border-2 border-ink bg-paper text-ink"
                  style={{ font: "var(--text-h1)" }}
                >
                  Y
                </span>
              </div>
              <div className="flex items-center justify-between bg-paper px-3 py-1.5">
                <span className="text-ink" style={{ font: "var(--text-small)" }}>
                  You
                </span>
                <span className="h-2 w-2 rounded-full bg-pink" aria-hidden="true" />
              </div>
            </div>

            {/* Right Card: Matched Profile */}
            <div className="anim-card-right absolute right-2 top-6 w-[156px] overflow-hidden rounded-panel border-2 border-ink bg-paper shadow-[var(--shadow-card)]">
              <div className="aspect-[3/3.6] overflow-hidden border-b-2 border-ink bg-mist">
                <img
                  src={profile.photos[0]}
                  alt={`${profile.name}'s profile photo`}
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="flex items-center justify-between bg-paper px-3 py-1.5">
                <span className="truncate text-ink" style={{ font: "var(--text-small)" }}>
                  {profile.name}
                </span>
                <span className="h-2 w-2 shrink-0 rounded-full bg-pink" aria-hidden="true" />
              </div>
            </div>

            {/* Central Popping Heart Badge */}
            <div className="anim-badge relative z-20 inline-flex h-16 w-16 items-center justify-center rounded-full border-2 border-ink bg-pink text-ink shadow-[var(--shadow-button)]">
              <HeartFilledIcon />
            </div>
          </div>

          {/* Match Headline & Copy */}
          <div className="anim-copy flex max-w-xs flex-col items-center gap-2 text-center">
            <span
              className="inline-flex items-center gap-1.5 rounded-pill border-2 border-ink bg-paper px-3 py-1 text-ink shadow-[var(--shadow-small)]"
              style={{ font: "var(--text-small)" }}
            >
              <span className="h-2 w-2 rounded-full bg-pink" aria-hidden="true" />
              Mutual crush unlocked
            </span>

            <h1
              className="text-ink"
              style={{ font: "var(--text-h1)", letterSpacing: "var(--tracking-heading)" }}
            >
              It&apos;s a match<span className="text-pink">.</span>
            </h1>

            <p className="text-slate" style={{ font: "var(--text-body)" }}>
              You and {profile.name} both added each other. Your crush is now open in Chats.
            </p>
          </div>
        </main>

        {/* Quick Icebreaker & Primary Actions */}
        <footer className="anim-actions z-20 flex flex-col gap-3">
          <div className="flex flex-col gap-2 rounded-panel border-2 border-ink bg-paper p-3 shadow-[var(--shadow-card)]">
            <span className="text-slate" style={{ font: "var(--text-small)" }}>
              Break the ice
            </span>
            <div className="flex flex-wrap gap-2">
              {icebreakers.map((prompt) => {
                const isSelected = selectedIcebreaker === prompt;
                return (
                  <button
                    key={prompt}
                    type="button"
                    onClick={() =>
                      setSelectedIcebreaker(isSelected ? null : prompt)
                    }
                    className={
                      "inline-flex cursor-pointer items-center rounded-pill border-2 px-3 py-1 text-ink transition-all " +
                      (isSelected
                        ? "border-ink bg-lavender shadow-[var(--shadow-small)]"
                        : "border-transparent bg-mist")
                    }
                    style={{ font: "var(--text-small)" }}
                  >
                    {prompt}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <Button
              variant="primary"
              onClick={() => onSayHi(selectedIcebreaker ?? undefined)}
              className="h-11 w-full gap-2"
            >
              <ChatBubbleIcon />
              <span>
                {selectedIcebreaker
                  ? `Send "${selectedIcebreaker}"`
                  : "Say hi in Chats"}
              </span>
            </Button>

            <Button variant="secondary" onClick={onClose} className="h-10 w-full">
              Keep discovering
            </Button>
          </div>
        </footer>
      </div>
    </div>
  );
}

