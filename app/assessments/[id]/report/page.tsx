import { AppShell } from "@/components/app-shell";
import { PrintReportButton } from "@/components/print-report-button";
import { StatusBadge } from "@/components/status-badge";
import { getAssessmentById, getAssessmentResult, getCurrentProfile, getReport } from "@/lib/data";
import { formatScore } from "@/lib/utils";

export default async function AssessmentReportPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const [profile, data, result, report] = await Promise.all([
    getCurrentProfile(),
    getAssessmentById(id),
    getAssessmentResult(id),
    getReport(id),
  ]);

  return (
    <AppShell
      profile={profile}
      heading="Professional report view"
      subheading="A printable leadership document with methodology, score interpretation, recommendations, and an action roadmap."
    >
      <div className="grid gap-6">
        <div className="flex justify-end">
          <PrintReportButton />
        </div>
        <article className="rounded-[32px] border border-slate-200 bg-white p-8 text-slate-900 shadow-2xl shadow-slate-950/20 print:shadow-none md:p-12">
          <div className="border-b border-slate-200 pb-8">
            <p className="text-sm uppercase tracking-[0.35em] text-emerald-700">
              Rumusc Insight
            </p>
            <h1 className="mt-4 text-4xl font-semibold">
              {data.assessment.title}
            </h1>
            <p className="mt-3 text-base text-slate-600">
              Organization profile: {data.organization.name} • {data.organization.country}
            </p>
          </div>

          <section className="grid gap-6 border-b border-slate-200 py-8 md:grid-cols-3">
            <Metric label="Overall score" value={`${formatScore(result.overallScore)}/5`} />
            <Metric label="Maturity level" value={report.maturity_level} />
            <Metric
              label="Generated"
              value={new Date(report.generated_at).toLocaleDateString()}
            />
          </section>

          <section className="border-b border-slate-200 py-8">
            <h2 className="text-2xl font-semibold">Executive summary</h2>
            <p className="mt-4 text-sm leading-8 text-slate-700">
              {report.executive_summary}
            </p>
          </section>

          <section className="border-b border-slate-200 py-8">
            <h2 className="text-2xl font-semibold">Methodology</h2>
            <p className="mt-4 text-sm leading-8 text-slate-700">
              The Rumusc Institutional Capability Framework v1 evaluates seven
              pillars using a 1-5 maturity scale. Pillar scores are simple averages
              of question responses, then combined into an overall weighted score.
            </p>
          </section>

          <section className="border-b border-slate-200 py-8">
            <h2 className="text-2xl font-semibold">Pillar scores</h2>
            <div className="mt-6 grid gap-4">
              {result.pillarScores.map((pillar) => (
                <div
                  key={pillar.pillarId}
                  className="flex flex-col gap-3 rounded-2xl border border-slate-200 px-4 py-4 md:flex-row md:items-center md:justify-between"
                >
                  <div>
                    <h3 className="font-semibold">{pillar.pillarName}</h3>
                    <p className="mt-1 text-sm text-slate-600">
                      Average score {formatScore(pillar.averageScore)}/5
                    </p>
                  </div>
                  <StatusBadge value={pillar.maturityLevel} />
                </div>
              ))}
            </div>
          </section>

          <section className="border-b border-slate-200 py-8">
            <h2 className="text-2xl font-semibold">Gap analysis</h2>
            <p className="mt-4 text-sm leading-8 text-slate-700">
              The most immediate capability gap sits in lower-scoring pillars, where
              documented ownership, consistent process control, and measurable
              execution discipline need strengthening before scale.
            </p>
          </section>

          <section className="border-b border-slate-200 py-8">
            <h2 className="text-2xl font-semibold">Recommendations</h2>
            <div className="mt-6 grid gap-4">
              {result.recommendations.map((recommendation) => (
                <div key={recommendation.id} className="rounded-2xl border border-slate-200 p-4">
                  <div className="flex items-center justify-between gap-4">
                    <h3 className="font-semibold">{recommendation.pillarName}</h3>
                    <StatusBadge value={recommendation.priority} />
                  </div>
                  <p className="mt-3 text-sm leading-7 text-slate-700">
                    {recommendation.recommendation}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <section className="border-b border-slate-200 py-8">
            <h2 className="text-2xl font-semibold">90-day action plan</h2>
            <ul className="mt-4 grid gap-3 text-sm leading-7 text-slate-700">
              <li>1. Assign executive owners for the three lowest-scoring pillars.</li>
              <li>2. Publish a measurable improvement backlog with weekly cadence.</li>
              <li>3. Launch staff enablement on priority capability gaps.</li>
            </ul>
          </section>

          <section className="py-8">
            <h2 className="text-2xl font-semibold">12-month roadmap</h2>
            <ul className="mt-4 grid gap-3 text-sm leading-7 text-slate-700">
              <li>1. Standardise governance and metrics across all assessed units.</li>
              <li>2. Scale proven operating routines into policy, tooling, and QA.</li>
              <li>3. Reassess maturity quarterly to evidence progress and benchmark change.</li>
            </ul>
          </section>
        </article>
      </div>
    </AppShell>
  );
}

function Metric({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl border border-slate-200 p-5">
      <div className="text-xs uppercase tracking-[0.2em] text-slate-500">{label}</div>
      <div className="mt-2 text-2xl font-semibold">{value}</div>
    </div>
  );
}
