import type { BenchmarkEntry, PillarScore, Priority, RoadmapItem } from "@/lib/types";

const benchmarkTargets = {
  "Digital Transformation": { peerAverage: 3.4, targetScore: 4.2 },
  "Innovation Capability": { peerAverage: 3.2, targetScore: 4.1 },
  "Governance & Risk": { peerAverage: 3.6, targetScore: 4.4 },
  "Human Capital & Skills": { peerAverage: 3.1, targetScore: 4.0 },
  "Service Delivery": { peerAverage: 3.7, targetScore: 4.3 },
  "AI Readiness": { peerAverage: 2.9, targetScore: 4.0 },
  "Data Maturity": { peerAverage: 3.0, targetScore: 4.1 },
} as const;

export function buildBenchmarks(pillarScores: PillarScore[]): BenchmarkEntry[] {
  return pillarScores.map((pillar) => {
    const defaults = benchmarkTargets[
      pillar.pillarName as keyof typeof benchmarkTargets
    ] ?? { peerAverage: 3.2, targetScore: 4.1 };

    return {
      pillarId: pillar.pillarId,
      pillarName: pillar.pillarName,
      organizationScore: pillar.averageScore,
      peerAverage: defaults.peerAverage,
      targetScore: defaults.targetScore,
      gapToTarget: Number((defaults.targetScore - pillar.averageScore).toFixed(2)),
    };
  });
}

export function buildRoadmap(pillarScores: PillarScore[]): RoadmapItem[] {
  const sorted = [...pillarScores].sort((a, b) => a.averageScore - b.averageScore);
  const topGaps = sorted.slice(0, 3);

  return topGaps.map((pillar, index) => ({
    title:
      index === 0
        ? `Stabilize ${pillar.pillarName}`
        : index === 1
          ? `Standardize ${pillar.pillarName}`
          : `Scale ${pillar.pillarName}`,
    timeframe:
      index === 0 ? "0-30 days" : index === 1 ? "30-90 days" : "3-12 months",
    owner:
      pillar.pillarName === "AI Readiness"
        ? "Chief Innovation Officer"
        : pillar.pillarName === "Data Maturity"
          ? "Head of Data"
          : "Transformation Lead",
    priority: index === 0 ? "high" : index === 1 ? "medium" : ("low" as Priority),
    summary:
      index === 0
        ? "Assign executive ownership, baseline current-state risks, and define non-negotiable operating controls."
        : index === 1
          ? "Introduce shared metrics, repeatable rituals, and evidence-based reviews across teams."
          : "Move proven interventions into policy, training, and scaled execution plans.",
  }));
}
