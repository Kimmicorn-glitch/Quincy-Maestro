import { prisma } from "@/lib/prisma";

export async function incrementUsageMetric(userId: string, field: "playlistRequests" | "voiceRequests") {
  const today = new Date();
  const dayStart = new Date(Date.UTC(today.getUTCFullYear(), today.getUTCMonth(), today.getUTCDate()));

  const existing = await prisma.usageMetrics.findFirst({
    where: {
      userId,
      date: {
        gte: dayStart
      }
    }
  });

  if (!existing) {
    await prisma.usageMetrics.create({
      data: {
        userId,
        date: dayStart,
        playlistRequests: field === "playlistRequests" ? 1 : 0,
        voiceRequests: field === "voiceRequests" ? 1 : 0
      }
    });
    return;
  }

  await prisma.usageMetrics.update({
    where: { id: existing.id },
    data: {
      [field]: { increment: 1 }
    }
  });
}
