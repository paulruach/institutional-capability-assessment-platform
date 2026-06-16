"use client";

import { useEffect, useMemo, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { saveAssessmentResponsesAction } from "@/app/actions";
import { Textarea } from "@/components/ui/textarea";
import type { AssessmentResponse, Pillar, Question } from "@/lib/types";

type ResponseState = Record<
  string,
  {
    score: number;
    evidence: string;
    notes: string;
  }
>;

export function AssessmentWorkspace({
  assessmentId,
  pillars,
  responses,
}: {
  assessmentId: string;
  pillars: Array<Pillar & { questions: Question[] }>;
  responses: AssessmentResponse[];
}) {
  const router = useRouter();
  const storageKey = `rumusc-insight:${assessmentId}:responses`;
  const [isPending, startTransition] = useTransition();
  const [status, setStatus] = useState("Draft loaded.");
  const initialState = useMemo<ResponseState>(
    () =>
      responses.reduce<ResponseState>((acc, response) => {
        acc[response.question_id] = {
          score: response.score,
          evidence: response.evidence ?? "",
          notes: response.notes ?? "",
        };
        return acc;
      }, {}),
    [responses],
  );
  const [values, setValues] = useState<ResponseState>(() => {
    if (typeof window === "undefined") {
      return initialState;
    }

    const localValue = window.localStorage.getItem(storageKey);
    return localValue
      ? (JSON.parse(localValue) as ResponseState)
      : initialState;
  });

  useEffect(() => {
    window.localStorage.setItem(storageKey, JSON.stringify(values));
  }, [storageKey, values]);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      const payload = Object.entries(values).map(([questionId, value]) => ({
        questionId,
        score: value.score,
        evidence: value.evidence,
        notes: value.notes,
      }));

      if (!payload.length) return;

      startTransition(async () => {
        const result = await saveAssessmentResponsesAction({
          assessmentId,
          responses: payload,
          submit: false,
        });
        setStatus(result.message);
      });
    }, 800);

    return () => window.clearTimeout(timer);
  }, [assessmentId, values]);

  function updateQuestion(
    questionId: string,
    patch: Partial<ResponseState[string]>,
  ) {
    setValues((current) => ({
      ...current,
      [questionId]: {
        score: current[questionId]?.score ?? 3,
        evidence: current[questionId]?.evidence ?? "",
        notes: current[questionId]?.notes ?? "",
        ...patch,
      },
    }));
  }

  function handleSubmit() {
    const payload = Object.entries(values).map(([questionId, value]) => ({
      questionId,
      score: value.score,
      evidence: value.evidence,
      notes: value.notes,
    }));

    startTransition(async () => {
      const result = await saveAssessmentResponsesAction({
        assessmentId,
        responses: payload,
        submit: true,
      });

      setStatus(result.message);
      if (result.redirectTo) router.push(result.redirectTo);
    });
  }

  return (
    <div className="grid gap-6">
      <div className="sticky top-24 z-20 flex items-center justify-between rounded-[24px] border border-slate-800 bg-slate-900/95 px-5 py-4 backdrop-blur">
        <div>
          <p className="text-sm font-medium text-white">Assessment progress</p>
          <p className="text-xs text-slate-400">
            Autosave runs after changes. {status}
          </p>
        </div>
        <button
          type="button"
          onClick={handleSubmit}
          disabled={isPending}
          className="rounded-full bg-emerald-500 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-emerald-400 disabled:opacity-60"
        >
          {isPending ? "Saving..." : "Submit assessment"}
        </button>
      </div>
      {pillars.map((pillar) => (
        <section
          key={pillar.id}
          className="rounded-[32px] border border-slate-800 bg-slate-900 p-6 md:p-8"
        >
          <div className="mb-6">
            <h2 className="text-2xl font-semibold text-white">{pillar.name}</h2>
            <p className="mt-2 max-w-3xl text-sm leading-7 text-slate-400">
              {pillar.description}
            </p>
          </div>
          <div className="grid gap-6">
            {pillar.questions.map((question) => {
              const value = values[question.id] ?? {
                score: 3,
                evidence: "",
                notes: "",
              };

              return (
                <div
                  key={question.id}
                  className="rounded-[28px] border border-slate-800 bg-slate-950/70 p-5"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h3 className="text-base font-medium text-white">
                        {question.question_text}
                      </h3>
                      <p className="mt-2 text-sm text-slate-400">
                        {question.guidance}
                      </p>
                    </div>
                    <select
                      value={value.score}
                      onChange={(event) =>
                        updateQuestion(question.id, {
                          score: Number(event.target.value),
                        })
                      }
                      className="rounded-2xl border border-slate-700 bg-slate-900 px-3 py-2 text-sm text-white outline-none focus:border-emerald-400"
                    >
                      {[1, 2, 3, 4, 5].map((score) => (
                        <option key={score} value={score}>
                          {score}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="mt-5 grid gap-4 md:grid-cols-2">
                    <label className="grid gap-2 text-sm text-slate-300">
                      <span>Evidence</span>
                      <Textarea
                        value={value.evidence}
                        onChange={(event) =>
                          updateQuestion(question.id, {
                            evidence: event.target.value,
                          })
                        }
                      />
                    </label>
                    <label className="grid gap-2 text-sm text-slate-300">
                      <span>Notes</span>
                      <Textarea
                        value={value.notes}
                        onChange={(event) =>
                          updateQuestion(question.id, {
                            notes: event.target.value,
                          })
                        }
                      />
                    </label>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      ))}
    </div>
  );
}
