import Link from "next/link";
import { AppShell } from "@/components/app-shell";
import { EmptyState } from "@/components/empty-state";
import { StatusBadge } from "@/components/status-badge";
import { getDashboardSummary } from "@/lib/data";
import { formatScore } from "@/lib/utils";

export default async function DashboardPage() {
  const summary = await getDashboardSummary();

  return (
    <AppShell
      profile={summary.profile}
      heading="See readiness clearly and move from scoring to action."
      subheading="A live operating view for capability leaders, consultants, and institution teams. Review organizations, recent assessments, scores, and the next move without switching tools."
    >
      <div className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
        <section className="grid gap-6">
          <div className="grid gap-4 md:grid-cols-3">
            {[
              ["Organizations", String(summary.organizations.length)],
              ["Assessments", String(summary.assessments.length)],
              ["Overall maturity", summary.latestResult.maturityLevel],
            ].map(([label, value]) => (
              <div
                key={label}
                className="rounded-[28px] border border-slate-800 bg-slate-900 p-6"
              >
                <p className="text-sm text-slate-400">{label}</p>
                <p className="mt-3 text-3xl font-semibold text-white">{value}</p>
              </div>
            ))}
          </div>
          <div className="rounded-[28px] border border-slate-800 bg-slate-900 p-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-xl font-semibold text-white">Organizations</h2>
                <p className="mt-2 text-sm text-slate-400">
                  Institutions currently being assessed through Rumusc Insight.
                </p>
              </div>
              <Link
                href="/organizations/new"
                className="rounded-full bg-emerald-500 px-4 py-2 text-sm font-semibold text-slate-950 transition hover:bg-emerald-400"
              >
                Add organization
              </Link>
            </div>
            <div className="mt-6 grid gap-4">
              {summary.organizations.length ? (
                summary.organizations.map((organization) => (
                  <Link
                    key={organization.id}
                    href={`/organizations/${organization.id}`}
                    className="rounded-2xl border border-slate-800 bg-slate-950/70 px-5 py-4 transition hover:border-emerald-400/30"
                  >
                    <div className="flex items-center justify-between gap-4">
                      <div>
                        <div className="text-base font-semibold text-white">
                          {organization.name}
                        </div>
                        <div className="mt-1 text-sm text-slate-400">
                          {organization.sector} • {organization.country} •{" "}
                          {organization.organization_type}
                        </div>
                      </div>
                      <div className="text-sm text-slate-400">
                        {organization.size}
                      </div>
                    </div>
                  </Link>
                ))
              ) : (
                <EmptyState
                  title="No organizations yet"
                  description="Create an organization record to begin a new capability assessment."
                  ctaHref="/organizations/new"
                  ctaLabel="Create organization"
                />
              )}
            </div>
          </div>
        </section>

        <section className="grid gap-6">
          <div className="rounded-[28px] border border-slate-800 bg-slate-900 p-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-xl font-semibold text-white">Recent scores</h2>
                <p className="mt-2 text-sm text-slate-400">
                  Latest cross-pillar performance snapshot.
                </p>
              </div>
              <Link
                href="/assessments/new"
                className="rounded-full border border-white/10 px-4 py-2 text-sm text-slate-200 transition hover:border-emerald-400/40"
              >
                Start new assessment
              </Link>
            </div>
            <div className="mt-6 grid gap-4">
              {summary.latestResult.pillarScores.map((pillar) => (
                <div
                  key={pillar.pillarId}
                  className="rounded-2xl border border-slate-800 bg-slate-950/70 px-4 py-4"
                >
                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <div className="text-sm font-medium text-white">
                        {pillar.pillarName}
                      </div>
                      <div className="mt-1 text-xs text-slate-400">
                        Weighted score
                      </div>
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
          </div>
          <div className="rounded-[28px] border border-slate-800 bg-slate-900 p-6">
            <h2 className="text-xl font-semibold text-white">Recent assessments</h2>
            <div className="mt-6 grid gap-4">
              {summary.assessments.map((assessment) => (
                <Link
                  key={assessment.id}
                  href={`/assessments/${assessment.id}/results`}
                  className="rounded-2xl border border-slate-800 bg-slate-950/70 px-4 py-4 transition hover:border-emerald-400/30"
                >
                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <div className="text-sm font-semibold text-white">
                        {assessment.title}
                      </div>
                      <div className="mt-1 text-xs text-slate-400">
                        Created {new Date(assessment.created_at).toLocaleDateString()}
                      </div>
                    </div>
                    <StatusBadge value={assessment.status} />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </div>
    </AppShell>
  );
}
