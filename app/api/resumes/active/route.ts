import { NextResponse } from "next/server";
import { isRequestAdmin } from "@/lib/admin-auth";
import { getActiveResumeState, setActiveResumeState } from "@/lib/resume-store";

export const dynamic = "force-dynamic";

export async function GET() {
  const { state, source } = await getActiveResumeState();
  return NextResponse.json(
    {
      success: true,
      activeResumeId: state.activeResumeId,
      activeResumeName: state.activeResumeName,
      activeResumeFileTitle: state.activeResumeFileTitle,
      updatedAt: state.updatedAt,
      source,
    },
    { headers: { "Cache-Control": "public, s-maxage=30, stale-while-revalidate=120" } }
  );
}

export async function PUT(request: Request) {
  const authenticated = await isRequestAdmin();
  if (!authenticated) {
    return NextResponse.json(
      { success: false, error: "Unauthorized: admin session required" },
      { status: 401 }
    );
  }

  try {
    const body = await request.json();
    const id = typeof body?.id === "string" ? body.id.trim() : "";

    if (!id || !/^[a-zA-Z0-9_-]{10,80}$/.test(id)) {
      return NextResponse.json(
        { success: false, error: "Invalid Google Drive resume ID" },
        { status: 400 }
      );
    }

    const name = typeof body?.name === "string" ? body.name : undefined;
    const fileTitle = typeof body?.fileTitle === "string" ? body.fileTitle : undefined;

    const saved = await setActiveResumeState({ id, name, fileTitle });

    return NextResponse.json({
      success: true,
      activeResumeId: saved.activeResumeId,
      activeResumeName: saved.activeResumeName,
      activeResumeFileTitle: saved.activeResumeFileTitle,
      updatedAt: saved.updatedAt,
    });
  } catch (err) {
    console.error("[api/resumes/active] Failed to persist active resume:", err);
    return NextResponse.json(
      { success: false, error: "Failed to save active resume to MongoDB" },
      { status: 500 }
    );
  }
}
