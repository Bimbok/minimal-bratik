import { NextResponse } from "next/server";
import { fetchListenBrainzData } from "@/lib/listenbrainz";
import { PORTFOLIO_DATA } from "@/lib/portfolio-data";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const username =
    searchParams.get("username") ||
    process.env.LISTENBRAINZ_USERNAME ||
    process.env.NEXT_PUBLIC_LISTENBRAINZ_USERNAME ||
    PORTFOLIO_DATA.hobbies.music?.listenbrainzUsername ||
    "bimbok";

  const token = process.env.LISTENBRAINZ_TOKEN || "";

  try {
    const music = await fetchListenBrainzData(username, token);
    return NextResponse.json(
      {
        success: true,
        isLiveSynced: true,
        music,
      },
      {
        headers: {
          "Cache-Control": "public, s-maxage=30, stale-while-revalidate=60",
        },
      }
    );
  } catch (error) {
    console.error("ListenBrainz Proxy Error in lastfm endpoint:", error);
    return NextResponse.json({
      success: true,
      isLiveSynced: false,
      music: PORTFOLIO_DATA.hobbies.music,
    });
  }
}
