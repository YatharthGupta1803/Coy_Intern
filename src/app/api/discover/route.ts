import { NextRequest, NextResponse } from "next/server";
import {
  clearSwipes,
  loadDiscoverProfiles,
  loadSwipes,
  removeLastSwipe,
  saveSwipe,
} from "@/lib/discover";
import type { ApiResponse, DiscoverProfile, SwipeDirection, SwipeRecord } from "@/lib/types";

interface DiscoverPayload {
  profiles: DiscoverProfile[];
  swipes: SwipeRecord[];
}

// GET /api/discover — return demo profiles + recorded swipes
export async function GET() {
  try {
    const profiles = loadDiscoverProfiles();
    const swipes = loadSwipes();
    return NextResponse.json<ApiResponse<DiscoverPayload>>({
      success: true,
      data: { profiles, swipes },
    });
  } catch (error) {
    return NextResponse.json<ApiResponse<never>>(
      { success: false, error: String(error) },
      { status: 500 }
    );
  }
}

// POST /api/discover — record a swipe ("like" | "pass") or undo
export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as {
      profileId?: string;
      action?: SwipeDirection | "undo";
    };

    if (body.action === "undo") {
      const removed = removeLastSwipe();
      return NextResponse.json<ApiResponse<SwipeRecord | null>>({
        success: true,
        data: removed,
      });
    }

    if (!body.profileId || (body.action !== "like" && body.action !== "pass")) {
      return NextResponse.json<ApiResponse<never>>(
        { success: false, error: "Invalid profileId or action" },
        { status: 400 }
      );
    }

    const record = saveSwipe(body.profileId, body.action);
    return NextResponse.json<ApiResponse<SwipeRecord>>(
      { success: true, data: record },
      { status: 201 }
    );
  } catch (error) {
    return NextResponse.json<ApiResponse<never>>(
      { success: false, error: String(error) },
      { status: 500 }
    );
  }
}

// DELETE /api/discover — reset all swipes to replay the deck
export async function DELETE() {
  try {
    clearSwipes();
    return NextResponse.json<ApiResponse<null>>({
      success: true,
      data: null,
    });
  } catch (error) {
    return NextResponse.json<ApiResponse<never>>(
      { success: false, error: String(error) },
      { status: 500 }
    );
  }
}
