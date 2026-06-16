import Link from "next/link";
import { AppShell } from "@/components/app-shell";
import { StatusBadge } from "@/components/status-badge";
import { getAssessments, getCurrentProfile, getOrganizationById } from "@/lib/data";

export default async function OrganizationDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const [profile, organization, assessments] = await Promise.all([
    getCurrentProfile(),
    getOrganizationById(id),
    getAssessments(),
  ]);
  const organizationAssessments = assessments.filter(
    (assessment) => assessment.organization_id === organization.id,
  );

  return (
    <AppShell
      profile={profile}
      heading={organization.name}
      subheading={`${organization.sector} in ${organization.country}. Use this workspace to review context, launch new assessments, and access previous reports.`}
    >
      <div className="grid gap-6 lg:grid-cols-[0.8fr_1.2fr]">
        <div className="rounded-[32px] border border-slate-800 bg-slate-900 p-8">
          <h2 className="text-xl font-semibold text-white">Profile</h2>
          <dl className="mt-6 grid gap-4">
            {[
              ["Sector", organization.sector],
              ["Country", organization.country],
              ["Type", organization.organization_type],
              ["Size", organization.size],
            ].map(([label, value]) => (
              <div
                key={label}
                className="rounded-2xl border border-slate-800 bg-slate-950/70 px-4 py-4"
              >
                <dt className="text-xs uppercase tracking-[0.2em] text-slate-500">
                  {label}
                </dt>
                <dd className="mt-2 text-sm font-medium text-white">{value}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="rounded-[32px] border border-slate-800 bg-slate-900 p-8">
          <div className="mb-8 flex items-center justify-between">
            <div>
              <h2 className="text-xl font-semibold text-white">Assessments</h2>
              <p className="mt-2 text-sm text-slate-400">
                Assessments launched for this organization.
              </p>
            </div>
            <Link
              href="/assessments/new"
              className="rounded-full bg-emerald-500 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-emerald-400"
            >
              Start assessment
            </Link>
          </div>
          <div className="grid gap-4">
            {organizationAssessments.map((assessment) => (
              <Link
                key={assessment.id}
                href={`/assessments/${assessment.id}/results`}
                className="rounded-[24px] border border-slate-800 bg-slate-950/70 p-5 transition hover:border-emerald-400/30"
              >
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <h3 className="text-base font-semibold text-white">
                      {assessment.title}
                    </h3>
                    <p className="mt-2 text-sm text-slate-400">
                      Created {new Date(assessment.created_at).toLocaleDateString()}
                    </p>
                  </div>
                  <StatusBadge value={assessment.status} />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </AppShell>
  );
}
