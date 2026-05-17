"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

interface HistorySummary {
  id: string;
  subreddit: string;
  createdAt: string;
  ideaCount: number;
  avgScore: number;
  topIdea: string | null;
  topScore: number | null;
}

function scoreTone(score: number): string {
  if (score >= 8) return "border-emerald-300 bg-emerald-50 text-emerald-700";
  if (score >= 5) return "border-amber-300 bg-amber-50 text-amber-700";
  return "border-rose-300 bg-rose-50 text-rose-700";
}

function formatDate(iso: string): string {
  const date = new Date(iso);
  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export default function HistoryPage() {
  const [runs, setRuns] = useState<HistorySummary[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [deleting, setDeleting] = useState<string | null>(null);

  useEffect(() => {
    fetch("/api/history")
      .then((res) => res.json())
      .then((data) => setRuns(data))
      .catch(() => setError("Failed to load history."))
      .finally(() => setLoading(false));
  }, []);

  async function deleteRun(id: string) {
    if (!confirm("Delete this analysis run? This cannot be undone.")) return;

    setDeleting(id);
    try {
      const res = await fetch(`/api/history/${id}`, { method: "DELETE" });
      if (res.ok) {
        setRuns((prev) => prev.filter((r) => r.id !== id));
      }
    } catch {
      setError("Failed to delete run.");
    } finally {
      setDeleting(null);
    }
  }

  return (
    <main className="mx-auto flex min-h-screen w-full max-w-7xl flex-col px-5 py-8 sm:px-8 lg:px-10">
      <section className="glass-panel relative overflow-hidden rounded-[36px] px-6 py-7 sm:px-8 sm:py-9 lg:px-10">
        <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-orange-500 via-amber-400 to-sky-500" />
        <div className="space-y-4">
          <p className="font-mono text-[0.72rem] uppercase tracking-[0.28em] text-slate-500">
            Analysis History
          </p>
          <h1 className="text-4xl font-semibold tracking-[-0.04em] text-slate-900 sm:text-5xl">
            Past analysis runs
          </h1>
          <p className="max-w-2xl text-base leading-7 text-slate-600">
            Browse and revisit all your previous subreddit analyses. Click any run to see the full results.
          </p>
        </div>
      </section>

      {loading ? (
        <section className="mt-6 grid gap-4 lg:grid-cols-2">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="glass-panel animate-pulse rounded-[28px] p-6">
              <div className="h-4 w-24 rounded-full bg-slate-200" />
              <div className="mt-3 h-6 w-48 rounded-full bg-slate-200" />
              <div className="mt-4 h-4 w-64 rounded-full bg-slate-200" />
            </div>
          ))}
        </section>
      ) : error ? (
        <section className="glass-panel mt-6 rounded-[28px] border border-rose-200 bg-rose-50/80 p-5 text-rose-700">
          <p className="font-semibold">Error</p>
          <p className="mt-2 text-sm leading-6">{error}</p>
        </section>
      ) : runs.length === 0 ? (
        <section className="glass-panel mt-6 rounded-[28px] p-8 text-center">
          <p className="text-lg font-semibold text-slate-700">No analyses yet</p>
          <p className="mt-2 text-sm leading-6 text-slate-500">
            Run your first analysis from the{" "}
            <Link href="/" className="font-medium text-orange-600 underline underline-offset-2 hover:text-orange-700">
              home page
            </Link>{" "}
            and it will appear here.
          </p>
        </section>
      ) : (
        <section className="mt-6 grid gap-4 lg:grid-cols-2">
          {runs.map((run) => (
            <article key={run.id} className="glass-panel rounded-[28px] p-6 transition hover:shadow-lg">
              <div className="flex items-start justify-between gap-4">
                <div className="space-y-1">
                  <p className="font-mono text-[0.68rem] uppercase tracking-[0.22em] text-slate-500">
                    {formatDate(run.createdAt)}
                  </p>
                  <h2 className="text-xl font-semibold tracking-tight text-slate-900">
                    r/{run.subreddit}
                  </h2>
                </div>
                <div className={`inline-flex items-center rounded-full border px-3 py-1.5 text-sm font-semibold ${scoreTone(run.avgScore)}`}>
                  Avg {run.avgScore}/10
                </div>
              </div>

              <div className="mt-4 flex flex-wrap gap-3">
                <div className="rounded-full border border-slate-200 bg-white px-3 py-1 text-sm text-slate-600">
                  {run.ideaCount} idea{run.ideaCount !== 1 ? "s" : ""}
                </div>
                {run.topIdea ? (
                  <div className="rounded-full border border-slate-200 bg-white px-3 py-1 text-sm text-slate-600">
                    Top: {run.topIdea} ({run.topScore}/10)
                  </div>
                ) : null}
              </div>

              <div className="mt-5 flex gap-3">
                <Link
                  href={`/history/${run.id}`}
                  className="inline-flex items-center justify-center rounded-full bg-slate-900 px-4 py-2 text-sm font-semibold text-white transition hover:bg-slate-700"
                >
                  View Details
                </Link>
                <button
                  type="button"
                  onClick={() => deleteRun(run.id)}
                  disabled={deleting === run.id}
                  className="inline-flex items-center justify-center rounded-full border border-rose-200 px-4 py-2 text-sm font-semibold text-rose-600 transition hover:border-rose-300 hover:bg-rose-50 disabled:opacity-50"
                >
                  {deleting === run.id ? "Deleting..." : "Delete"}
                </button>
              </div>
            </article>
          ))}
        </section>
      )}
    </main>
  );
}
