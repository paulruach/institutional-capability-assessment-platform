import { AppShell } from "@/components/app-shell";
import { getCurrentProfile, getFrameworkPillars, getFrameworks } from "@/lib/data";

export default async function AdminFrameworksPage() {
  const [profile, frameworks] = await Promise.all([
    getCurrentProfile(),
    getFrameworks(),
  ]);
  const pillars = await getFrameworkPillars(frameworks[0].id);

  return (
    <AppShell
      profile={profile}
      heading="Manage frameworks"
      subheading="Admin users can review framework versions, pillar order, and question structure from a single maintenance surface."
    >
      <div className="grid gap-6 lg:grid-cols-[0.8fr_1.2fr]">
        <div className="rounded-[32px] border border-slate-800 bg-slate-900 p-8">
          <h2 className="text-xl font-semibold text-white">Frameworks</h2>
          <div className="mt-6 grid gap-4">
            {frameworks.map((framework) => (
              <div
                key={framework.id}
                className="rounded-2xl border border-slate-800 bg-slate-950/70 p-4"
              >
                <div className="text-base font-semibold text-white">
                  {framework.name}
                </div>
                <div className="mt-2 text-sm text-slate-400">
                  {framework.version} • {framework.description}
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="rounded-[32px] border border-slate-800 bg-slate-900 p-8">
          <h2 className="text-xl font-semibold text-white">Pillars</h2>
          <div className="mt-6 grid gap-4">
            {pillars.map((pillar) => (
              <div
                key={pillar.id}
                className="rounded-2xl border border-slate-800 bg-slate-950/70 p-4"
              >
                <div className="text-base font-semibold text-white">{pillar.name}</div>
                <div className="mt-2 text-sm text-slate-400">
                  {pillar.description}
                </div>
                <div className="mt-3 text-xs text-slate-500">
                  {pillar.questions.length} questions
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </AppShell>
  );
}
