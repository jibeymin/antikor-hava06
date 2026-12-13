import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({
    ok: true,
    service: "antikor-hava",
    timestamp: new Date().toISOString(),
  });
}
