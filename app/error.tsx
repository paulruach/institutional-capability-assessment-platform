"use client";

import { useEffect } from "react";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-950 px-6">
      <div className="max-w-xl rounded-[32px] border border-slate-800 bg-slate-900 p-10 text-center">
        <p className="text-sm uppercase tracking-[0.35em] text-emerald-300/80">
          Rumusc Insight
        </p>
        <h1 className="mt-4 text-4xl font-semibold text-white">
          Something interrupted this workflow.
        </h1>
        <p className="mt-4 text-sm leading-7 text-slate-400">
          The page hit an unexpected error. Retry the request or return to a
          stable route.
        </p>
        <div className="mt-8 flex justify-center gap-3">
          <button
            type="button"
            onClick={() => reset()}
            className="rounded-full bg-emerald-500 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-emerald-400"
          >
            Try again
          </button>
          <a
            href="/dashboard"
            className="rounded-full border border-white/10 px-5 py-3 text-sm font-semibold text-slate-200 transition hover:border-emerald-400/40"
          >
            Dashboard
          </a>
        </div>
      </div>
    </div>
  );
}
