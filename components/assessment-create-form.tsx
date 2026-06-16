"use client";

import { useRouter } from "next/navigation";
import { useTransition } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { createAssessmentAction } from "@/app/actions";
import { newAssessmentSchema } from "@/lib/schemas";
import type { AssessmentFramework, Organization } from "@/lib/types";
import type { z } from "zod";

type FormValues = z.infer<typeof newAssessmentSchema>;

export function AssessmentCreateForm({
  organizations,
  frameworks,
}: {
  organizations: Organization[];
  frameworks: AssessmentFramework[];
}) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(newAssessmentSchema),
    defaultValues: {
      organizationId: organizations[0]?.id ?? "",
      frameworkId: frameworks[0]?.id ?? "",
      title: "",
    },
  });

  const onSubmit = handleSubmit((values) => {
    startTransition(async () => {
      const result = await createAssessmentAction(values);
      if (result.redirectTo) router.push(result.redirectTo);
    });
  });

  return (
    <form
      onSubmit={onSubmit}
      className="grid gap-6 rounded-[32px] border border-slate-800 bg-slate-900 p-8"
    >
      <label className="grid gap-2 text-sm text-slate-300">
        <span>Assessment title</span>
        <input {...register("title")} className={fieldClassName} />
        {errors.title ? (
          <span className="text-xs text-rose-400">{errors.title.message}</span>
        ) : null}
      </label>
      <div className="grid gap-6 md:grid-cols-2">
        <label className="grid gap-2 text-sm text-slate-300">
          <span>Organization</span>
          <select {...register("organizationId")} className={fieldClassName}>
            {organizations.map((organization) => (
              <option key={organization.id} value={organization.id}>
                {organization.name}
              </option>
            ))}
          </select>
        </label>
        <label className="grid gap-2 text-sm text-slate-300">
          <span>Framework</span>
          <select {...register("frameworkId")} className={fieldClassName}>
            {frameworks.map((framework) => (
              <option key={framework.id} value={framework.id}>
                {framework.name} {framework.version}
              </option>
            ))}
          </select>
        </label>
      </div>
      <button
        type="submit"
        disabled={isPending}
        className="inline-flex w-fit rounded-full bg-emerald-500 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-emerald-400 disabled:opacity-60"
      >
        {isPending ? "Creating assessment..." : "Start assessment"}
      </button>
    </form>
  );
}

const fieldClassName =
  "w-full rounded-2xl border border-slate-700 bg-slate-950 px-4 py-3 text-sm text-white outline-none transition focus:border-emerald-400";
