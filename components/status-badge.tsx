import { cn } from "@/lib/utils";

const toneMap = {
  Initial: "bg-rose-50 text-rose-700 ring-rose-200",
  Basic: "bg-amber-50 text-amber-700 ring-amber-200",
  Developing: "bg-sky-50 text-sky-700 ring-sky-200",
  Advanced: "bg-emerald-50 text-emerald-700 ring-emerald-200",
  Transformational: "bg-emerald-100 text-emerald-800 ring-emerald-300",
  draft: "bg-slate-100 text-slate-700 ring-slate-200",
  submitted: "bg-emerald-50 text-emerald-700 ring-emerald-200",
  high: "bg-rose-50 text-rose-700 ring-rose-200",
  medium: "bg-amber-50 text-amber-700 ring-amber-200",
  low: "bg-slate-100 text-slate-700 ring-slate-200",
} as const;

export function StatusBadge({
  value,
  className,
}: {
  value: string;
  className?: string;
}) {
  const tone = toneMap[value as keyof typeof toneMap] ?? toneMap.Developing;

  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold ring-1 ring-inset",
        tone,
        className,
      )}
    >
      {value}
    </span>
  );
}
