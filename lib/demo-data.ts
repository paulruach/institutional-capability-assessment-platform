import { buildBenchmarks, buildRoadmap } from "@/lib/benchmarking";
import { calculateOverallScore, calculatePillarScores, matchRecommendations } from "@/lib/scoring";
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

const createdAt = "2026-06-12T09:00:00.000Z";
const frameworkId = "framework-rumusc-v1";
const organizationId = "org-kisumu-innovation";
const assessmentId = "assessment-kisumu-q2";
const profileId = "user-demo-admin";

export const demoProfile: Profile = {
  id: profileId,
  full_name: "Amina Wanjiku",
  email: "amina@rumuscinsight.demo",
  role: "admin",
  created_at: createdAt,
};

export const demoOrganization: Organization = {
  id: organizationId,
  name: "Kisumu Innovation & Services Agency",
  sector: "Public Sector",
  country: "Kenya",
  organization_type: "Government Agency",
  size: "251-500 employees",
  created_by: profileId,
  created_at: createdAt,
};

export const demoFramework: AssessmentFramework = {
  id: frameworkId,
  name: "Rumusc Institutional Capability Framework",
  description:
    "A practical readiness framework for institutions improving digital, governance, people, AI, and service capability.",
  version: "v1",
  is_active: true,
  created_at: createdAt,
};

const pillarDefinitions = [
  {
    id: "pillar-digital",
    name: "Digital Transformation",
    description:
      "Measures digital strategy, systems enablement, and process modernisation.",
  },
  {
    id: "pillar-innovation",
    name: "Innovation Capability",
    description:
      "Measures experimentation discipline, portfolio management, and delivery of new value.",
  },
  {
    id: "pillar-governance",
    name: "Governance & Risk",
    description:
      "Measures decision quality, accountability, and institutional risk controls.",
  },
  {
    id: "pillar-human-capital",
    name: "Human Capital & Skills",
    description:
      "Measures workforce capability, leadership alignment, and upskilling capacity.",
  },
  {
    id: "pillar-service-delivery",
    name: "Service Delivery",
    description:
      "Measures customer-centric execution, operational consistency, and service quality.",
  },
  {
    id: "pillar-ai",
    name: "AI Readiness",
    description:
      "Measures AI policy, governance, use-case readiness, and implementation capability.",
  },
  {
    id: "pillar-data",
    name: "Data Maturity",
    description:
      "Measures data quality, access, stewardship, and evidence-driven decision making.",
  },
] as const;

export const demoPillars: Pillar[] = pillarDefinitions.map((pillar, index) => ({
  id: pillar.id,
  framework_id: frameworkId,
  name: pillar.name,
  description: pillar.description,
  weight: 1,
  sort_order: index + 1,
}));

const questionTemplates = [
  "The organization has a documented strategy and accountable leadership for this capability.",
  "Core workflows are consistently supported by the right processes and tools.",
  "Staff have the skills, training, and support required to perform effectively.",
  "Performance is measured with meaningful metrics and reviewed routinely.",
  "Improvement initiatives are funded, prioritized, and executed with discipline.",
];

export const demoQuestions: Question[] = demoPillars.flatMap((pillar) =>
  questionTemplates.map((template, index) => ({
    id: `${pillar.id}-question-${index + 1}`,
    pillar_id: pillar.id,
    question_text: `${pillar.name}: ${template}`,
    guidance:
      "Score 1 when capability is informal or absent. Score 5 when capability is repeatable, measured, and continuously improved.",
    score_min: 1,
    score_max: 5,
    sort_order: index + 1,
  })),
);

const responseScores = [
  4, 3, 3, 4, 3, 3, 3, 4, 3, 3, 4, 4, 3, 4, 4, 3, 3, 3, 4, 3, 4, 4, 3, 4, 4,
  3, 2, 3, 2, 2, 3, 3, 3, 4, 3,
];

