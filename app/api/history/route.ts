import { NextResponse } from "next/server";

import { prisma } from "@/lib/db";
import type { SaasIdea } from "@/lib/types";

export async function GET() {
  try {
    const runs = await prisma.analysisRun.findMany({
      orderBy: { createdAt: "desc" },
    });

    const summaries = runs.map((run) => {
      const ideas: SaasIdea[] = JSON.parse(run.ideas);
      const avgScore = ideas.length > 0
        ? Math.round((ideas.reduce((sum, i) => sum + i.score, 0) / ideas.length) * 10) / 10
        : 0;
      const topIdea = ideas.sort((a, b) => b.score - a.score)[0];

      return {
        id: run.id,
        subreddit: run.subreddit,
        createdAt: run.createdAt.toISOString(),
        ideaCount: ideas.length,
        avgScore,
        topIdea: topIdea?.idea_name ?? null,
        topScore: topIdea?.score ?? null,
      };
    });

    return NextResponse.json(summaries);
  } catch (error) {
    console.error("[History API] Error:", error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Failed to load history." },
      { status: 500 },
    );
  }
}
