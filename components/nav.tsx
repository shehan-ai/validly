"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export function Nav() {
  const pathname = usePathname();

  return (
    <nav className="mx-auto flex w-full max-w-7xl items-center justify-between px-5 py-5 sm:px-8 lg:px-10">
      <Link href="/" className="text-lg font-semibold tracking-tight text-slate-900">
        Validly
      </Link>
      <div className="flex gap-1">
        <Link
          href="/"
          className={`rounded-full px-4 py-2 text-sm font-medium transition ${
            pathname === "/"
              ? "bg-slate-900 text-white"
              : "text-slate-600 hover:bg-slate-100"
          }`}
        >
          Analyze
        </Link>
        <Link
          href="/history"
          className={`rounded-full px-4 py-2 text-sm font-medium transition ${
            pathname.startsWith("/history")
              ? "bg-slate-900 text-white"
              : "text-slate-600 hover:bg-slate-100"
          }`}
        >
          History
        </Link>
      </div>
    </nav>
  );
}
