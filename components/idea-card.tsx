import type { SaasIdea } from "@/lib/types";

function scoreTone(score: number): string {
  if (score >= 8) {
    return "border-emerald-300 bg-emerald-50 text-emerald-700";
  }

  if (score >= 5) {
    return "border-amber-300 bg-amber-50 text-amber-700";
  }

  return "border-rose-300 bg-rose-50 text-rose-700";
}

function Field({
  label,
  value,
}: {
  label: string;
  value: string | string[];
}) {
  const values = Array.isArray(value) ? value.filter(Boolean) : [value];

  if (values.length === 0) {
    return null;
  }

  return (
    <div className="space-y-2">
      <p className="font-mono text-[0.72rem] uppercase tracking-[0.24em] text-slate-500">
        {label}
      </p>
      <div className="flex flex-wrap gap-2 text-sm leading-6 text-slate-700">
        {Array.isArray(value)
          ? values.map((item) => (
              <span
                key={`${label}-${item}`}
                className="rounded-full border border-slate-200 bg-white px-3 py-1"
              >
                {item}
              </span>
            ))
          : <p>{value}</p>}
      </div>
    </div>
  );
}

function LinkField({
  label,
  items,
}: {
  label: string;
  items: Array<{ title: string; thread_url: string }>;
}) {
  if (items.length === 0) {
    return null;
  }

  return (
    <div className="space-y-2">
      <p className="font-mono text-[0.72rem] uppercase tracking-[0.24em] text-slate-500">
        {label}
      </p>
      <div className="space-y-2 text-sm leading-6 text-slate-700">
        {items.map((item, index) => (
          <a
            key={`${item.thread_url}-${index}`}
            href={item.thread_url}
            target="_blank"
            rel="noreferrer"
            className="block rounded-2xl border border-slate-200 bg-white px-4 py-3 transition hover:border-slate-300 hover:bg-slate-50"
            title={item.title}
          >
            <span className="line-clamp-2 font-medium text-slate-800">{item.title}</span>
          </a>
        ))}
      </div>
    </div>
  );
}

function ideaToMarkdown(idea: SaasIdea): string {
  const lines: string[] = [
    `# ${idea.idea_name}`,
    "",
    `**Verdict:** ${idea.verdict} | **Score:** ${idea.score}/10 | **Demand:** ${idea.demand_level}`,
    "",
    "## Problem",
    idea.problem,
    "",
  ];

  if (idea.existing_solutions.length > 0) {
    lines.push("## Existing Solutions");
    for (const s of idea.existing_solutions) lines.push(`- ${s}`);
    lines.push("");
  }

  if (idea.similar_competitors.length > 0) {
    lines.push("## Similar Competitors");
    for (const c of idea.similar_competitors) lines.push(`- ${c}`);
    lines.push("");
  }

  if (idea.user_complaints.length > 0) {
    lines.push("## User Complaints");
    for (const u of idea.user_complaints) lines.push(`- ${u}`);
    lines.push("");
  }

  lines.push("## Opportunity", idea.opportunity, "");
  lines.push("## Monetization", idea.monetization_model, "");
  lines.push("## Pricing Hint", idea.pricing_hint, "");
  lines.push("## Revenue Potential", idea.revenue_potential, "");
  lines.push("## Go To Market", idea.go_to_market, "");

  if (idea.source_threads.length > 0) {
    lines.push("## Source Threads");
    for (const t of idea.source_threads) lines.push(`- [${t.title}](${t.thread_url})`);
    lines.push("");
  }

  return lines.join("\n");
}

function downloadMarkdown(filename: string, content: string): void {
  const blob = new Blob([content], { type: "text/markdown;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = filename;
  anchor.click();
  URL.revokeObjectURL(url);
}

export function IdeaCard({ idea }: { idea: SaasIdea }) {
  return (
    <article className="glass-panel rounded-[28px] p-6 sm:p-7">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="space-y-2">
          <p className="font-mono text-[0.72rem] uppercase tracking-[0.24em] text-slate-500">
            {idea.verdict} Signal
          </p>
          <h2 className="text-2xl font-semibold tracking-tight text-slate-900">
            {idea.idea_name}
          </h2>
        </div>
        <div
          className={`inline-flex items-center rounded-full border px-4 py-2 text-sm font-semibold ${scoreTone(
            idea.score,
          )}`}
        >
          Score {idea.score}/10
        </div>
      </div>

      <div className="mt-6 grid gap-5">
        <Field label="Problem" value={idea.problem} />
        <Field label="Demand" value={idea.demand_level} />
        <Field label="Existing Solutions" value={idea.existing_solutions} />
        <Field label="Similar Competitors" value={idea.similar_competitors} />
        <Field label="User Complaints" value={idea.user_complaints} />
        <Field label="Opportunity" value={idea.opportunity} />
        <Field label="Monetization" value={idea.monetization_model} />
        <Field label="Pricing Hint" value={idea.pricing_hint} />
        <Field label="Revenue Potential" value={idea.revenue_potential} />
        <Field label="Go To Market" value={idea.go_to_market} />
        <LinkField label="Source Threads" items={idea.source_threads} />
      </div>

      <div className="mt-5 flex">
        <button
          type="button"
          onClick={() => {
            const slug = idea.idea_name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
            downloadMarkdown(`${slug}.md`, ideaToMarkdown(idea));
          }}
          className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3 py-1.5 text-sm text-slate-600 transition hover:border-slate-300 hover:bg-slate-50"
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
            <polyline points="7 10 12 15 17 10" />
            <line x1="12" y1="15" x2="12" y2="3" />
          </svg>
          Download .md
        </button>
      </div>
    </article>
  );
}
