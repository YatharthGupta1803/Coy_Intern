"use client";

import { useState } from "react";
import Button from "@/components/Button";
import Chip from "@/components/Chip";
import Toggle from "@/components/Toggle";
import HeroCard from "@/components/HeroCard";
import ListRow from "@/components/ListRow";
import SettingsCard from "@/components/SettingsCard";
import BottomNav, { type Tab } from "@/components/BottomNav";

/* ── Inline SVG icons for the demo ────────────────────────── */
const HomeIcon = () => (
  <svg width="24" height="24" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 12l8.954-8.955a1.126 1.126 0 011.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25" />
  </svg>
);

const DiscoverIcon = () => (
  <svg width="24" height="24" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9 9 0 100-18 9 9 0 000 18z" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M15.364 8.636l-2.121 4.95-4.95 2.121 2.121-4.95 4.95-2.121z" />
  </svg>
);

const ChatIcon = () => (
  <svg width="24" height="24" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M8.625 12a.375.375 0 11-.75 0 .375.375 0 01.75 0zm4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zM2.25 12.76c0 1.6 1.123 2.994 2.707 3.227 1.087.16 2.185.283 3.293.369V21l4.076-4.076a1.526 1.526 0 011.037-.443 48.282 48.282 0 005.68-.494c1.584-.233 2.707-1.626 2.707-3.228V6.741c0-1.602-1.123-2.995-2.707-3.228A48.394 48.394 0 0012 3c-2.392 0-4.744.175-7.043.513C3.373 3.746 2.25 5.14 2.25 6.741v6.018z" />
  </svg>
);

const ProfileIcon = () => (
  <svg width="24" height="24" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
  </svg>
);

const ChevronIcon = () => (
  <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
  </svg>
);

/* ── Styleguide section wrapper ───────────────────────────── */
function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="space-y-4">
      <h2
        className="text-ink"
        style={{ font: "var(--text-h2)", letterSpacing: "var(--tracking-heading)" }}
      >
        {title}
      </h2>
      {children}
    </section>
  );
}

