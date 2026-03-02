import { openai, openAiModel } from "@/lib/openai";
import type { GeneratedPlaylist } from "@/types";

const playlistJsonSchema = {
  name: "playlist_schema",
  schema: {
    type: "object",
    properties: {
      title: { type: "string" },
      mood: { type: "string" },
      bpmRange: { type: "string" },
      tracks: {
        type: "array",
        items: {
          type: "object",
          properties: {
            title: { type: "string" },
            artist: { type: "string" },
            bpm: { type: "number" },
            energy: { type: "number" }
          },
          required: ["title", "artist", "bpm", "energy"],
          additionalProperties: false
        }
      }
    },
    required: ["title", "mood", "bpmRange", "tracks"],
    additionalProperties: false
  },
  strict: true
} as const;

export async function generatePlaylistFromAi(input: {
  mood: string;
  prompt: string;
  tempo: "slow" | "mid" | "upbeat";
  trackCount: number;
}): Promise<GeneratedPlaylist> {
  const response = await openai.responses.create({
    model: openAiModel,
    input: [
      {
        role: "system",
        content:
          "You are Quincy Maestro AI, an expert DJ assistant. Generate playlist metadata and tracks suitable for professional DJ sets. Return valid JSON only."
      },
      {
        role: "user",
        content: `Mood: ${input.mood}. Prompt: ${input.prompt}. Tempo: ${input.tempo}. Track count: ${input.trackCount}. Keep BPM realistic and sort progression naturally.`
      }
    ],
    text: {
      format: {
        type: "json_schema",
        name: playlistJsonSchema.name,
        schema: playlistJsonSchema.schema,
        strict: playlistJsonSchema.strict
      }
    }
  });

  const output = response.output_text;
  const parsed = JSON.parse(output) as GeneratedPlaylist;

  parsed.tracks = parsed.tracks
    .map((track) => ({
      ...track,
      bpm: Math.max(60, Math.min(180, Math.round(track.bpm))),
      energy: Math.max(1, Math.min(100, Math.round(track.energy)))
    }))
    .sort((a, b) => a.bpm - b.bpm);

  return parsed;
}
