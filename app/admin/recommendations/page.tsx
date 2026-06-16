import { AppShell } from "@/components/app-shell";
import { StatusBadge } from "@/components/status-badge";
import { getCurrentProfile, getRecommendations } from "@/lib/data";

export default async function AdminRecommendationsPage() {
  const [profile, recommendations] = await Promise.all([
    getCurrentProfile(),
    getRecommendations(),
  ]);

  return (
    <AppShell
      profile={profile}
      heading="Manage recommendations"
      subheading="Review the recommendation library used to turn assessment results into actionable next steps."
    >
      <div className="rounded-[32px] border border-slate-800 bg-slate-900 p-8">
        <div className="grid gap-4">
          {recommendations.map((recommendation) => (
            <div
              key={recommendation.id}
              className="rounded-[24px] border border-slate-800 bg-slate-950/70 p-5"
            >
              <div className="flex items-center justify-between gap-4">
                <div>
                  <div className="text-sm font-semibold text-white">
                    {recommendation.maturity_level}
                  </div>
                  <div className="mt-1 text-xs text-slate-500">
                    Pillar ID: {recommendation.pillar_id}
                  </div>
                </div>
                <StatusBadge value={recommendation.priority} />
              </div>
              <p className="mt-3 text-sm leading-7 text-slate-400">
                {recommendation.recommendation}
              </p>
            </div>
          ))}
        </div>
      </div>
    </AppShell>
  );
}
