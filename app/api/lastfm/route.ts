import { NextResponse } from "next/server";
import { fetchListenBrainzData } from "@/app/api/listenbrainz/route";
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

  const token =
    process.env.LISTENBRAINZ_TOKEN ||
    process.env.NEXT_PUBLIC_LISTENBRAINZ_TOKEN ||
    "97c7c0fd-4dca-4fab-9f37-117d642dc5ef";

  try {
    const music = await fetchListenBrainzData(username, token);
    return NextResponse.json({
      success: true,
      isLiveSynced: true,
      music,
    });
  } catch (error) {
    console.error("ListenBrainz Proxy Error in lastfm endpoint:", error);
    return NextResponse.json({
      success: true,
      isLiveSynced: false,
      music: PORTFOLIO_DATA.hobbies.music,
    });
  }
}
