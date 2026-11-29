"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import demoProfilesJson from "../../data/coy_demo_profiles.json";
import type { DiscoverProfile, SwipeDirection, SwipeRecord } from "@/lib/types";
import Button from "./Button";
import Chip from "./Chip";
import MatchCelebration from "./MatchCelebration";

const FALLBACK_PROFILES = demoProfilesJson.profiles as DiscoverProfile[];

/* ── Rounded outline icons (2px stroke) ───────────────────── */
const CloseIcon = () => (
  <svg width="24" height="24" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
  </svg>
);

const HeartIcon = () => (
  <svg width="24" height="24" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.2}>
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z"
    />
  </svg>
);

const UndoIcon = () => (
  <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.2}>
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M9 15L3 9m0 0l6-6M3 9h12a6 6 0 010 12h-3"
    />
  </svg>
);

const PinIcon = () => (
  <svg width="15" height="15" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z"
    />
  </svg>
);

const VerifiedIcon = () => (
  <svg width="12" height="12" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.8}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
  </svg>
);

const ArrowUpIcon = () => (
  <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.4}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 19.5v-15m0 0l-6.75 6.75M12 4.5l6.75 6.75" />
  </svg>
);

function HobbyIcon({ hobby }: { hobby: string }) {
  const h = hobby.toLowerCase();

  // Coffee / Matcha / Tea / Cafe
  if (h.includes("coffee") || h.includes("matcha") || h.includes("cafe") || h.includes("tea")) {
    return (
      <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M17 8h1a3 3 0 010 6h-1M4 8h13v6a5 5 0 01-5 5H9a5 5 0 01-5-5V8zM4 20h13" />
      </svg>
    );
  }

  // Photography / Film
  if (h.includes("photo") || h.includes("film")) {
    return (
      <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 8.5A2.5 2.5 0 015.5 6h2l1.5-2h6l1.5 2h2A2.5 2.5 0 0121 8.5v9a2.5 2.5 0 01-2.5 2.5h-13A2.5 2.5 0 013 17.5v-9z" />
        <circle cx="12" cy="13" r="3" />
      </svg>
    );
  }

  // Music / Gigs / Vinyl / Guitar / Singing / Tabla
  if (
    h.includes("music") ||
    h.includes("gig") ||
    h.includes("jazz") ||
    h.includes("vinyl") ||
    h.includes("guitar") ||
    h.includes("singing") ||
    h.includes("tabla")
  ) {
    return (
      <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 18V6l10-2v12" />
        <circle cx="6.5" cy="18" r="2.5" />
        <circle cx="16.5" cy="16" r="2.5" />
      </svg>
    );
  }

  // Books / Reading / Journaling / Poetry
  if (h.includes("book") || h.includes("reading") || h.includes("journal") || h.includes("poetry")) {
    return (
      <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.5c-2.2-1.5-5-1.8-7.5-1v13c2.5-.8 5.3-.5 7.5 1m0-13c2.2-1.5 5-1.8 7.5-1v13c-2.5-.8-5.3-.5-7.5 1m0-13v13" />
      </svg>
    );
  }

  // Food / Baking / Cooking
  if (h.includes("food") || h.includes("baking") || h.includes("cooking")) {
    return (
      <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M6 3v7a3 3 0 003 3v8M10 3v5M14 3v18m0-10c2.5 0 4-2 4-5V3" />
      </svg>
    );
  }

  // Gaming / Esports / Chess / Board games
  if (h.includes("gaming") || h.includes("esports") || h.includes("chess") || h.includes("board")) {
    return (
      <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M6.5 9h11a3.5 3.5 0 013.4 4.3l-.7 3A2.5 2.5 0 0117.8 18c-1 0-1.9-.5-2.4-1.3L14.5 15h-5l-.9 1.7A2.8 2.8 0 016.2 18a2.5 2.5 0 01-2.4-1.7l-.7-3A3.5 3.5 0 016.5 9z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M8 12h2m-1-1v2m6-1h.01" />
      </svg>
    );
  }

  // Coding / Robotics / Finance
  if (h.includes("coding") || h.includes("robotics") || h.includes("finance")) {
    return (
      <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M8 9l-3 3 3 3m8-6l3 3-3 3m-5 2l2-10" />
      </svg>
    );
  }

  // Art / Painting / Pottery / Sketching / Fashion / Makeup
  if (
    h.includes("paint") ||
    h.includes("pottery") ||
    h.includes("sketch") ||
    h.includes("watercolour") ||
    h.includes("fashion") ||
    h.includes("makeup")
  ) {
    return (
      <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 3a9 9 0 100 18 2 2 0 002-2v-1a2 2 0 012-2h1a4 4 0 004-4 9 9 0 00-9-9z" />
      </svg>
    );
  }

  // Outdoors / Walks / Hiking / Trekking / Travel / Road trips / Beach
  if (
    h.includes("walk") ||
    h.includes("hik") ||
    h.includes("trek") ||
    h.includes("travel") ||
    h.includes("road") ||
    h.includes("beach")
  ) {
    return (
      <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 19l6.5-10 4.5 6 3-4 4 8H3z" />
      </svg>
    );
  }

  // Sports / Fitness / Gym / Running / Cycling / Swimming / Yoga / Dance
  if (
    h.includes("basketball") ||
    h.includes("football") ||
    h.includes("cricket") ||
    h.includes("badminton") ||
    h.includes("tennis") ||
    h.includes("running") ||
    h.includes("marathon") ||
    h.includes("cycling") ||
    h.includes("swim") ||
    h.includes("gym") ||
    h.includes("fitness") ||
    h.includes("yoga") ||
    h.includes("formula") ||
    h.includes("dance") ||
    h.includes("garba")
  ) {
    return (
      <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M13 3L5 14h6l-1 7 8-11h-6l1-7z" />
      </svg>
    );
  }

  // Theatre / K-dramas / Documentaries / Anime / Podcasts / Memes
  if (
    h.includes("theatre") ||
    h.includes("drama") ||
    h.includes("doc") ||
    h.includes("anime") ||
    h.includes("podcast") ||
    h.includes("meme")
  ) {
    return (
      <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <rect x="3" y="5" width="18" height="14" rx="2.5" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M10 9.5l5 2.5-5 2.5v-5z" />
      </svg>
    );
  }

  // Default (Dogs / Volunteering / Sustainable living / etc.)
  return (
    <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 3l2.4 5.2L20 9l-4 4 .9 5.5L12 16l-4.9 2.5L8 13 4 9l5.6-.8L12 3z" />
    </svg>
  );
}

