import { buildBenchmarks, buildRoadmap } from "@/lib/benchmarking";
import { calculateOverallScore, calculatePillarScores, getMaturityLevel, matchRecommendations } from "@/lib/scoring";
import {
  demoAssessment,
  demoFramework,
  demoOrganization,
  demoPillars,
  demoProfile,
  demoQuestions,
  demoRecommendations,
  demoReport,
  demoResponses,
  getDemoAssessmentResult,
  getDemoDashboardSummary,
} from "@/lib/demo-data";
import { hasEnvVars } from "@/lib/utils";
import type {
  Assessment,
  AssessmentFramework,
  AssessmentResponse,
  AssessmentResult,
  DashboardSummary,
  Organization,
  Pillar,
  Profile,
  Question,
  Recommendation,
  Report,
} from "@/lib/types";
import { createClient } from "@/lib/supabase/server";

export async function getCurrentProfile(): Promise<Profile> {
  if (!hasEnvVars) return demoProfile;

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return demoProfile;
  }

  const { data } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", user.id)
    .single();

  return (
    data ?? {
      id: user.id,
      full_name: user.user_metadata.full_name ?? "New user",
      email: user.email ?? "",
      role: "organization_user",
      created_at: new Date().toISOString(),
    }
  );
}

export async function getFrameworks(): Promise<AssessmentFramework[]> {
  if (!hasEnvVars) return [demoFramework];

  const supabase = await createClient();
  const { data } = await supabase
    .from("assessment_frameworks")
    .select("*")
    .order("created_at", { ascending: false });

  return data ?? [demoFramework];
}

export async function getFrameworkPillars(
  frameworkId: string,
): Promise<Array<Pillar & { questions: Question[] }>> {
  if (!hasEnvVars || frameworkId === demoFramework.id) {
    return demoPillars.map((pillar) => ({
      ...pillar,
      questions: demoQuestions.filter((question) => question.pillar_id === pillar.id),
    }));
  }

  const supabase = await createClient();
  const { data: pillars } = await supabase
    .from("pillars")
    .select("*")
    .eq("framework_id", frameworkId)
    .order("sort_order", { ascending: true });

  const { data: questions } = await supabase
    .from("questions")
    .select("*")
    .in("pillar_id", (pillars ?? []).map((pillar) => pillar.id))
    .order("sort_order", { ascending: true });

  return (pillars ?? []).map((pillar) => ({
    ...pillar,
    questions: (questions ?? []).filter((question) => question.pillar_id === pillar.id),
  }));
}

export async function getOrganizations(): Promise<Organization[]> {
  if (!hasEnvVars) return [demoOrganization];

  const profile = await getCurrentProfile();
  const supabase = await createClient();
  let query = supabase.from("organizations").select("*").order("created_at", {
    ascending: false,
  });

  if (profile.role === "organization_user") {
    query = query.eq("created_by", profile.id);
  }

  const { data } = await query;
  return data ?? [demoOrganization];
}

export async function getOrganizationById(id: string): Promise<Organization> {
  if (!hasEnvVars || id === demoOrganization.id) return demoOrganization;

  const supabase = await createClient();
  const { data } = await supabase
    .from("organizations")
    .select("*")
    .eq("id", id)
    .single();

  return data ?? demoOrganization;
}

export async function getAssessments(): Promise<Assessment[]> {
  if (!hasEnvVars) return [demoAssessment];

  const profile = await getCurrentProfile();
  const organizations = await getOrganizations();
  const supabase = await createClient();

  let query = supabase.from("assessments").select("*").order("created_at", {
    ascending: false,
  });

  if (profile.role === "organization_user") {
    query = query.in(
      "organization_id",
      organizations.map((organization) => organization.id),
    );
  }

  const { data } = await query;
  return data ?? [demoAssessment];
}

