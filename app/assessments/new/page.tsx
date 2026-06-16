import { AppShell } from "@/components/app-shell";
import { AssessmentCreateForm } from "@/components/assessment-create-form";
import { getCurrentProfile, getFrameworks, getOrganizations } from "@/lib/data";

export default async function NewAssessmentPage() {
  const [profile, organizations, frameworks] = await Promise.all([
    getCurrentProfile(),
    getOrganizations(),
    getFrameworks(),
  ]);

  return (
    <AppShell
      profile={profile}
      heading="Launch a new capability assessment."
      subheading="Select the target organization and framework, then move directly into the guided questionnaire workspace."
    >
      <AssessmentCreateForm organizations={organizations} frameworks={frameworks} />
    </AppShell>
  );
}