type FilterKey = "all" | "verified" | "nearby";

const SWIPE_THRESHOLD = 95;

interface DiscoverSwipeDeckProps {
  onOpenChats?: () => void;
}

export default function DiscoverSwipeDeck({ onOpenChats }: DiscoverSwipeDeckProps) {
  const [profiles, setProfiles] = useState<DiscoverProfile[]>(FALLBACK_PROFILES);
  const [swipes, setSwipes] = useState<SwipeRecord[]>([]);
  const [filter, setFilter] = useState<FilterKey>("all");
  const [photoIndex, setPhotoIndex] = useState(0);
  const [failedPhotos, setFailedPhotos] = useState<Record<string, boolean>>({});
  const [expanded, setExpanded] = useState(false);
  const [matchedProfile, setMatchedProfile] = useState<DiscoverProfile | null>(null);

  // Drag state
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [exitDirection, setExitDirection] = useState<SwipeDirection | null>(null);
  const [lastActionFeedback, setLastActionFeedback] = useState<string | null>(null);
  const pointerStart = useRef<{ x: number; y: number } | null>(null);
  const latestOffset = useRef({ x: 0, y: 0 });
  const didDrag = useRef(false);

  useEffect(() => {
    let active = true;
    async function load() {
      try {
        const res = await fetch("/api/discover");
        if (!res.ok) return;
        const json = await res.json();
        if (active && json.success && json.data) {
          if (Array.isArray(json.data.profiles) && json.data.profiles.length > 0) {
            setProfiles(json.data.profiles);
          }
          setSwipes(json.data.swipes ?? []);
        }
      } catch {
        // Keep fallback profiles if API is unavailable
      }
    }
    load();
    return () => {
      active = false;
    };
  }, []);

  const filteredProfiles = profiles.filter((p) => {
    if (filter === "verified") return p.verified === true;
    if (filter === "nearby") return Boolean(p.source_context || p.bio);
    return true;
  });

  const swipedIds = new Set(swipes.map((s) => s.profileId));
  const remaining = filteredProfiles.filter((p) => !swipedIds.has(p.id));
  const currentProfile = remaining[0] ?? null;
  const nextProfile = remaining[1] ?? null;
  const likedCount = swipes.filter((s) => s.action === "like").length;

  const commitSwipe = useCallback(
    async (direction: SwipeDirection) => {
      if (!currentProfile || exitDirection) return;
      const targetProfile = currentProfile;
      const targetId = targetProfile.id;
      const targetName = targetProfile.name;
      const isMutualMatch = direction === "like" && targetProfile.likedYou === true;

      setExitDirection(direction);
      setLastActionFeedback(
        isMutualMatch
          ? `Matched with ${targetName}!`
          : direction === "like"
            ? `Added ${targetName} to Crushes`
            : `Passed on ${targetName}`
      );

      setTimeout(() => {
        setSwipes((prev) => [
          ...prev.filter((s) => s.profileId !== targetId),
          { profileId: targetId, action: direction, timestamp: new Date().toISOString() },
        ]);
        setPhotoIndex(0);
        setExpanded(false);
        latestOffset.current = { x: 0, y: 0 };
        setDragOffset({ x: 0, y: 0 });
        setExitDirection(null);

        if (isMutualMatch) {
          setMatchedProfile(targetProfile);
        }
      }, 220);

      try {
        await fetch("/api/discover", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ profileId: targetId, action: direction }),
        });
      } catch {
        // UI state already updated
      }
    },
    [currentProfile, exitDirection]
  );

  const handleUndo = useCallback(async () => {
    if (swipes.length === 0 || exitDirection) return;
    setSwipes((prev) => prev.slice(0, -1));
    setPhotoIndex(0);
    setExpanded(false);
    try {
      await fetch("/api/discover", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "undo" }),
      });
    } catch {
      // UI state already updated
    }
  }, [swipes.length, exitDirection]);

  const handleReset = useCallback(async () => {
    setSwipes([]);
    setPhotoIndex(0);
    setExpanded(false);
    try {
      await fetch("/api/discover", { method: "DELETE" });
    } catch {
      // UI state already updated
    }
  }, []);

  // Keyboard support (Left = Pass, Right = Crush)
  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if (!currentProfile || exitDirection) return;
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        commitSwipe("pass");
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        commitSwipe("like");
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [currentProfile, exitDirection, commitSwipe]);

  function onPointerDown(e: React.PointerEvent<HTMLDivElement>) {
    if (exitDirection) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    pointerStart.current = { x: e.clientX, y: e.clientY };
    latestOffset.current = { x: 0, y: 0 };
    didDrag.current = false;
    setIsDragging(true);
  }

  function onPointerMove(e: React.PointerEvent<HTMLDivElement>) {
    if (!isDragging || !pointerStart.current) return;
    const dx = e.clientX - pointerStart.current.x;
    const dy = e.clientY - pointerStart.current.y;
    if (Math.abs(dx) > 6 || Math.abs(dy) > 6) {
      didDrag.current = true;
    }
    const next = { x: dx, y: dy * 0.35 };
    latestOffset.current = next;
    setDragOffset(next);
  }

  function onPointerUp(e: React.PointerEvent<HTMLDivElement>) {
    if (!isDragging) return;
    setIsDragging(false);
    pointerStart.current = null;

    const finalX = latestOffset.current.x;
    if (finalX > SWIPE_THRESHOLD) {
      commitSwipe("like");
      return;
    }
    if (finalX < -SWIPE_THRESHOLD) {
      commitSwipe("pass");
      return;
    }

    if (!didDrag.current && currentProfile) {
      const rect = e.currentTarget.getBoundingClientRect();
      const relX = e.clientX - rect.left;
      const total = currentProfile.photos.length;
      if (total > 1) {
        if (relX > rect.width / 2) {
          setPhotoIndex((i) => (i + 1) % total);
        } else {
          setPhotoIndex((i) => (i - 1 + total) % total);
        }
      }
    }

    latestOffset.current = { x: 0, y: 0 };
    setDragOffset({ x: 0, y: 0 });
  }

  const activePhoto = currentProfile?.photos[photoIndex] ?? currentProfile?.photos[0];
  const photoFailed = activePhoto ? failedPhotos[activePhoto] : true;

  const translateX =
    exitDirection === "like"
      ? 420
      : exitDirection === "pass"
        ? -420
        : dragOffset.x;
  const translateY = exitDirection ? 24 : dragOffset.y;
  const rotation =
    exitDirection === "like"
      ? 14
      : exitDirection === "pass"
        ? -14
        : dragOffset.x * 0.045;

  const showCrushStamp = exitDirection ? exitDirection === "like" : dragOffset.x > 30;
  const showPassStamp = exitDirection ? exitDirection === "pass" : dragOffset.x < -30;

  return (
    <div className="space-y-4">
      {/* Filter chips + status */}
      <div className="flex items-center justify-between gap-2">
        <div
          className="flex items-center gap-2 overflow-x-auto py-1"
          role="tablist"
          aria-label="Discovery filters"
        >
          <Chip
            label="All"
            selected={filter === "all"}
            onClick={() => {
              setFilter("all");
              setPhotoIndex(0);
            }}
          />
          <Chip
            label="Verified"
            selected={filter === "verified"}
            onClick={() => {
              setFilter("verified");
              setPhotoIndex(0);
            }}
          />
          <Chip
            label="Nearby"
            selected={filter === "nearby"}
            onClick={() => {
              setFilter("nearby");
              setPhotoIndex(0);
            }}
          />
        </div>

        <span
          className="inline-flex shrink-0 items-center gap-1.5 rounded-pill border-2 border-ink bg-blush px-3 py-1 text-ink shadow-[var(--shadow-small)]"
          style={{ font: "var(--text-small)" }}
        >
          Crushes: {likedCount}
        </span>
      </div>

      {!currentProfile ? (
        <div className="overflow-hidden rounded-card border-2 border-ink bg-paper shadow-[var(--shadow-card)]">
          <div className="bg-lavender px-6 py-5">
            <h2
              className="text-ink"
              style={{ font: "var(--text-h2)", letterSpacing: "var(--tracking-heading)" }}
            >
              You&apos;ve seen everyone
            </h2>
          </div>
          <div className="h-[2px] bg-ink" />
          <div className="space-y-4 px-6 py-6">
            <p className="text-slate" style={{ font: "var(--text-body)" }}>
              You added {likedCount} of {profiles.length} profiles. Want to go through the deck again?
            </p>
            <div className="flex flex-wrap gap-3">
              {swipes.length > 0 && (
                <Button variant="secondary" onClick={handleUndo}>
                  Undo last
                </Button>
              )}
              <Button variant="primary" onClick={handleReset}>
                Start over
              </Button>
            </div>
          </div>
        </div>
      ) : (
        <>
          {/* Card Stack */}
          <div className="relative pb-2">
            {/* Background peek card */}
            {nextProfile && (
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-2 bottom-0 top-3 rounded-card border-2 border-ink bg-lavender"
              />
            )}

            {/* Active swipeable card */}
            <div
              onPointerDown={onPointerDown}
              onPointerMove={onPointerMove}
              onPointerUp={onPointerUp}
              onPointerCancel={onPointerUp}
              style={{
                transform: `translate3d(${translateX}px, ${translateY}px, 0) rotate(${rotation}deg)`,
                transition: isDragging
                  ? "none"
                  : "transform 220ms cubic-bezier(0.22, 1, 0.36, 1)",
                touchAction: "pan-y",
              }}
              className="relative select-none overflow-hidden rounded-card border-2 border-ink bg-paper shadow-[var(--shadow-card)] cursor-grab active:cursor-grabbing"
            >
              {/* Photo area with overlaid name, verified check, location, and ↑ button */}
              <div className="relative aspect-[4/4.3] w-full bg-lavender">
                {activePhoto && !photoFailed ? (
                  <img
                    src={activePhoto}
                    alt={`${currentProfile.name}, ${currentProfile.age}`}
                    draggable={false}
                    onError={() =>
                      setFailedPhotos((prev) => ({ ...prev, [activePhoto]: true }))
                    }
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-lavender">
                    <span
                      className="flex h-20 w-20 items-center justify-center rounded-full border-2 border-ink bg-paper text-ink"
                      style={{ font: "var(--text-display)" }}
                    >
                      {currentProfile.name.charAt(0)}
                    </span>
                  </div>
                )}

                {/* Top photo story bars */}
                {currentProfile.photos.length > 1 && (
                  <div className="absolute inset-x-3 top-3 z-10 flex gap-1.5">
                    {currentProfile.photos.map((_, idx) => (
                      <button
                        key={idx}
                        type="button"
                        aria-label={`Photo ${idx + 1}`}
                        onPointerDown={(e) => e.stopPropagation()}
                        onClick={(e) => {
                          e.stopPropagation();
                          setPhotoIndex(idx);
                        }}
                        className={
                          "h-1.5 flex-1 cursor-pointer rounded-pill transition-colors " +
                          (idx === photoIndex
                            ? "border border-ink bg-paper"
                            : "bg-paper/50")
                        }
                      />
                    ))}
                  </div>
                )}

                {/* CRUSH / PASS Stamp Badges */}
                {showCrushStamp && (
                  <div
                    className="absolute left-4 top-8 z-20 -rotate-12 rounded-pill border-2 border-ink bg-pink px-4 py-1 text-ink shadow-[var(--shadow-small)]"
                    style={{ font: "var(--text-h3)", letterSpacing: "var(--tracking-caps)" }}
                  >
                    CRUSH
                  </div>
                )}
                {showPassStamp && (
                  <div
                    className="absolute right-4 top-8 z-20 rotate-12 rounded-pill border-2 border-ink bg-paper px-4 py-1 text-ink shadow-[var(--shadow-small)]"
                    style={{ font: "var(--text-h3)", letterSpacing: "var(--tracking-caps)" }}
                  >
                    PASS
                  </div>
                )}

                {/* Bottom photo overlay bar (solid translucent ink, no gradient) */}
                <div className="absolute inset-x-0 bottom-0 z-10 flex items-end justify-between gap-3 bg-ink/55 px-4 pb-3.5 pt-3">
                  <div className="min-w-0 flex-1 space-y-0.5">
                    <div className="flex items-center gap-2">
                      <h2
                        className="truncate text-paper"
                        style={{
                          font: "var(--text-h2)",
                          letterSpacing: "var(--tracking-heading)",
                        }}
                      >
                        {currentProfile.name}, {currentProfile.age}
                      </h2>

                      {currentProfile.verified !== false && (
                        <span
                          className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-ink bg-pink text-ink"
                          title="Verified"
                        >
                          <VerifiedIcon />
                        </span>
                      )}
                    </div>

                    {(currentProfile.place || currentProfile.source_context) && (
                      <p
                        className="flex items-center gap-1 truncate text-paper"
                        style={{ font: "var(--text-body)" }}
                      >
                        <PinIcon />
                        <span className="truncate">
                          {currentProfile.place ?? currentProfile.source_context}
                        </span>
                      </p>
                    )}
                  </div>

                  <button
                    type="button"
                    aria-label="Toggle profile details"
                    onPointerDown={(e) => e.stopPropagation()}
                    onClick={(e) => {
                      e.stopPropagation();
                      setExpanded((prev) => !prev);
                    }}
                    className="flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full border-2 border-ink bg-paper text-ink shadow-[var(--shadow-small)] transition-transform active:translate-y-[1px]"
                  >
                    <span className={expanded ? "rotate-180 transition-transform" : "transition-transform"}>
                      <ArrowUpIcon />
                    </span>
                  </button>
                </div>
              </div>

              {/* 2px ink divider */}
              <div className="h-[2px] bg-ink" />

              {/* White bottom panel: Bio + Hobby tags */}
              <div className="space-y-3 bg-paper px-4 py-4">
                {currentProfile.bio && (
                  <p className="text-ink" style={{ font: "var(--text-body)" }}>
                    {currentProfile.bio}
                  </p>
                )}

                {currentProfile.hobbies.length > 0 && (
                  <div className="flex flex-wrap gap-2">
                    {currentProfile.hobbies.map((hobby, i) => (
                      <span
                        key={hobby}
                        className={
                          "inline-flex items-center gap-1.5 rounded-pill px-3 py-1 text-ink " +
                          (i === 0 ? "border border-ink bg-lavender" : "bg-mist")
                        }
                        style={{ font: "var(--text-small)" }}
                      >
                        <HobbyIcon hobby={hobby} />
                        <span>{hobby}</span>
                      </span>
                    ))}
                  </div>
                )}

                {expanded && (
                  <p className="text-slate" style={{ font: "var(--text-small)" }}>
                    Photo {photoIndex + 1} of {currentProfile.photos.length} · Tap card edges to switch photos
                  </p>
                )}
              </div>
            </div>
          </div>

          {/* Action buttons (Pass / Undo / Crush) */}
          <div className="flex items-center justify-center gap-5 pt-1">
            <button
              type="button"
              aria-label="Pass"
              onClick={() => commitSwipe("pass")}
              className="flex h-14 w-14 cursor-pointer items-center justify-center rounded-full border-2 border-ink bg-paper text-ink shadow-[var(--shadow-button)] transition-transform active:translate-x-[1px] active:translate-y-[1px] active:shadow-none"
            >
              <CloseIcon />
            </button>

            <button
              type="button"
              aria-label="Undo last swipe"
              disabled={swipes.length === 0}
              onClick={handleUndo}
              className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border-2 border-ink bg-mist text-ink shadow-[var(--shadow-small)] transition-transform active:translate-x-[1px] active:translate-y-[1px] active:shadow-none disabled:pointer-events-none disabled:opacity-40"
            >
              <UndoIcon />
            </button>

            <button
              type="button"
              aria-label="Add crush"
              onClick={() => commitSwipe("like")}
              className="flex h-14 w-14 cursor-pointer items-center justify-center rounded-full border-2 border-ink bg-pink text-ink shadow-[var(--shadow-button)] transition-transform active:translate-x-[1px] active:translate-y-[1px] active:shadow-none"
            >
              <HeartIcon />
            </button>
          </div>

          {lastActionFeedback && (
            <p className="text-center text-slate" style={{ font: "var(--text-small)" }}>
              {lastActionFeedback}
            </p>
          )}
        </>
      )}

      {matchedProfile && (
        <MatchCelebration
          profile={matchedProfile}
          onClose={() => setMatchedProfile(null)}
          onSayHi={() => {
            setMatchedProfile(null);
            onOpenChats?.();
          }}
        />
      )}
    </div>
  );
}
