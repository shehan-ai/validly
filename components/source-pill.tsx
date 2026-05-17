export function SourcePill({ title, url }: { title: string; url: string }) {
  return (
    <a
      href={url}
      target="_blank"
      rel="noreferrer"
      className="block rounded-2xl border border-slate-200 bg-white px-4 py-3 transition hover:border-slate-300 hover:bg-slate-50"
      title={title}
    >
      <span className="line-clamp-2 text-sm font-medium leading-6 text-slate-800">{title}</span>
    </a>
  );
}
