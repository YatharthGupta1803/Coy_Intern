import fs from "fs";
import path from "path";
import { NextRequest, NextResponse } from "next/server";

const PICTURES_DIR = path.join(process.cwd(), "data", "profile-pictures");

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ name: string }> }
) {
  const { name } = await params;

  // Prevent path traversal; only allow lowercase alphanumeric + underscore
  if (!/^[a-z0-9_]+$/.test(name)) {
    return NextResponse.json({ error: "Invalid profile name" }, { status: 400 });
  }

  const filePath = path.join(PICTURES_DIR, name, "screen.jpeg");
  if (!fs.existsSync(filePath)) {
    return NextResponse.json({ error: "Image not found" }, { status: 404 });
  }

  const buffer = fs.readFileSync(filePath);
  return new NextResponse(buffer, {
    status: 200,
    headers: {
      "Content-Type": "image/jpeg",
      "Cache-Control": "public, max-age=86400",
    },
  });
}

