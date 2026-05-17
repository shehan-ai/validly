import { NextResponse } from "next/server";

import { prisma } from "@/lib/db";
import type { RedditPost, SaasIdea } from "@/lib/types";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;

  const run = await prisma.analysisRun.findUnique({ where: { id } });

  if (!run) {
    return NextResponse.json({ error: "Run not found." }, { status: 404 });
  }

  const posts: RedditPost[] = JSON.parse(run.posts);
  const ideas: SaasIdea[] = JSON.parse(run.ideas);

  return NextResponse.json({
    id: run.id,
    subreddit: run.subreddit,
    source: {
      subreddit: run.subreddit,
      scrapedAt: run.createdAt.toISOString(),
      posts,
    },
    ideas,
  });
}

export async function DELETE(
  _request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;

  try {
    await prisma.analysisRun.delete({ where: { id } });
    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ error: "Run not found." }, { status: 404 });
  }
}
