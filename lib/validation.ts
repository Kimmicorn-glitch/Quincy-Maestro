import { z } from "zod";

export const registerSchema = z.object({
  name: z.string().min(2).max(80),
  email: z.string().email(),
  password: z.string().min(8).max(128)
});

export const playlistRequestSchema = z.object({
  mood: z.string().min(2).max(40),
  prompt: z.string().min(5).max(300),
  tempo: z.enum(["slow", "mid", "upbeat"]),
  trackCount: z.number().int().min(5).max(30).default(12)
});

export const voiceReplySchema = z.object({
  transcript: z.string().min(2).max(500)
});

export const checkoutSchema = z.object({
  plan: z.enum(["MAESTRO", "PLATINUM_MAESTRO"])
});
