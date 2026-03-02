import type { Playlist, Track } from "@prisma/client";

type Props = {
  playlist: (Playlist & { tracks: Track[] }) | null;
  adsEnabled: boolean;
};

export function PlaylistView({ playlist, adsEnabled }: Props) {
  if (!playlist) {
    return <div className="glass-soft rounded-2xl p-6 text-platinum/60">No playlist generated yet.</div>;
  }

  return (
    <div className="glass-soft rounded-2xl p-6">
      <div className="mb-4 flex items-center justify-between">
        <div>
          <h3 className="font-display text-2xl text-platinum">{playlist.title}</h3>
          <p className="text-sm text-platinum/60">
            {playlist.mood} • {playlist.bpmRange ?? "Adaptive BPM"}
          </p>
        </div>
        <span className="rounded-full border border-gold/40 bg-gold/20 px-3 py-1 text-xs text-gold">
          {adsEnabled ? "Ad Tier" : "Premium Tier"}
        </span>
      </div>

      <div className="space-y-2 text-sm">
        {playlist.tracks.map((track, idx) => (
          <div
            key={track.id}
            className={`flex items-center justify-between rounded-xl border px-3 py-2 ${
              track.isSponsored ? "border-gold/40 bg-gold/15" : "border-platinum/10 bg-black/20"
            }`}
          >
            <p>
              {idx + 1}. {track.title} <span className="text-platinum/60">by {track.artist}</span>
            </p>
            <p className="text-platinum/65">{track.bpm} BPM</p>
          </div>
        ))}
      </div>
    </div>
  );
}
