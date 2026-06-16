import Link from "next/link";
import { AppShell } from "@/components/app-shell";
import { ResultCharts } from "@/components/charts";
import { StatusBadge } from "@/components/status-badge";
import { getAssessmentById, getAssessmentResult, getCurrentProfile } from "@/lib/data";
import { formatScore } from "@/lib/utils";

export default async function AssessmentResultsPage({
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
      heading="Assessment results"
      subheading={`A readiness readout for ${data.organization.name}, including overall maturity, pillar-level scoring, and targeted recommendations.`}
    >
      <div className="grid gap-6">
        <div className="grid gap-4 md:grid-cols-4">
          <MetricCard label="Overall score" value={`${formatScore(result.overallScore)}/5`} />
          <MetricCard label="Maturity level" value={result.maturityLevel} />
          <MetricCard label="Organization" value={data.organization.name} />
          <div className="grid gap-3">
            <Link
              href={`/assessments/${id}/report`}
              className="flex items-center justify-center rounded-[28px] border border-emerald-400/20 bg-emerald-500/10 p-6 text-center"
            >
              <div>
                <div className="text-sm text-emerald-200">Next step</div>
                <div className="mt-2 text-lg font-semibold text-white">
                  Open report view
                </div>
              </div>
            </Link>
            <Link
              href={`/assessments/${id}/benchmark`}
              className="flex items-center justify-center rounded-[28px] border border-slate-800 bg-slate-900 p-6 text-center transition hover:border-emerald-400/30"
            >
              <div>
                <div className="text-sm text-slate-400">Benchmark view</div>
                <div className="mt-2 text-lg font-semibold text-white">
                  Compare to peers
                </div>
              </div>
            </Link>
          </div>
        </div>

        <ResultCharts result={result} />

        <div className="grid gap-6 lg:grid-cols-[1fr_1fr]">
          <section className="rounded-[32px] border border-slate-800 bg-slate-900 p-8">
            <h2 className="text-xl font-semibold text-white">Pillar performance</h2>
            <div className="mt-6 grid gap-4">
              {result.pillarScores.map((pillar) => (
                <div
                  key={pillar.pillarId}
                  className="rounded-2xl border border-slate-800 bg-slate-950/70 p-4"
                >
                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <h3 className="text-sm font-semibold text-white">
                        {pillar.pillarName}
                      </h3>
                      <p className="mt-1 text-xs text-slate-400">
                        Weighted score contribution
                      </p>
                    </div>
                    <div className="text-right">
                      <div className="text-lg font-semibold text-white">
                        {formatScore(pillar.averageScore)}/5
                      </div>
                      <StatusBadge value={pillar.maturityLevel} className="mt-2" />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
          <section className="rounded-[32px] border border-slate-800 bg-slate-900 p-8">
            <h2 className="text-xl font-semibold text-white">Recommendations</h2>
            <div className="mt-6 grid gap-4">
              {result.recommendations.map((recommendation) => (
                <div
                  key={recommendation.id}
                  className="rounded-2xl border border-slate-800 bg-slate-950/70 p-4"
                >
                  <div className="flex items-center justify-between gap-4">
                    <div className="text-sm font-semibold text-white">
                      {recommendation.pillarName}
                    </div>
                    <StatusBadge value={recommendation.priority} />
                  </div>
                  <p className="mt-3 text-sm leading-7 text-slate-400">
                    {recommendation.recommendation}
                  </p>
                </div>
              ))}
            </div>
          </section>
        </div>

        <div className="grid gap-6 lg:grid-cols-[1fr_1fr]">
          <section className="rounded-[32px] border border-slate-800 bg-slate-900 p-8">
            <h2 className="text-xl font-semibold text-white">Benchmark snapshot</h2>
            <div className="mt-6 grid gap-4">
              {result.benchmarks.map((benchmark) => (
                <div
                  key={benchmark.pillarId}
                  className="rounded-2xl border border-slate-800 bg-slate-950/70 p-4"
                >
                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <h3 className="text-sm font-semibold text-white">
                        {benchmark.pillarName}
                      </h3>
                      <p className="mt-1 text-xs text-slate-400">
                        Peer average {formatScore(benchmark.peerAverage)}/5
                      </p>
                    </div>
                    <div className="text-right">
                      <div className="text-lg font-semibold text-white">
                        Gap {formatScore(benchmark.gapToTarget)}
                      </div>
                      <div className="mt-1 text-xs text-slate-400">
                        Target {formatScore(benchmark.targetScore)}/5
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
          <section className="rounded-[32px] border border-slate-800 bg-slate-900 p-8">
            <h2 className="text-xl font-semibold text-white">Improvement roadmap</h2>
            <div className="mt-6 grid gap-4">
              {result.roadmap.map((item) => (
                <div
                  key={`${item.timeframe}-${item.title}`}
                  className="rounded-2xl border border-slate-800 bg-slate-950/70 p-4"
                >
                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <h3 className="text-sm font-semibold text-white">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-xs text-slate-400">
                        {item.timeframe} • {item.owner}
                      </p>
                    </div>
                    <StatusBadge value={item.priority} />
                  </div>
                  <p className="mt-3 text-sm leading-7 text-slate-400">
                    {item.summary}
                  </p>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </AppShell>
  );
}

function MetricCard({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-[28px] border border-slate-800 bg-slate-900 p-6">
      <div className="text-sm text-slate-400">{label}</div>
      <div className="mt-3 text-2xl font-semibold text-white">{value}</div>
    </div>
  );
}
