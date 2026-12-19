import { NextResponse } from "next/server";
import { isRequestAdmin } from "@/lib/admin-auth";
import {
  clearTraktTokens,
  getTraktAuthStatus,
  pollTraktDeviceFlow,
  startTraktDeviceFlow,
} from "@/lib/trakt-auth";

export const dynamic = "force-dynamic";

export async function GET() {
  const status = await getTraktAuthStatus();
  return NextResponse.json(
    { success: true, ...status },
    { headers: { "Cache-Control": "no-store" } }
  );
}

export async function POST(request: Request) {
  const authenticated = await isRequestAdmin();
  if (!authenticated) {
    return NextResponse.json(
      { success: false, error: "Unauthorized: admin session required" },
      { status: 401 }
    );
  }

  try {
    const body = await request.json();
    const action = body?.action;

    if (action === "start") {
      const device = await startTraktDeviceFlow();
      return NextResponse.json({ success: true, ...device });
    }

    if (action === "poll") {
      const deviceCode = typeof body?.device_code === "string" ? body.device_code.trim() : "";
      if (!deviceCode) {
        return NextResponse.json(
          { success: false, error: "device_code is required" },
          { status: 400 }
        );
      }
      const result = await pollTraktDeviceFlow(deviceCode);
      return NextResponse.json({ success: true, ...result });
    }

    return NextResponse.json(
      { success: false, error: "Invalid action. Use 'start' or 'poll'." },
      { status: 400 }
    );
  } catch (err) {
    const message = err instanceof Error ? err.message : "Trakt OAuth error";
    return NextResponse.json({ success: false, error: message }, { status: 500 });
  }
}

export async function DELETE() {
  const authenticated = await isRequestAdmin();
  if (!authenticated) {
    return NextResponse.json(
      { success: false, error: "Unauthorized: admin session required" },
      { status: 401 }
    );
  }

  try {
    await clearTraktTokens();
    return NextResponse.json({ success: true, connected: false });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Failed to clear Trakt tokens";
    return NextResponse.json({ success: false, error: message }, { status: 500 });
  }
}
