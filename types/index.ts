export type PlaylistTrack = {
  title: string;
  artist: string;
  bpm: number;
  energy: number;
};

export type GeneratedPlaylist = {
  title: string;
  mood: string;
  bpmRange: string;
  tracks: PlaylistTrack[];
};
