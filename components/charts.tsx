"use client";

import {
  Bar,
  BarChart,
  PolarAngleAxis,
  PolarGrid,
  PolarRadiusAxis,
  Radar,
  RadarChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import type { AssessmentResult } from "@/lib/types";
import { formatScore } from "@/lib/utils";

export function ResultCharts({ result }: { result: AssessmentResult }) {
  const chartData = result.pillarScores.map((pillar) => ({
    pillar: pillar.pillarName,
    score: Number(pillar.averageScore.toFixed(2)),
  }));

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <div className="rounded-[28px] border border-slate-800 bg-slate-900 p-6">
        <h3 className="text-lg font-semibold text-white">Capability Radar</h3>
        <p className="mt-2 text-sm text-slate-400">
          A fast read of strength and gap concentration across all seven pillars.
        </p>
        <div className="mt-6 h-80">
          <ResponsiveContainer width="100%" height="100%">
            <RadarChart data={chartData}>
              <PolarGrid stroke="#334155" />
              <PolarAngleAxis dataKey="pillar" tick={{ fill: "#cbd5e1", fontSize: 12 }} />
              <PolarRadiusAxis domain={[0, 5]} tick={false} axisLine={false} />
              <Radar
                dataKey="score"
                stroke="#10b981"
                fill="#10b981"
                fillOpacity={0.32}
              />
              <Tooltip
                formatter={(value) => [
                  `${formatScore(Number(value ?? 0))}/5`,
                  "Score",
                ]}
                contentStyle={{
                  backgroundColor: "#0f172a",
                  borderColor: "#1e293b",
                  color: "#fff",
                }}
              />
            </RadarChart>
          </ResponsiveContainer>
        </div>
      </div>
      <div className="rounded-[28px] border border-slate-800 bg-slate-900 p-6">
        <h3 className="text-lg font-semibold text-white">Pillar Breakdown</h3>
        <p className="mt-2 text-sm text-slate-400">
          Compare each pillar’s average score to prioritise execution capacity.
        </p>
        <div className="mt-6 h-80">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData} layout="vertical" margin={{ left: 24 }}>
              <XAxis type="number" domain={[0, 5]} stroke="#64748b" />
              <YAxis
                type="category"
                dataKey="pillar"
                width={120}
                stroke="#cbd5e1"
                tick={{ fontSize: 12 }}
              />
              <Tooltip
                formatter={(value) => [
                  `${formatScore(Number(value ?? 0))}/5`,
                  "Score",
                ]}
                contentStyle={{
                  backgroundColor: "#0f172a",
                  borderColor: "#1e293b",
                  color: "#fff",
                }}
              />
              <Bar dataKey="score" fill="#0f766e" radius={[0, 8, 8, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
