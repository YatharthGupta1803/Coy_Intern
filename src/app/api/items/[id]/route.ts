import { NextRequest, NextResponse } from "next/server";
import { getItemById, updateItem, deleteItem } from "@/lib/db";
import type { ApiResponse, Item } from "@/lib/types";

type Params = { id: string };

// GET /api/items/:id
export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<Params> }
) {
  const { id } = await params;
  const item = getItemById(id);
  if (!item) {
    return NextResponse.json<ApiResponse<never>>(
      { success: false, error: "Item not found" },
      { status: 404 }
    );
  }
  return NextResponse.json<ApiResponse<Item>>({ success: true, data: item });
}

// PATCH /api/items/:id
export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<Params> }
) {
  try {
    const { id } = await params;
    const body = await request.json();
    const updated = updateItem(id, body);
    if (!updated) {
      return NextResponse.json<ApiResponse<never>>(
        { success: false, error: "Item not found" },
        { status: 404 }
      );
    }
    return NextResponse.json<ApiResponse<Item>>({
      success: true,
      data: updated,
    });
  } catch (error) {
    return NextResponse.json<ApiResponse<never>>(
      { success: false, error: String(error) },
      { status: 500 }
    );
  }
}

// DELETE /api/items/:id
export async function DELETE(
  _request: NextRequest,
  { params }: { params: Promise<Params> }
) {
  const { id } = await params;
  const deleted = deleteItem(id);
  if (!deleted) {
    return NextResponse.json<ApiResponse<never>>(
      { success: false, error: "Item not found" },
      { status: 404 }
    );
  }
  return NextResponse.json<ApiResponse<null>>({
    success: true,
    data: null,
  });
}