export async function getAssessmentById(id: string) {
  if (!hasEnvVars || id === demoAssessment.id) {
    return {
      assessment: demoAssessment,
      organization: demoOrganization,
      framework: demoFramework,
      pillars: demoPillars.map((pillar) => ({
        ...pillar,
        questions: demoQuestions.filter((question) => question.pillar_id === pillar.id),
      })),
      responses: demoResponses,
    };
  }

  const supabase = await createClient();
  const { data: assessment } = await supabase
    .from("assessments")
    .select("*")
    .eq("id", id)
    .single();

  if (!assessment) {
    return {
      assessment: demoAssessment,
      organization: demoOrganization,
      framework: demoFramework,
      pillars: demoPillars.map((pillar) => ({
        ...pillar,
        questions: demoQuestions.filter((question) => question.pillar_id === pillar.id),
      })),
      responses: demoResponses,
    };
  }

  const [organization, framework, pillars, responses] = await Promise.all([
    getOrganizationById(assessment.organization_id),
    getFrameworkById(assessment.framework_id),
    getFrameworkPillars(assessment.framework_id),
    getAssessmentResponses(assessment.id),
  ]);

  return { assessment, organization, framework, pillars, responses };
}

export async function getFrameworkById(id: string): Promise<AssessmentFramework> {
  if (!hasEnvVars || id === demoFramework.id) return demoFramework;

  const supabase = await createClient();
  const { data } = await supabase
    .from("assessment_frameworks")
    .select("*")
    .eq("id", id)
    .single();

  return data ?? demoFramework;
}

export async function getAssessmentResponses(
  assessmentId: string,
): Promise<AssessmentResponse[]> {
  if (!hasEnvVars || assessmentId === demoAssessment.id) return demoResponses;

  const supabase = await createClient();
  const { data } = await supabase
    .from("assessment_responses")
    .select("*")
    .eq("assessment_id", assessmentId);

  return data ?? [];
}

export async function getRecommendations(): Promise<Recommendation[]> {
  if (!hasEnvVars) return demoRecommendations;

  const supabase = await createClient();
  const { data } = await supabase.from("recommendations").select("*");
  return data ?? demoRecommendations;
}

export async function getAssessmentResult(
  assessmentId: string,
): Promise<AssessmentResult> {
  if (!hasEnvVars || assessmentId === demoAssessment.id) {
    return getDemoAssessmentResult();
  }

  const { pillars, responses } = await getAssessmentById(assessmentId);
  const questions = pillars.flatMap((pillar) => pillar.questions);
  const pillarScores = calculatePillarScores(
    pillars,
    questions,
    responses,
  );
  const overallScore = calculateOverallScore(pillarScores);
  const recommendations = await getRecommendations();

  return {
    overallScore,
    maturityLevel: getMaturityLevel(overallScore),
    pillarScores,
    benchmarks: buildBenchmarks(pillarScores),
    roadmap: buildRoadmap(pillarScores),
    recommendations: matchRecommendations(pillarScores, recommendations),
  };
}

export async function getDashboardSummary(): Promise<DashboardSummary> {
  if (!hasEnvVars) return getDemoDashboardSummary();

  const [profile, organizations, assessments, frameworks] = await Promise.all([
    getCurrentProfile(),
    getOrganizations(),
    getAssessments(),
    getFrameworks(),
  ]);

  const framework = frameworks[0] ?? demoFramework;
  const pillars = await getFrameworkPillars(framework.id);
  const latestAssessment = assessments[0];

  return {
    profile,
    organizations,
    assessments,
    framework,
    pillars,
    latestResult: latestAssessment
      ? await getAssessmentResult(latestAssessment.id)
      : getDemoAssessmentResult(),
  };
}

export async function getReport(assessmentId: string): Promise<Report> {
  if (!hasEnvVars || assessmentId === demoAssessment.id) return demoReport;

  const supabase = await createClient();
  const { data } = await supabase
    .from("reports")
    .select("*")
    .eq("assessment_id", assessmentId)
    .single();

  return data ?? demoReport;
}
