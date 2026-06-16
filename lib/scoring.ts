import type {
  AssessmentResponse,
  MaturityLevel,
  Pillar,
  PillarScore,
  Question,
  Recommendation,
} from "@/lib/types";

const maturityRanges: Array<{
  label: MaturityLevel;
  min: number;
  max: number;
}> = [
  { label: "Initial", min: 1, max: 1.9 },
  { label: "Basic", min: 2, max: 2.9 },
  { label: "Developing", min: 3, max: 3.7 },
  { label: "Advanced", min: 3.8, max: 4.4 },
  { label: "Transformational", min: 4.5, max: 5 },
];

export function getMaturityLevel(score: number): MaturityLevel {
  return (
    maturityRanges.find((range) => score >= range.min && score <= range.max)
      ?.label ?? "Initial"
  );
}

export function calculatePillarScores(
  pillars: Pillar[],
  questions: Question[],
  responses: AssessmentResponse[],
): PillarScore[] {
  return pillars
    .sort((a, b) => a.sort_order - b.sort_order)
    .map((pillar) => {
      const pillarQuestions = questions.filter(
        (question) => question.pillar_id === pillar.id,
      );
      const pillarResponses = pillarQuestions
        .map((question) =>
          responses.find((response) => response.question_id === question.id),
        )
        .filter((response): response is AssessmentResponse => Boolean(response));

      const averageScore =
        pillarResponses.length > 0
          ? pillarResponses.reduce((sum, response) => sum + response.score, 0) /
            pillarResponses.length
          : 0;

      return {
        pillarId: pillar.id,
        pillarName: pillar.name,
        averageScore,
        weight: pillar.weight,
        maturityLevel: averageScore
          ? getMaturityLevel(averageScore)
          : "Initial",
      };
    });
}

export function calculateOverallScore(pillarScores: PillarScore[]) {
  const weightedTotal = pillarScores.reduce(
    (sum, score) => sum + score.averageScore * score.weight,
    0,
  );
  const totalWeight = pillarScores.reduce((sum, score) => sum + score.weight, 0);

  return totalWeight ? weightedTotal / totalWeight : 0;
}

export function matchRecommendations(
  pillarScores: PillarScore[],
  recommendations: Recommendation[],
) {
  return pillarScores.flatMap((pillarScore) =>
    recommendations
      .filter(
        (recommendation) =>
          recommendation.pillar_id === pillarScore.pillarId &&
          recommendation.maturity_level === pillarScore.maturityLevel,
      )
      .map((recommendation) => ({
        ...recommendation,
        pillarName: pillarScore.pillarName,
      })),
  );
}
