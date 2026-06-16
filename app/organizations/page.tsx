import Link from "next/link";
import { AppShell } from "@/components/app-shell";
import { EmptyState } from "@/components/empty-state";
import { getCurrentProfile, getOrganizations } from "@/lib/data";

export default async function OrganizationsPage() {
  const [profile, organizations] = await Promise.all([
    getCurrentProfile(),
    getOrganizations(),
  ]);

  return (
    <AppShell
      profile={profile}
      heading="Track the institutions moving through assessment."
      subheading="Each organization profile anchors sector context, ownership, assessment history, and the resulting action roadmap."
    >
      <div className="rounded-[32px] border border-slate-800 bg-slate-900 p-8">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h2 className="text-xl font-semibold text-white">Organizations</h2>
            <p className="mt-2 text-sm text-slate-400">
              Configure target institutions before launching assessments.
            </p>
          </div>
          <Link
            href="/organizations/new"
            className="rounded-full bg-emerald-500 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-emerald-400"
          >
            New organization
          </Link>
        </div>
        <div className="grid gap-4">
          {organizations.length ? (
            organizations.map((organization) => (
              <Link
                key={organization.id}
                href={`/organizations/${organization.id}`}
                className="rounded-[24px] border border-slate-800 bg-slate-950/70 p-5 transition hover:border-emerald-400/30"
              >
                <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
                  <div>
                    <h3 className="text-lg font-semibold text-white">
                      {organization.name}
                    </h3>
                    <p className="mt-2 text-sm text-slate-400">
                      {organization.sector} • {organization.country} •{" "}
                      {organization.organization_type}
                    </p>
                  </div>
                  <div className="text-sm text-slate-300">{organization.size}</div>
                </div>
              </Link>
            ))
          ) : (
            <EmptyState
              title="No organizations configured"
              description="Create an organization profile to start capability measurement."
              ctaHref="/organizations/new"
              ctaLabel="Create organization"
            />
          )}
        </div>
      </div>
    </AppShell>
  );
}