export const demoAssessment: Assessment = {
  id: assessmentId,
  organization_id: organizationId,
  framework_id: frameworkId,
  title: "Institutional Capability Review - Q2 2026",
  status: "submitted",
  created_by: profileId,
  submitted_at: "2026-06-11T15:00:00.000Z",
  created_at: "2026-06-10T09:00:00.000Z",
};

export const demoResponses: AssessmentResponse[] = demoQuestions.map(
  (question, index) => ({
    id: `response-${question.id}`,
    assessment_id: assessmentId,
    question_id: question.id,
    score: responseScores[index] ?? 3,
    evidence: "Document review, leadership interviews, and process walkthroughs.",
    notes: "Demo seed response for local product preview.",
    created_at: "2026-06-11T15:00:00.000Z",
  }),
);

export const demoRecommendations: Recommendation[] = demoPillars.flatMap(
  (pillar) => [
    {
      id: `${pillar.id}-basic`,
      pillar_id: pillar.id,
      maturity_level: "Basic",
      recommendation:
        "Create a named owner, baseline current-state maturity, and define a 90-day improvement plan with weekly checkpoints.",
      priority: "high",
    },
    {
      id: `${pillar.id}-developing`,
      pillar_id: pillar.id,
      maturity_level: "Developing",
      recommendation:
        "Standardise operating routines, publish performance metrics, and close capability gaps with targeted enablement.",
      priority: "medium",
    },
    {
      id: `${pillar.id}-advanced`,
      pillar_id: pillar.id,
      maturity_level: "Advanced",
      recommendation:
        "Scale what works, automate repeatable controls, and benchmark externally to sustain momentum.",
      priority: "low",
    },
    {
      id: `${pillar.id}-initial`,
      pillar_id: pillar.id,
      maturity_level: "Initial",
      recommendation:
        "Establish governance, clarify outcomes, and fund first-step interventions before expanding scope.",
      priority: "high",
    },
    {
      id: `${pillar.id}-transformational`,
      pillar_id: pillar.id,
      maturity_level: "Transformational",
      recommendation:
        "Codify best practice, create lighthouse case studies, and reinvest efficiency gains into new strategic bets.",
      priority: "low",
    },
  ],
);

export function getDemoAssessmentResult(): AssessmentResult {
  const pillarScores = calculatePillarScores(
    demoPillars,
    demoQuestions,
    demoResponses,
  );
  const overallScore = calculateOverallScore(pillarScores);

  return {
    overallScore,
    maturityLevel:
      overallScore >= 4.5
        ? "Transformational"
        : overallScore >= 3.8
          ? "Advanced"
          : overallScore >= 3
            ? "Developing"
            : overallScore >= 2
              ? "Basic"
              : "Initial",
    pillarScores,
    benchmarks: buildBenchmarks(pillarScores),
    roadmap: buildRoadmap(pillarScores),
    recommendations: matchRecommendations(pillarScores, demoRecommendations),
  };
}

export const demoReport: Report = {
  id: "report-kisumu-q2",
  assessment_id: assessmentId,
  executive_summary:
    "The organization shows strong governance and service-delivery foundations, with the clearest opportunity in AI readiness and enterprise data discipline. The next 90 days should focus on governance-owned AI policy, a prioritized data quality backlog, and measurable cross-functional enablement.",
  overall_score: getDemoAssessmentResult().overallScore,
  maturity_level: getDemoAssessmentResult().maturityLevel,
  generated_at: "2026-06-12T08:00:00.000Z",
};

export function getDemoDashboardSummary(): DashboardSummary {
  return {
    profile: demoProfile,
    organizations: [demoOrganization],
    assessments: [demoAssessment],
    framework: demoFramework,
    pillars: demoPillars.map((pillar) => ({
      ...pillar,
      questions: demoQuestions.filter((question) => question.pillar_id === pillar.id),
    })),
    latestResult: getDemoAssessmentResult(),
  };
}
