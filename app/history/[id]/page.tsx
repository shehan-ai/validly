"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

import { IdeaCard } from "@/components/idea-card";
import { SourcePill } from "@/components/source-pill";
import type { AnalyzeIdeasResponse } from "@/lib/types";

export default function HistoryDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const [run, setRun] = useState<(AnalyzeIdeasResponse & { id: string }) | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    params.then(({ id }) => {
      fetch(`/api/history/${id}`)
        .then((res) => {
          if (!res.ok) throw new Error("Run not found.");
          return res.json();
        })
        .then((data) => setRun(data))
        .catch((err) => setError(err instanceof Error ? err.message : "Failed to load run."))
        .finally(() => setLoading(false));
    });
  }, [params]);

  if (loading) {
    return (
      <main className="mx-auto flex min-h-screen w-full max-w-7xl flex-col px-5 py-8 sm:px-8 lg:px-10">
        <div className="glass-panel animate-pulse rounded-[28px] p-8">
          <div className="h-6 w-48 rounded-full bg-slate-200" />
          <div className="mt-4 h-10 w-96 rounded-full bg-slate-200" />
        </div>
      </main>
    );
  }

  if (error || !run) {
    return (
      <main className="mx-auto flex min-h-screen w-full max-w-7xl flex-col px-5 py-8 sm:px-8 lg:px-10">
        <section className="glass-panel rounded-[28px] border border-rose-200 bg-rose-50/80 p-5 text-rose-700">
          <p className="font-semibold">Error</p>
          <p className="mt-2 text-sm leading-6">{error ?? "Run not found."}</p>
          <Link href="/history" className="mt-4 inline-block text-sm font-medium text-rose-700 underline underline-offset-2">
            Back to History
          </Link>
        </section>
      </main>
    );
  }

  return (
    <main className="mx-auto flex min-h-screen w-full max-w-7xl flex-col px-5 py-8 sm:px-8 lg:px-10">
      <div className="mb-6">
        <Link
          href="/history"
          className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-600 transition hover:border-slate-300 hover:bg-slate-50"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="15 18 9 12 15 6" />
          </svg>
          Back to History
        </Link>
      </div>

      <section className="space-y-6">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono text-[0.72rem] uppercase tracking-[0.24em] text-slate-500">
              Saved Analysis
            </p>
            <h2 className="mt-2 text-3xl font-semibold tracking-tight text-slate-900">
              r/{run.subreddit} produced {run.ideas.length} validated ideas
            </h2>
          </div>
          <p className="text-sm text-slate-500">
            Analyzed {run.source.posts.length} source threads.
          </p>
        </div>

        <div className="grid gap-5 xl:grid-cols-2">
          {run.ideas.map((idea) => (
            <IdeaCard key={`${idea.idea_name}-${idea.problem}`} idea={idea} />
          ))}
        </div>

        <div className="space-y-4">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="font-mono text-[0.72rem] uppercase tracking-[0.24em] text-slate-500">
                Source Threads
              </p>
              <h2 className="mt-2 text-3xl font-semibold tracking-tight text-slate-900">
                Review the original Reddit discussions
              </h2>
            </div>
            <p className="text-sm text-slate-500">
              Open the original threads to validate the signal and dig deeper before building.
            </p>
          </div>

          <div className="grid gap-4 xl:grid-cols-3">
            {run.source.posts.map((post, index) => (
              <SourcePill key={`${post.permalink}-${index}`} title={post.title} url={post.threadUrl} />
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
