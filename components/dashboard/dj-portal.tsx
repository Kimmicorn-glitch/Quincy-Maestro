"use client";

import { useState } from "react";
import type { PlanType, Playlist, Track } from "@prisma/client";
import { MoodSelector } from "@/components/dashboard/mood-selector";
import { ListenDeck } from "@/components/dashboard/listen-deck";
import { PlaylistView } from "@/components/dashboard/playlist-view";
import { VoiceAssistant } from "@/components/dashboard/voice-assistant";
import { Button } from "@/components/ui/button";

type PlaylistWithTracks = Playlist & { tracks: Track[] };

export function DjPortal({ plan }: { plan: PlanType }) {
  const [mood, setMood] = useState("Lounge");
  const [tempo, setTempo] = useState<"slow" | "mid" | "upbeat">("mid");
  const [prompt, setPrompt] = useState("");
  const [trackCount, setTrackCount] = useState(12);
  const [playlist, setPlaylist] = useState<PlaylistWithTracks | null>(null);
  const [adsEnabled, setAdsEnabled] = useState(plan === "FREE");
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState("");

  async function generatePlaylist() {
    setLoading(true);
    setStatus("Generating playlist...");

    const res = await fetch("/api/playlist", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ mood, prompt, tempo, trackCount })
    });

    const data = (await res.json()) as {
      playlist?: PlaylistWithTracks;
      adsEnabled?: boolean;
      error?: string;
    };

    if (!res.ok || !data.playlist) {
      setStatus(data.error ?? "Unable to generate playlist");
      setLoading(false);
      return;
    }

    setPlaylist(data.playlist);
    setAdsEnabled(Boolean(data.adsEnabled));
    setStatus("Playlist generated.");
    setLoading(false);
  }

  async function manageSubscription() {
    const res = await fetch("/api/stripe/manage-subscription", { method: "POST" });
    const data = (await res.json()) as { url?: string };
    if (data.url) window.location.href = data.url;
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
      <div className="glass rounded-2xl p-6">
        <div className="mb-6 flex items-center justify-between">
          <h2 className="font-display text-3xl">DJ Portal</h2>
          <span className="rounded-full border border-gold/40 bg-gold/20 px-3 py-1 text-xs text-gold">{plan}</span>
        </div>

        <MoodSelector value={mood} onChange={setMood} />

        <div className="mt-5">
          <label className="mb-2 block text-sm text-platinum/70">Tempo</label>
          <select
            value={tempo}
            onChange={(e) => setTempo(e.target.value as "slow" | "mid" | "upbeat")}
            className="field text-sm"
          >
            <option value="slow">Slow</option>
            <option value="mid">Mid</option>
            <option value="upbeat">Upbeat</option>
          </select>
        </div>

        <div className="mt-5">
          <label className="mb-2 block text-sm text-platinum/70">Set Prompt</label>
          <textarea
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="Describe crowd mood, venue type, time of set, and transition intent."
            className="field h-28 text-sm"
          />
        </div>

        <div className="mt-5">
          <label className="mb-2 block text-sm text-platinum/70">Track Count</label>
          <input
            type="number"
            min={5}
            max={30}
            value={trackCount}
            onChange={(e) => setTrackCount(Number(e.target.value))}
            className="field text-sm"
          />
        </div>

        <div className="mt-6 flex flex-wrap gap-3">
          <Button onClick={generatePlaylist} disabled={loading || !prompt.trim()}>
            {loading ? "Generating..." : "Generate Playlist"}
          </Button>
          <Button variant="ghost" onClick={manageSubscription}>
            Manage Subscription
          </Button>
        </div>

        <p className="mt-4 text-sm text-platinum/65">{status}</p>
      </div>

      <div className="space-y-6">
        <ListenDeck tracks={playlist?.tracks ?? []} />
        <VoiceAssistant />
        <PlaylistView playlist={playlist} adsEnabled={adsEnabled} />
      </div>
    </div>
  );
}
