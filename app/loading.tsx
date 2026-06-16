export default function Loading() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-950 px-6 text-center">
      <div>
        <div className="mx-auto h-12 w-12 animate-pulse rounded-2xl bg-emerald-500/20" />
        <p className="mt-4 text-sm text-slate-300">Loading Rumusc Insight...</p>
      </div>
    </div>
  );
}