/* ── The page ─────────────────────────────────────────────── */
export default function StyleguidePage() {
  const [activeChip, setActiveChip] = useState("all");
  const [toggleA, setToggleA] = useState(true);
  const [toggleB, setToggleB] = useState(false);
  const [activeTab, setActiveTab] = useState("home");

  const navTabs: Tab[] = [
    { id: "home", label: "Home", icon: <HomeIcon /> },
    { id: "discover", label: "Discover", icon: <DiscoverIcon /> },
    { id: "chats", label: "Chats", icon: <ChatIcon /> },
    { id: "profile", label: "Profile", icon: <ProfileIcon /> },
  ];

  return (
    <div className="mx-auto w-full max-w-[var(--column)] px-4 pb-32 pt-8">
      <h1
        className="mb-8 text-ink"
        style={{ font: "var(--text-display)", letterSpacing: "var(--tracking-heading)" }}
      >
        Styleguide
      </h1>

      <div className="space-y-12">
        {/* ── Colour tokens ───────────────────────────────── */}
        <Section title="Colour tokens">
          <div className="flex flex-wrap gap-3">
            {[
              ["pink", "var(--pink)"],
              ["pink-deep", "var(--pink-deep)"],
              ["ink", "var(--ink)"],
              ["paper", "var(--paper)"],
              ["slate", "var(--slate)"],
              ["dash", "var(--dash)"],
              ["line", "var(--line)"],
              ["mist", "var(--mist)"],
              ["lavender", "var(--lavender)"],
              ["peach", "var(--peach)"],
              ["blush", "var(--blush)"],
              ["sky", "var(--sky)"],
            ].map(([name, value]) => (
              <div key={name} className="flex flex-col items-center gap-1">
                <div
                  className="h-12 w-12 rounded-panel border-2 border-line"
                  style={{ background: value }}
                />
                <span style={{ font: "var(--text-small)" }} className="text-slate">
                  {name}
                </span>
              </div>
            ))}
          </div>
        </Section>

        {/* ── Typography ──────────────────────────────────── */}
        <Section title="Typography">
          <div className="space-y-3">
            <p style={{ font: "var(--text-display)", letterSpacing: "var(--tracking-heading)" }}>
              Display — 40/44 · 800
            </p>
            <p style={{ font: "var(--text-h1)", letterSpacing: "var(--tracking-heading)" }}>
              Heading 1 — 32/36 · 800
            </p>
            <p style={{ font: "var(--text-h2)", letterSpacing: "var(--tracking-heading)" }}>
              Heading 2 — 24/26 · 800
            </p>
            <p style={{ font: "var(--text-h3)", letterSpacing: "var(--tracking-h3)" }}>
              Heading 3 — 19/24 · 800
            </p>
            <p style={{ font: "var(--text-title)" }}>Title — 16/22 · 700</p>
            <p style={{ font: "var(--text-strong)" }}>Strong — 15/20 · 600</p>
            <p style={{ font: "var(--text-body)" }}>Body — 14/20 · 500</p>
            <p style={{ font: "var(--text-button)" }}>Button — 14/20 · 700</p>
            <p style={{ font: "var(--text-small)" }}>Small — 12/16 · 700</p>
            <p
              style={{
                font: "var(--text-small)",
                textTransform: "uppercase",
                letterSpacing: "var(--tracking-caps)",
              }}
              className="text-slate"
            >
              Overline — small, uppercase, tracking-caps
            </p>
          </div>
        </Section>

        {/* ── Button ──────────────────────────────────────── */}
        <Section title="Button">
          <div className="flex flex-wrap items-center gap-4">
            <Button variant="primary">Add crushes</Button>
            <Button variant="secondary">Add</Button>
            <Button variant="primary" disabled>
              Disabled
            </Button>
            <Button variant="secondary" disabled>
              Disabled
            </Button>
          </div>
        </Section>

        {/* ── Chip ────────────────────────────────────────── */}
        <Section title="Chip">
          <div className="flex flex-wrap gap-3">
            {["all", "matches", "admirers", "crushes"].map((id) => (
              <Chip
                key={id}
                label={id.charAt(0).toUpperCase() + id.slice(1)}
                selected={activeChip === id}
                onClick={() => setActiveChip(id)}
              />
            ))}
          </div>
        </Section>

        {/* ── Toggle ──────────────────────────────────────── */}
        <Section title="Toggle">
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-3">
              <Toggle on={toggleA} onToggle={setToggleA} />
              <span style={{ font: "var(--text-body)" }} className="text-slate">
                On
              </span>
            </div>
            <div className="flex items-center gap-3">
              <Toggle on={toggleB} onToggle={setToggleB} />
              <span style={{ font: "var(--text-body)" }} className="text-slate">
                Off
              </span>
            </div>
          </div>
        </Section>

        {/* ── HeroCard ────────────────────────────────────── */}
        <Section title="HeroCard">
          <HeroCard
            title="Find out if your crush likes you back 👀"
            steps={["Add them", "We notify them anonymously", "They add you → Match"]}
            ctaLabel="Add crushes"
            onCtaClick={() => alert("CTA clicked")}
          />
        </Section>

        {/* ── ListRow ─────────────────────────────────────── */}
        <Section title="ListRow">
          <div>
            <ListRow
              avatarLetter="R"
              avatarTag="crush♥"
              avatarBg="var(--lavender)"
              title="Riya from Third floor"
              subtitle="+91 96507 87618"
              meta="No note yet"
              actions={
                <div className="flex gap-2">
                  <button className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-ink">
                    <span className="text-ink" style={{ fontSize: 16 }}>@</span>
                  </button>
                  <button className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-ink">
                    <span className="text-ink" style={{ fontSize: 16 }}>✉</span>
                  </button>
                </div>
              }
            />
            <ListRow
              avatarLetter="+"
              avatarBg="var(--pink)"
              title="Add a crush"
              subtitle="By phone number or email"
            />
            <ListRow
              avatarLetter="+"
              avatarBg="transparent"
              title="Free slot"
              divider={false}
            />
          </div>
        </Section>

        {/* ── SettingsCard ─────────────────────────────────── */}
        <Section title="SettingsCard">
          <div className="space-y-[10px]">
            <SettingsCard
              label="First name"
              description="Yatharth"
              action={
                <button
                  className="text-ink underline"
                  style={{ font: "var(--text-button)" }}
                >
                  Change
                </button>
              }
            />
            <SettingsCard label="Your number" description="+91 88516 01185" />
            <SettingsCard
              label="Email"
              description="Add it so people who only have your email can find you."
              action={<Button variant="secondary">Add</Button>}
            />
            <SettingsCard
              label="Alerts"
              description="When someone new adds you, it's a match, or someone writes to you."
              action={<Toggle on={toggleA} onToggle={setToggleA} />}
            />
            <SettingsCard
              label="Invite link"
              description="https://app.getcoy.com/i/hgefv4a"
              action={
                <button
                  className="text-ink underline"
                  style={{ font: "var(--text-button)" }}
                >
                  Copy
                </button>
              }
            />
            <SettingsCard
              label="Blocked"
              description="Nobody"
              action={
                <span className="text-ink">
                  <ChevronIcon />
                </span>
              }
            />
          </div>
        </Section>

        {/* ── BottomNav ────────────────────────────────────── */}
        <Section title="BottomNav">
          <p style={{ font: "var(--text-body)" }} className="text-slate">
            The bottom navigation is fixed to the viewport bottom. Try clicking the
            tabs ↓
          </p>
        </Section>
      </div>

      {/* Fixed bottom nav (always visible) */}
      <BottomNav tabs={navTabs} activeTab={activeTab} onTabChange={setActiveTab} />
    </div>
  );
}

