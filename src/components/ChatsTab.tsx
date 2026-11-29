"use client";

import { useEffect, useState } from "react";
import demoProfilesJson from "../../data/coy_demo_profiles.json";
import type { DiscoverProfile, SwipeRecord } from "@/lib/types";
import Button from "./Button";
import ListRow from "./ListRow";
import SettingsCard from "./SettingsCard";

const FALLBACK_PROFILES = demoProfilesJson.profiles as DiscoverProfile[];

interface ChatsTabProps {
  onGoToDiscover?: () => void;
}

export default function ChatsTab({ onGoToDiscover }: ChatsTabProps) {
  const [profiles, setProfiles] = useState<DiscoverProfile[]>(FALLBACK_PROFILES);
  const [swipes, setSwipes] = useState<SwipeRecord[]>([]);
  const [greetedIds, setGreetedIds] = useState<Record<string, boolean>>({});
  const [loading, setLoading] = useState(true);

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
      } finally {
        if (active) setLoading(false);
      }
    }
    load();
    return () => {
      active = false;
    };
  }, []);

  const likedIds = new Set(
    swipes.filter((s) => s.action === "like").map((s) => s.profileId)
  );
  const likedProfiles = profiles.filter((p) => likedIds.has(p.id));

  // Only profiles who also liked the user back become Mutual Matches
  const mutualMatches = likedProfiles.filter((p) => p.likedYou === true);

  return (
    <div className="space-y-6">
      {loading ? (
        <SettingsCard label="Loading chats…" description="Checking your mutual matches." />
      ) : (
        <section className="space-y-2">
          <div className="flex items-center justify-between">
            <h2
              className="text-slate"
              style={{
                font: "var(--text-small)",
                textTransform: "uppercase",
                letterSpacing: "var(--tracking-caps)",
              }}
            >
              Mutual Matches
            </h2>
            {mutualMatches.length > 0 && (
              <span
                className="rounded-pill border border-ink bg-blush px-2.5 py-0.5 text-ink"
                style={{ font: "var(--text-small)" }}
              >
                {mutualMatches.length}
              </span>
            )}
          </div>

          {mutualMatches.length === 0 ? (
            <SettingsCard
              label="No mutual matches yet"
              description="Swipe right in Discover. When someone you crush on likes you back, they will appear here."
              action={
                onGoToDiscover && (
                  <Button variant="primary" onClick={onGoToDiscover}>
                    Discover
                  </Button>
                )
              }
            />
          ) : (
            <div>
              {mutualMatches.map((profile, idx) => {
                const greeted = Boolean(greetedIds[profile.id]);
                return (
                  <ListRow
                    key={profile.id}
                    avatarSrc={profile.photos[0]}
                    avatarTag="match♥"
                    title={`${profile.name}, ${profile.age}`}
                    subtitle={profile.place ?? undefined}
                    meta={
                      greeted
                        ? "You waved! Waiting for a reply · 7 days left"
                        : "Mutual match · 7 days left"
                    }
                    divider={idx < mutualMatches.length - 1}
                    actions={
                      <Button
                        variant={greeted ? "secondary" : "primary"}
                        onClick={() =>
                          setGreetedIds((prev) => ({
                            ...prev,
                            [profile.id]: true,
                          }))
                        }
                        disabled={greeted}
                      >
                        {greeted ? "Sent" : "Say hi"}
                      </Button>
                    }
                  />
                );
              })}
            </div>
          )}
        </section>
      )}
    </div>
  );
}
