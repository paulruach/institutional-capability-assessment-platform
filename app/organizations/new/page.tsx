import { AppShell } from "@/components/app-shell";
import { OrganizationForm } from "@/components/organization-form";
import { getCurrentProfile } from "@/lib/data";

export default async function NewOrganizationPage() {
  const profile = await getCurrentProfile();

  return (
    <AppShell
      profile={profile}
      heading="Create a clean organization profile."
      subheading="Capture only the context needed to start strong: institution identity, sector, geography, type, and size."
    >
      <OrganizationForm />
    </AppShell>
  );
}
