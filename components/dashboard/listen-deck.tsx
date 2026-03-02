"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import type { Track } from "@prisma/client";
import { Button } from "@/components/ui/button";

type Props = {
  tracks: Track[];
};

type QueueTrack = {
  id: string;
  label: string;
  sourceUrl: string;
};

const demoAudioSources = [
  "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
  "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
  "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3"
];

const stationPresets = [
  { label: "Frost Lounge", url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3" },
  { label: "Gold Drive", url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3" },
  { label: "Afterhours", url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-6.mp3" }
];

export function ListenDeck({ tracks }: Props) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [sourceUrl, setSourceUrl] = useState(stationPresets[0].url);
  const [customUrl, setCustomUrl] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [autoplayNext, setAutoplayNext] = useState(true);
  const [volume, setVolume] = useState(0.8);

  const queue = useMemo<QueueTrack[]>(() => {
    if (tracks.length === 0) {
      return stationPresets.map((preset, idx) => ({
        id: preset.label,
        label: preset.label,
        sourceUrl: demoAudioSources[idx % demoAudioSources.length]
      }));
    }

    return tracks.map((track, idx) => ({
      id: track.id,
      label: `${track.title} - ${track.artist}`,
      sourceUrl: demoAudioSources[idx % demoAudioSources.length]
    }));
  }, [tracks]);

  useEffect(() => {
    if (queue[activeIndex]) {
      setSourceUrl(queue[activeIndex].sourceUrl);
    }
  }, [activeIndex, queue]);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume;
    }
  }, [volume]);

  function playCurrent() {
    if (!audioRef.current) return;
    audioRef.current
      .play()
      .then(() => setIsPlaying(true))
      .catch(() => setIsPlaying(false));
  }

  function pauseCurrent() {
    audioRef.current?.pause();
    setIsPlaying(false);
  }

  function nextTrack() {
    setActiveIndex((prev) => (prev + 1) % queue.length);
  }

  function prevTrack() {
    setActiveIndex((prev) => (prev - 1 + queue.length) % queue.length);
  }

  function setCustomStream() {
    if (!customUrl.trim()) return;
    setSourceUrl(customUrl.trim());
    setIsPlaying(false);
  }

  return (
    <section className="glass rounded-2xl p-5">
      <div className="mb-4 flex items-center justify-between">
        <h3 className="font-display text-2xl">Listen Deck</h3>
        <span className="rounded-full border border-gold/40 bg-gold/20 px-3 py-1 text-xs text-gold">Live Monitor</span>
      </div>

      <audio
        ref={audioRef}
        controls
        className="w-full"
        src={sourceUrl}
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        onEnded={() => {
          setIsPlaying(false);
          if (autoplayNext) {
            nextTrack();
          }
        }}
      />

      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        <Button onClick={prevTrack} variant="ghost">
          Previous
        </Button>
        <Button onClick={nextTrack} variant="ghost">
          Next
        </Button>
        <Button onClick={playCurrent}>
          {isPlaying ? "Playing" : "Play"}
        </Button>
        <Button onClick={pauseCurrent} variant="ghost">
          Pause
        </Button>
      </div>

      <div className="mt-4 rounded-xl border border-platinum/20 bg-black/30 p-3">
        <label className="mb-2 block text-xs uppercase tracking-[0.2em] text-platinum/60">Stream URL</label>
        <div className="flex gap-2">
          <input
            value={customUrl}
            onChange={(e) => setCustomUrl(e.target.value)}
            placeholder="Paste direct MP3 stream URL"
            className="field text-sm"
          />
          <Button onClick={setCustomStream}>Load</Button>
        </div>
      </div>

      <div className="mt-4 rounded-xl border border-platinum/20 bg-black/30 p-3">
        <p className="mb-2 text-xs uppercase tracking-[0.2em] text-platinum/60">Station Presets</p>
        <div className="flex flex-wrap gap-2">
          {stationPresets.map((preset) => (
            <button
              key={preset.label}
              type="button"
              onClick={() => {
                setSourceUrl(preset.url);
                setIsPlaying(false);
              }}
              className="rounded-full border border-platinum/25 bg-white/5 px-3 py-1.5 text-xs text-platinum/75 transition hover:border-gold/50 hover:text-gold"
            >
              {preset.label}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-4 rounded-xl border border-platinum/20 bg-black/30 p-3">
        <div className="mb-2 flex items-center justify-between">
          <p className="text-xs uppercase tracking-[0.2em] text-platinum/60">Queue</p>
          <label className="flex items-center gap-2 text-xs text-platinum/70">
            <input
              type="checkbox"
              checked={autoplayNext}
              onChange={(e) => setAutoplayNext(e.target.checked)}
            />
            Auto-next
          </label>
        </div>
        <div className="max-h-44 space-y-1 overflow-auto pr-1 text-sm">
          {queue.map((item, idx) => (
            <button
              type="button"
              key={item.id}
              onClick={() => setActiveIndex(idx)}
              className={`w-full rounded-lg border px-2 py-1.5 text-left transition ${
                idx === activeIndex
                  ? "border-gold/45 bg-gold/15 text-gold"
                  : "border-platinum/10 bg-white/5 text-platinum/75 hover:border-platinum/30"
              }`}
            >
              {idx + 1}. {item.label}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-4">
        <label className="mb-1 block text-xs uppercase tracking-[0.2em] text-platinum/60">Volume</label>
        <input
          type="range"
          min={0}
          max={1}
          step={0.01}
          value={volume}
          onChange={(e) => setVolume(Number(e.target.value))}
          className="w-full"
        />
      </div>
    </section>
  );
}
