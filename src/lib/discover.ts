import fs from "fs";
import path from "path";
import type { DB, DiscoverProfile, SwipeDirection, SwipeRecord } from "./types";

const DB_PATH = path.join(process.cwd(), "data", "db.json");
const PROFILES_PATH = path.join(process.cwd(), "data", "coy_demo_profiles.json");

function readDB(): DB {
  const raw = fs.readFileSync(DB_PATH, "utf-8");
  return JSON.parse(raw) as DB;
}

function writeDB(data: DB): void {
  fs.writeFileSync(DB_PATH, JSON.stringify(data, null, 2), "utf-8");
}

export function loadDiscoverProfiles(): DiscoverProfile[] {
  const raw = fs.readFileSync(PROFILES_PATH, "utf-8");
  const parsed = JSON.parse(raw) as { profiles: DiscoverProfile[] };
  return parsed.profiles;
}

export function loadSwipes(): SwipeRecord[] {
  return readDB().swipes ?? [];
}

export function saveSwipe(profileId: string, action: SwipeDirection): SwipeRecord {
  const db = readDB();
  const swipes = (db.swipes ?? []).filter((s) => s.profileId !== profileId);
  const record: SwipeRecord = {
    profileId,
    action,
    timestamp: new Date().toISOString(),
  };
  swipes.push(record);
  db.swipes = swipes;
  writeDB(db);
  return record;
}

export function removeLastSwipe(): SwipeRecord | null {
  const db = readDB();
  const swipes = db.swipes ?? [];
  if (swipes.length === 0) return null;
  const removed = swipes.pop() ?? null;
  db.swipes = swipes;
  writeDB(db);
  return removed;
}

export function clearSwipes(): void {
  const db = readDB();
  db.swipes = [];
  writeDB(db);
}

