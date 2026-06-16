import { AppShell } from "@/components/app-shell";
import { StatusBadge } from "@/components/status-badge";
import { getAssessmentById, getAssessmentResult, getCurrentProfile } from "@/lib/data";
import { formatScore } from "@/lib/utils";

export default async function AssessmentBenchmarkPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const [profile, data, result] = await Promise.all([
    getCurrentProfile(),
    getAssessmentById(id),
    getAssessmentResult(id),
  ]);

  return (
    <AppShell
      profile={profile}
      heading="Benchmark view"
      subheading={`Compare ${data.organization.name} against peer averages and target maturity thresholds so improvement priorities are defensible.`}
    >
      <div className="rounded-[32px] border border-slate-800 bg-slate-900 p-8">
        <div className="grid gap-4">
          {result.benchmarks.map((benchmark) => (
            <div
              key={benchmark.pillarId}
              className="rounded-[24px] border border-slate-800 bg-slate-950/70 p-5"
            >
              <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                <div>
                  <h2 className="text-lg font-semibold text-white">
                    {benchmark.pillarName}
                  </h2>
                  <p className="mt-2 text-sm text-slate-400">
                    Organization {formatScore(benchmark.organizationScore)}/5 •
                    Peer average {formatScore(benchmark.peerAverage)}/5 • Target{" "}
                    {formatScore(benchmark.targetScore)}/5
                  </p>
                </div>
                <StatusBadge
                  value={benchmark.gapToTarget > 0.8 ? "high" : benchmark.gapToTarget > 0.3 ? "medium" : "low"}
                />
              </div>
              <div className="mt-5 grid gap-3 md:grid-cols-3">
                <Metric label="Current" value={`${formatScore(benchmark.organizationScore)}/5`} />
                <Metric label="Peer average" value={`${formatScore(benchmark.peerAverage)}/5`} />
                <Metric label="Gap to target" value={formatScore(benchmark.gapToTarget)} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </AppShell>
  );
}

function Metric({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-4">
      <div className="text-xs uppercase tracking-[0.2em] text-slate-500">{label}</div>
      <div className="mt-2 text-xl font-semibold text-white">{value}</div>
    </div>
  );
}
