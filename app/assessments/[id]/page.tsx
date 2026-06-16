import { AppShell } from "@/components/app-shell";
import { AssessmentWorkspace } from "@/components/assessment-workspace";
import { getAssessmentById, getCurrentProfile } from "@/lib/data";

export default async function AssessmentPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const [profile, data] = await Promise.all([
    getCurrentProfile(),
    getAssessmentById(id),
  ]);

  return (
    <AppShell
      profile={profile}
      heading={data.assessment.title}
      subheading={`Complete the guided questionnaire for ${data.organization.name}. Scores are grouped by pillar and automatically turned into results and recommendations.`}
    >
      <AssessmentWorkspace
        assessmentId={data.assessment.id}
        pillars={data.pillars}
        responses={data.responses}
      />
    </AppShell>
  );
}
