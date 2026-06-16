import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-950 px-6">
      <div className="max-w-xl rounded-[32px] border border-slate-800 bg-slate-900 p-10 text-center">
        <p className="text-sm uppercase tracking-[0.35em] text-emerald-300/80">
          Rumusc Insight
        </p>
        <h1 className="mt-4 text-4xl font-semibold text-white">
          This page does not exist.
        </h1>
        <p className="mt-4 text-sm leading-7 text-slate-400">
          The requested workspace could not be found. Return to the dashboard or
          start a fresh assessment flow.
        </p>
        <div className="mt-8 flex justify-center gap-3">
          <Link
            href="/dashboard"
            className="rounded-full bg-emerald-500 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-emerald-400"
          >
            Go to dashboard
          </Link>
          <Link
            href="/"
            className="rounded-full border border-white/10 px-5 py-3 text-sm font-semibold text-slate-200 transition hover:border-emerald-400/40"
          >
            Home
          </Link>
        </div>
      </div>
    </div>
  );
}
