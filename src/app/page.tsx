"use client";

import { useState } from "react";
import HeroCard from "@/components/HeroCard";
import SettingsCard from "@/components/SettingsCard";
import BottomNav, { type Tab } from "@/components/BottomNav";
import DiscoverSwipeDeck from "@/components/DiscoverSwipeDeck";
import ChatsTab from "@/components/ChatsTab";

const HomeIcon = () => (
  <svg width="24" height="24" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M2.25 12l8.954-8.955a1.126 1.126 0 011.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25"
    />
  </svg>
);

const DiscoverIcon = () => (
  <svg width="24" height="24" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M12 21a9 9 0 100-18 9 9 0 000 18z"
    />
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M15.364 8.636l-2.121 4.95-4.95 2.121 2.121-4.95 4.95-2.121z"
    />
  </svg>
);

const ChatIcon = () => (
  <svg width="24" height="24" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M8.625 12a.375.375 0 11-.75 0 .375.375 0 01.75 0zm4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zM2.25 12.76c0 1.6 1.123 2.994 2.707 3.227 1.087.16 2.185.283 3.293.369V21l4.076-4.076a1.526 1.526 0 011.037-.443 48.282 48.282 0 005.68-.494c1.584-.233 2.707-1.626 2.707-3.228V6.741c0-1.602-1.123-2.995-2.707-3.228A48.394 48.394 0 0012 3c-2.392 0-4.744.175-7.043.513C3.373 3.746 2.25 5.14 2.25 6.741v6.018z"
    />
  </svg>
);

const ProfileIcon = () => (
  <svg width="24" height="24" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z"
    />
  </svg>
);

const problems = [
  {
    title: "1. The SMS can easily be overlooked",
    description:
      "A text saying someone likes you may be ignored or mistaken for spam. If the recipient doesn't trust it, they may never open Coy.",
  },
  {
    title: "2. Pranks can cause emotional harm",
    description:
      "Someone from my college or workplace who dislikes me could add me as a crush. Knowing a lot about me, they could build an emotional connection while staying anonymous, then ghost me and leave me hurt.",
  },
  {
    title: "3. Unwanted people can repeatedly reach me",
    description:
      "If my number is leaked, strangers could add me. A toxic ex could also keep adding me and sending notes.",
  },
];

const features = [
  {
    title: "Feature 1: Trusted Invites and Recipient Controls",
    addresses: "Addresses problems 1 and 3",
    points: [
      "Keep the first SMS neutral, point it to Coy's official website, and offer WhatsApp updates after the person opts in.",
      "Let people choose who can add them, such as anyone or only verified members of their college or workplace.",
      "Limit how many crushes a person can add, and how many new invites and notes someone can receive each month.",
      "Allow people to block a sender without learning their identity, or opt out of Coy entirely.",
    ],
    why: "People need to trust the invitation before they respond, and they need control over who can reach them.",
  },
  {
    title: "Feature 2: Time-Limited Crushes",
    addresses: "Addresses problem 2, and limits how long unwanted contact in problem 3 can last",
    points: [
      "Anonymous conversations last 7 days, with one 7-day extension if both agree.",
      "Before time runs out, the sender can choose to reveal their identity and confess, or let the crush expire.",
      "If there's no match or voluntary reveal, the chat closes without revealing anyone, and the sender can't add that person again.",
    ],
    why: "It stops one anonymous conversation from running for months, which limits the emotional investment a prankster can build. It can't prevent pranks entirely",
  },
];

export default function Home() {
  const [activeTab, setActiveTab] = useState("home");

  const navTabs: Tab[] = [
    { id: "home", label: "Home", icon: <HomeIcon /> },
    { id: "discover", label: "Discover", icon: <DiscoverIcon /> },
    { id: "chats", label: "Chats", icon: <ChatIcon /> },
    { id: "profile", label: "Profile", icon: <ProfileIcon /> },
  ];

  return (
    <div className="mx-auto w-full max-w-[var(--column)] px-4 pb-32 pt-6">
      {/* Brand header */}
      <header className="mb-6">
        <span
          className="text-ink"
          style={{ font: "var(--text-h1)", letterSpacing: "var(--tracking-heading)" }}
        >
          coy<span className="text-pink">.</span>
        </span>
      </header>

      <main className="space-y-8">
        {activeTab === "discover" ? (
          <section className="space-y-4">
            <h1
              className="text-ink"
              style={{ font: "var(--text-h2)", letterSpacing: "var(--tracking-heading)" }}
            >
              Discover
            </h1>
            <DiscoverSwipeDeck onOpenChats={() => setActiveTab("chats")} />
          </section>
        ) : activeTab === "chats" ? (
          <section className="space-y-4">
            <h1
              className="text-ink"
              style={{ font: "var(--text-h1)", letterSpacing: "var(--tracking-heading)" }}
            >
              Chats
            </h1>
            <ChatsTab onGoToDiscover={() => setActiveTab("discover")} />
          </section>
        ) : (
          <>
            {/* Problems I Identified */}
            <section className="space-y-4">
              <h1
                className="text-ink"
                style={{ font: "var(--text-h2)", letterSpacing: "var(--tracking-heading)" }}
              >
                Problems I Identified
              </h1>

              <div className="space-y-[10px]">
                {problems.map((problem) => (
                  <SettingsCard
                    key={problem.title}
                    label={problem.title}
                    description={problem.description}
                  />
                ))}
              </div>
            </section>

            {/* Suggested Core Features */}
            <section className="space-y-6">
              <h2
                className="text-ink"
                style={{ font: "var(--text-h2)", letterSpacing: "var(--tracking-heading)" }}
              >
                Suggested Core Features
              </h2>

              <div className="space-y-6">
                {features.map((feature) => (
                  <HeroCard key={feature.title} title={feature.title}>
                    <div className="space-y-4">
                      <p
                        className="text-slate"
                        style={{
                          font: "var(--text-small)",
                          textTransform: "uppercase",
                          letterSpacing: "var(--tracking-caps)",
                        }}
                      >
                        {feature.addresses}
                      </p>

                      <ol className="space-y-3">
                        {feature.points.map((point, index) => (
                          <li key={index} className="flex items-start gap-3">
                            <span
                              className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-pink text-ink"
                              style={{ font: "var(--text-small)" }}
                            >
                              {index + 1}
                            </span>
                            <span className="text-ink" style={{ font: "var(--text-body)" }}>
                              {point}
                            </span>
                          </li>
                        ))}
                      </ol>

                      <div className="rounded-panel bg-mist px-4 py-3">
                        <span className="text-ink" style={{ font: "var(--text-strong)" }}>
                          Why it&apos;s required:{" "}
                        </span>
                        <span className="text-slate" style={{ font: "var(--text-body)" }}>
                          {feature.why}
                        </span>
                      </div>
                    </div>
                  </HeroCard>
                ))}
              </div>
            </section>
          </>
        )}
      </main>

      <BottomNav tabs={navTabs} activeTab={activeTab} onTabChange={setActiveTab} />
    </div>
  );
}
