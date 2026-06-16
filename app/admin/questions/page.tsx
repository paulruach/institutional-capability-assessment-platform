import { AppShell } from "@/components/app-shell";
import { getCurrentProfile, getFrameworkPillars, getFrameworks } from "@/lib/data";

export default async function AdminQuestionsPage() {
  const [profile, frameworks] = await Promise.all([
    getCurrentProfile(),
    getFrameworks(),
  ]);
  const pillars = await getFrameworkPillars(frameworks[0].id);

  return (
    <AppShell
      profile={profile}
      heading="Manage assessment questions"
      subheading="Review the questionnaire grouped by pillar. This view is designed for quick QA before new framework versions go live."
    >
      <div className="rounded-[32px] border border-slate-800 bg-slate-900 p-8">
        <div className="grid gap-6">
          {pillars.map((pillar) => (
            <section key={pillar.id} className="rounded-[28px] border border-slate-800 bg-slate-950/70 p-6">
              <h2 className="text-xl font-semibold text-white">{pillar.name}</h2>
              <div className="mt-6 grid gap-4">
                {pillar.questions.map((question) => (
                  <div
                    key={question.id}
                    className="rounded-2xl border border-slate-800 bg-slate-900/70 p-4"
                  >
                    <div className="text-sm font-medium text-white">
                      {question.question_text}
                    </div>
                    <div className="mt-2 text-sm text-slate-400">
                      {question.guidance}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          ))}
        </div>
      </div>
    </AppShell>
  );
}
