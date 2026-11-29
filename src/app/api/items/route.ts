import { NextRequest, NextResponse } from "next/server";
import { getItems, createItem } from "@/lib/db";
import type { ApiResponse, Item } from "@/lib/types";

// GET /api/items — list all items
export async function GET() {
  try {
    const items = getItems();
    return NextResponse.json<ApiResponse<Item[]>>({
      success: true,
      data: items,
    });
  } catch (error) {
    return NextResponse.json<ApiResponse<never>>(
      { success: false, error: String(error) },
      { status: 500 }
    );
  }
}

// POST /api/items — create a new item
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { title, description } = body as {
      title?: string;
      description?: string;
    };

    if (!title || typeof title !== "string" || !title.trim()) {
      return NextResponse.json<ApiResponse<never>>(
        { success: false, error: "Title is required" },
        { status: 400 }
      );
    }

    const item = createItem({
      title: title.trim(),
      description: (description ?? "").trim(),
    });

    return NextResponse.json<ApiResponse<Item>>(
      { success: true, data: item },
      { status: 201 }
    );
  } catch (error) {
    return NextResponse.json<ApiResponse<never>>(
      { success: false, error: String(error) },
      { status: 500 }
    );
  }
}

