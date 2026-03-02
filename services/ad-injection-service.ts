import type { PlaylistTrack } from "@/types";

const sponsoredTracks: PlaylistTrack[] = [
  { title: "Maison Gold Resonance", artist: "Lux Collective", bpm: 120, energy: 78 },
  { title: "Midnight Platinum Drive", artist: "Noir Avenue", bpm: 124, energy: 82 }
];

export function injectSponsoredTrack(tracks: PlaylistTrack[]): PlaylistTrack[] {
  if (tracks.length < 4) {
    return tracks;
  }

  const insertionIndex = Math.max(2, Math.floor(tracks.length / 2));
  const sponsored = sponsoredTracks[Math.floor(Math.random() * sponsoredTracks.length)];

  const enriched = [...tracks];
  enriched.splice(insertionIndex, 0, sponsored);
  return enriched;
}
