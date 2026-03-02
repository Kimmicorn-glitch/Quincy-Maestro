import type { GeneratedPlaylist, PlaylistTrack } from "@/types";

const artistPool = [
  "Noir Avenue",
  "Velvet Frequency",
  "Midnight Circuit",
  "Gold District",
  "Monarch Pulse",
  "Glassline Collective",
  "Afterglow Society",
  "Echo Meridian"
];

const titlePool = [
  "City Drift",
  "Luminous Fade",
  "Chrome Horizon",
  "Afterhour Bloom",
  "Metro Velvet",
  "Signal Bloom",
  "Frost Echo",
  "Night Current",
  "Pulse Corridor",
  "Silver Groove",
  "Diamond Transit",
  "Deep Assembly"
];

function tempoRange(tempo: "slow" | "mid" | "upbeat") {
  if (tempo === "slow") return { min: 88, max: 106 };
  if (tempo === "upbeat") return { min: 120, max: 132 };
  return { min: 107, max: 119 };
}

export function generateFallbackPlaylist(input: {
  mood: string;
  prompt: string;
  tempo: "slow" | "mid" | "upbeat";
  trackCount: number;
}): GeneratedPlaylist {
  const { min, max } = tempoRange(input.tempo);
  const step = Math.max(1, Math.floor((max - min) / Math.max(1, input.trackCount - 1)));

  const tracks: PlaylistTrack[] = Array.from({ length: input.trackCount }, (_, idx) => {
    const bpm = Math.min(max, min + idx * step);
    const energy = Math.min(100, 45 + idx * 4 + (input.tempo === "upbeat" ? 12 : 0));

    return {
      title: `${titlePool[idx % titlePool.length]} ${idx + 1}`,
      artist: artistPool[idx % artistPool.length],
      bpm,
      energy
    };
  });

  return {
    title: `${input.mood} Session`,
    mood: input.mood,
    bpmRange: `${min}-${max} BPM`,
    tracks
  };
}
