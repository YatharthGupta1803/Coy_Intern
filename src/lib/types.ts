// ─── Core Types ──────────────────────────────────────────────

export interface User {
  id: string;
  name: string;
  email: string;
  avatar: string | null;
  createdAt: string;
}

export interface Item {
  id: string;
  title: string;
  description: string;
  status: "active" | "completed" | "archived";
  createdAt: string;
  updatedAt: string;
}

export interface DiscoverProfile {
  id: string;
  name: string;
  place: string | null;
  hobbies: string[];
  age: number;
  verified: boolean | null;
  likedYou?: boolean;
  photos: string[];
  bio?: string;
  source_context?: string;
  data_origin: string;
}

export type SwipeDirection = "like" | "pass";

export interface SwipeRecord {
  profileId: string;
  action: SwipeDirection;
  timestamp: string;
}

export interface DB {
  user: User;
  items: Item[];
  swipes?: SwipeRecord[];
}

// ─── API Response Types ──────────────────────────────────────

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
}
