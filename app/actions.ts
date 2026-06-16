"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { assessmentSubmissionSchema, loginSchema, newAssessmentSchema, organizationSchema, signupSchema } from "@/lib/schemas";
import { hasEnvVars, slugify } from "@/lib/utils";

export async function loginAction(formData: FormData) {
  const parsed = loginSchema.safeParse({
    email: formData.get("email"),
    password: formData.get("password"),
  });

  if (!parsed.success) {
    redirect(`/login?error=${encodeURIComponent(parsed.error.issues[0]?.message ?? "Invalid credentials.")}`);
  }

  if (!hasEnvVars) {
    redirect("/dashboard?demo=1");
  }

  const supabase = await createClient();
  const { error } = await supabase.auth.signInWithPassword(parsed.data);

  if (error) {
    redirect(`/login?error=${encodeURIComponent(error.message)}`);
  }

  redirect("/dashboard");
}

export async function signupAction(formData: FormData) {
  const parsed = signupSchema.safeParse({
    fullName: formData.get("fullName"),
    email: formData.get("email"),
    password: formData.get("password"),
  });

  if (!parsed.success) {
    redirect(`/signup?error=${encodeURIComponent(parsed.error.issues[0]?.message ?? "Invalid sign up request.")}`);
  }

  if (!hasEnvVars) {
    redirect("/login?demo=1");
  }

  const supabase = await createClient();
  const redirectTo = `${process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"}/auth/confirm`;
  const { error } = await supabase.auth.signUp({
    email: parsed.data.email,
    password: parsed.data.password,
    options: {
      data: {
        full_name: parsed.data.fullName,
      },
      emailRedirectTo: redirectTo,
    },
  });

  if (error) {
    redirect(`/signup?error=${encodeURIComponent(error.message)}`);
  }

  redirect("/login?created=1");
}

export async function logoutAction() {
  if (hasEnvVars) {
    const supabase = await createClient();
    await supabase.auth.signOut();
  }

  redirect("/");
}

export async function createOrganizationAction(input: unknown) {
  const parsed = organizationSchema.safeParse(input);

  if (!parsed.success) {
    return {
      ok: false,
      message: parsed.error.issues[0]?.message ?? "Check the organization details.",
    };
  }

  if (!hasEnvVars) {
    return {
      ok: true,
      message: "Saved in demo mode. Connect Supabase to persist organizations.",
      redirectTo: "/organizations/org-kisumu-innovation",
    };
  }

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return {
      ok: false,
      message: "Sign in to create organizations.",
    };
  }

  const { data, error } = await supabase
    .from("organizations")
    .insert({
      ...parsed.data,
      created_by: user.id,
    })
    .select("id")
    .single();

  if (error) {
    return { ok: false, message: error.message };
  }

  revalidatePath("/organizations");
  revalidatePath("/dashboard");

  return {
    ok: true,
    message: "Organization created.",
    redirectTo: `/organizations/${data.id}`,
  };
}

export async function createAssessmentAction(input: unknown) {
  const parsed = newAssessmentSchema.safeParse(input);

  if (!parsed.success) {
    return {
      ok: false,
      message: parsed.error.issues[0]?.message ?? "Check the assessment details.",
    };
  }

  if (!hasEnvVars) {
    return {
      ok: true,
      message: "Demo assessment opened.",
      redirectTo: "/assessments/assessment-kisumu-q2",
    };
  }

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return { ok: false, message: "Sign in to create assessments." };
  }

  const { data, error } = await supabase
    .from("assessments")
    .insert({
      organization_id: parsed.data.organizationId,
      framework_id: parsed.data.frameworkId,
      title: parsed.data.title,
      created_by: user.id,
      status: "draft",
    })
    .select("id")
    .single();

  if (error) {
    return { ok: false, message: error.message };
  }

  revalidatePath("/assessments/new");
  revalidatePath("/dashboard");

  return {
    ok: true,
    message: "Assessment created.",
    redirectTo: `/assessments/${data.id}`,
  };
}

export async function saveAssessmentResponsesAction(input: unknown) {
  const parsed = assessmentSubmissionSchema.safeParse(input);

  if (!parsed.success) {
    return { ok: false, message: "Assessment responses are incomplete." };
  }

  if (!hasEnvVars) {
    return {
      ok: true,
      message: parsed.data.submit
        ? "Submitted in demo mode."
        : "Autosaved locally in demo mode.",
      redirectTo: parsed.data.submit
        ? `/assessments/${parsed.data.assessmentId}/results`
        : undefined,
    };
  }

  const supabase = await createClient();
  const rows = parsed.data.responses.map((response) => ({
    assessment_id: parsed.data.assessmentId,
    question_id: response.questionId,
    score: response.score,
    evidence: response.evidence ?? "",
    notes: response.notes ?? "",
  }));

  const { error } = await supabase.from("assessment_responses").upsert(rows, {
    onConflict: "assessment_id,question_id",
  });

  if (error) {
    return { ok: false, message: error.message };
  }

  if (parsed.data.submit) {
    await supabase
      .from("assessments")
      .update({
        status: "submitted",
        submitted_at: new Date().toISOString(),
      })
      .eq("id", parsed.data.assessmentId);
  }

  revalidatePath(`/assessments/${parsed.data.assessmentId}`);
  revalidatePath(`/assessments/${parsed.data.assessmentId}/results`);
  revalidatePath("/dashboard");

  return {
    ok: true,
    message: parsed.data.submit ? "Assessment submitted." : "Assessment autosaved.",
    redirectTo: parsed.data.submit
      ? `/assessments/${parsed.data.assessmentId}/results`
      : undefined,
  };
}

export async function ensureProfileAction() {
  if (!hasEnvVars) return;

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) return;

  await supabase.from("profiles").upsert({
    id: user.id,
    full_name: user.user_metadata.full_name ?? user.email?.split("@")[0] ?? "User",
    email: user.email ?? "",
    role: (user.app_metadata.role as string | undefined) ?? "organization_user",
  });
}

export async function buildDemoSlug(title: string) {
  return slugify(title);
}
