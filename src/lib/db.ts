import fs from "fs";
import path from "path";
import type { DB, DiscoverProfile, Item, SwipeDirection, SwipeRecord } from "./types";

const DB_PATH = path.join(process.cwd(), "data", "db.json");
const PROFILES_PATH = path.join(process.cwd(), "data", "coy_demo_profiles.json");

// ─── Read / Write Helpers ────────────────────────────────────

function readDB(): DB {
  const raw = fs.readFileSync(DB_PATH, "utf-8");
  return JSON.parse(raw) as DB;
}

function writeDB(data: DB): void {
  fs.writeFileSync(DB_PATH, JSON.stringify(data, null, 2), "utf-8");
}

// ─── Public API ──────────────────────────────────────────────

export function getUser() {
  return readDB().user;
}

export function getItems(): Item[] {
  return readDB().items;
}

export function getItemById(id: string): Item | undefined {
  return readDB().items.find((item) => item.id === id);
}

export function createItem(
  data: Pick<Item, "title" | "description">
): Item {
  const db = readDB();
  const now = new Date().toISOString();
  const newItem: Item = {
    id: `item_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`,
    title: data.title,
    description: data.description,
    status: "active",
    createdAt: now,
    updatedAt: now,
  };
  db.items.unshift(newItem);
  writeDB(db);
  return newItem;
}

export function updateItem(
  id: string,
  data: Partial<Pick<Item, "title" | "description" | "status">>
): Item | null {
  const db = readDB();
  const idx = db.items.findIndex((item) => item.id === id);
  if (idx === -1) return null;
  db.items[idx] = {
    ...db.items[idx],
    ...data,
    updatedAt: new Date().toISOString(),
  };
  writeDB(db);
  return db.items[idx];
}

export function deleteItem(id: string): boolean {
  const db = readDB();
  const before = db.items.length;
  db.items = db.items.filter((item) => item.id !== id);
  if (db.items.length === before) return false;
  writeDB(db);
  return true;
}

// ─── Discover Profiles & Swipes ──────────────────────────────

export function getDiscoverProfiles(): DiscoverProfile[] {
  const raw = fs.readFileSync(PROFILES_PATH, "utf-8");
  const parsed = JSON.parse(raw) as { profiles: DiscoverProfile[] };
  return parsed.profiles;
}

export function getSwipes(): SwipeRecord[] {
  return readDB().swipes ?? [];
}

export function recordSwipe(profileId: string, action: SwipeDirection): SwipeRecord {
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

export function undoLastSwipe(): SwipeRecord | null {
  const db = readDB();
  const swipes = db.swipes ?? [];
  if (swipes.length === 0) return null;
  const removed = swipes.pop() ?? null;
  db.swipes = swipes;
  writeDB(db);
  return removed;
}

export function resetSwipes(): void {
  const db = readDB();
  db.swipes = [];
  writeDB(db);
}

