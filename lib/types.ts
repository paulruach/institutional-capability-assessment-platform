export type UserRole = "admin" | "consultant" | "organization_user";

export type MaturityLevel =
  | "Initial"
  | "Basic"
  | "Developing"
  | "Advanced"
  | "Transformational";

export type Priority = "low" | "medium" | "high";

export type Profile = {
  id: string;
  full_name: string;
  email: string;
  role: UserRole;
  created_at: string;
};

export type Organization = {
  id: string;
  name: string;
  sector: string;
  country: string;
  organization_type: string;
  size: string;
  created_by: string;
  created_at: string;
};

export type AssessmentFramework = {
  id: string;
  name: string;
  description: string;
  version: string;
  is_active: boolean;
  created_at: string;
};

export type Pillar = {
  id: string;
  framework_id: string;
  name: string;
  description: string;
  weight: number;
  sort_order: number;
};

export type Question = {
  id: string;
  pillar_id: string;
  question_text: string;
  guidance: string;
  score_min: number;
  score_max: number;
  sort_order: number;
};

export type Assessment = {
  id: string;
  organization_id: string;
  framework_id: string;
  title: string;
  status: "draft" | "submitted";
  created_by: string;
  submitted_at: string | null;
  created_at: string;
};

export type AssessmentResponse = {
  id: string;
  assessment_id: string;
  question_id: string;
  score: number;
  evidence: string;
  notes: string;
  created_at: string;
};

export type Recommendation = {
  id: string;
  pillar_id: string;
  maturity_level: string;
  recommendation: string;
  priority: Priority;
};

export type Report = {
  id: string;
  assessment_id: string;
  executive_summary: string;
  overall_score: number;
  maturity_level: MaturityLevel;
  generated_at: string;
};

export type PillarQuestionGroup = Pillar & {
  questions: Question[];
};

export type EnrichedAssessment = Assessment & {
  organization: Organization;
  framework: AssessmentFramework;
  responses: AssessmentResponse[];
};

export type PillarScore = {
  pillarId: string;
  pillarName: string;
  averageScore: number;
  weight: number;
  maturityLevel: MaturityLevel;
};

export type BenchmarkEntry = {
  pillarId: string;
  pillarName: string;
  organizationScore: number;
  peerAverage: number;
  targetScore: number;
  gapToTarget: number;
};

export type RoadmapItem = {
  title: string;
  timeframe: "0-30 days" | "30-90 days" | "3-12 months";
  owner: string;
  priority: Priority;
  summary: string;
};

export type AssessmentResult = {
  overallScore: number;
  maturityLevel: MaturityLevel;
  pillarScores: PillarScore[];
  benchmarks: BenchmarkEntry[];
  roadmap: RoadmapItem[];
  recommendations: Array<
    Recommendation & {
      pillarName: string;
    }
  >;
};

export type DashboardSummary = {
  profile: Profile;
  organizations: Organization[];
  assessments: Assessment[];
  framework: AssessmentFramework;
  pillars: PillarQuestionGroup[];
  latestResult: AssessmentResult;
};
