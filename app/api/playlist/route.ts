import { PlanType } from "@prisma/client";
import { NextResponse } from "next/server";
import { getAuthSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { applyRateLimit } from "@/lib/rate-limit";
import { isNoAiMode, isNoDbMode } from "@/lib/runtime-mode";
import { playlistRequestSchema } from "@/lib/validation";
import { injectSponsoredTrack } from "@/services/ad-injection-service";
import { generateFallbackPlaylist } from "@/services/fallback-playlist-service";
import { generatePlaylistFromAi } from "@/services/playlist-service";
import { incrementUsageMetric } from "@/services/usage-metrics-service";

export const runtime = "nodejs";

export async function POST(req: Request) {
  try {
    const payload = await req.json();
    const parsed = playlistRequestSchema.safeParse(payload);
    if (!parsed.success) {
      return NextResponse.json({ error: "Invalid payload" }, { status: 400 });
    }

    const session = isNoDbMode ? null : await getAuthSession();
    if (!isNoDbMode && !session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const rateKey = `playlist:${session?.user?.id ?? "guest"}`;
    if (!applyRateLimit(rateKey, 20, 60_000)) {
      return NextResponse.json({ error: "Rate limit exceeded" }, { status: 429 });
    }

    const generated = isNoAiMode
      ? generateFallbackPlaylist(parsed.data)
      : await generatePlaylistFromAi(parsed.data);

    if (isNoDbMode) {
      const withAds = injectSponsoredTrack(generated.tracks);
      return NextResponse.json({
        playlist: {
          id: `guest-${Date.now()}`,
          title: generated.title,
          mood: generated.mood,
          bpmRange: generated.bpmRange,
          tracks: withAds.map((track, index) => ({
            id: `guest-track-${index + 1}`,
            title: track.title,
            artist: track.artist,
            bpm: track.bpm,
            energy: track.energy,
            sortOrder: index,
            isSponsored: index === Math.floor(withAds.length / 2)
          }))
        },
        adsEnabled: true,
        mode: "guest"
      });
    }

    const user = await prisma.user.findUnique({
      where: { id: session!.user.id },
      include: { subscription: true }
    });

    if (!user) {
      return NextResponse.json({ error: "User not found" }, { status: 404 });
    }

    const originalTrackKeys = new Set(generated.tracks.map((t) => `${t.title}:${t.artist}:${t.bpm}`));
    const withAds =
      (user.subscription?.plan ?? PlanType.FREE) === PlanType.FREE
        ? injectSponsoredTrack(generated.tracks)
        : generated.tracks;

    const playlist = await prisma.playlist.create({
      data: {
        userId: user.id,
        title: generated.title,
        mood: generated.mood,
        prompt: parsed.data.prompt,
        source: "openai",
        bpmRange: generated.bpmRange,
        tracks: {
          create: withAds.map((track, index) => ({
            title: track.title,
            artist: track.artist,
            bpm: track.bpm,
            energy: track.energy,
            sortOrder: index,
            isSponsored: !originalTrackKeys.has(`${track.title}:${track.artist}:${track.bpm}`)
          }))
        }
      },
      include: { tracks: { orderBy: { sortOrder: "asc" } } }
    });

    await incrementUsageMetric(user.id, "playlistRequests");

    return NextResponse.json({
      playlist,
      adsEnabled: (user.subscription?.plan ?? PlanType.FREE) === PlanType.FREE
    });
  } catch {
    return NextResponse.json({ error: "Failed to generate playlist" }, { status: 500 });
  }
}
