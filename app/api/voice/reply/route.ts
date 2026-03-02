import { NextResponse } from "next/server";
import { getAuthSession } from "@/lib/auth";
import { applyRateLimit } from "@/lib/rate-limit";
import { isNoAiMode, isNoDbMode } from "@/lib/runtime-mode";
import { openai, openAiModel } from "@/lib/openai";
import { voiceReplySchema } from "@/lib/validation";
import { incrementUsageMetric } from "@/services/usage-metrics-service";

export const runtime = "nodejs";

export async function POST(req: Request) {
  try {
    const session = isNoDbMode ? null : await getAuthSession();
    if (!isNoDbMode && !session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    if (!applyRateLimit(`voice:${session?.user?.id ?? "guest"}`, 30, 60_000)) {
      return NextResponse.json({ error: "Rate limit exceeded" }, { status: 429 });
    }

    const body = await req.json();
    const parsed = voiceReplySchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: "Invalid payload" }, { status: 400 });
    }

    const aiReplyText = isNoAiMode
      ? `Try opening with a lower-energy warm-up, then rise in BPM every 2-3 tracks. Based on "${parsed.data.transcript}", keep transitions clean and use EQ cuts before drops.`
      : (
          await openai.responses.create({
            model: openAiModel,
            input: [
              {
                role: "system",
                content:
                  "You are Quincy Maestro AI voice companion. Give concise DJ guidance based on mood, energy, and tempo."
              },
              {
                role: "user",
                content: parsed.data.transcript
              }
            ]
          })
        ).output_text;

    if (session?.user?.id) {
      await incrementUsageMetric(session.user.id, "voiceRequests");
    }

    return NextResponse.json({ reply: aiReplyText });
  } catch {
    return NextResponse.json({ error: "Failed to process voice request" }, { status: 500 });
  }
}
