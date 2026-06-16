"use client";

import { useRouter } from "next/navigation";
import type { ReactNode } from "react";
import { useTransition } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { createOrganizationAction } from "@/app/actions";
import { organizationSchema } from "@/lib/schemas";
import type { z } from "zod";

type FormValues = z.infer<typeof organizationSchema>;

const sizes = [
  "1-10 employees",
  "11-50 employees",
  "51-250 employees",
  "251-500 employees",
  "500+ employees",
];

export function OrganizationForm() {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(organizationSchema),
    defaultValues: {
      name: "",
      sector: "",
      country: "",
      organization_type: "",
      size: "",
    },
  });

  const onSubmit = handleSubmit((values) => {
    startTransition(async () => {
      const result = await createOrganizationAction(values);
      if (result.redirectTo) router.push(result.redirectTo);
    });
  });

  return (
    <form
      onSubmit={onSubmit}
      className="grid gap-6 rounded-[32px] border border-slate-800 bg-slate-900 p-8"
    >
      <div className="grid gap-6 md:grid-cols-2">
        <Field label="Organization name" error={errors.name?.message}>
          <input {...register("name")} className={fieldClassName} />
        </Field>
        <Field label="Sector" error={errors.sector?.message}>
          <input {...register("sector")} className={fieldClassName} />
        </Field>
        <Field label="Country" error={errors.country?.message}>
          <input {...register("country")} className={fieldClassName} />
        </Field>
        <Field label="Organization type" error={errors.organization_type?.message}>
          <input {...register("organization_type")} className={fieldClassName} />
        </Field>
        <Field label="Organization size" error={errors.size?.message}>
          <select {...register("size")} className={fieldClassName}>
            <option value="">Select range</option>
            {sizes.map((size) => (
              <option key={size} value={size}>
                {size}
              </option>
            ))}
          </select>
        </Field>
      </div>
      <button
        type="submit"
        disabled={isPending}
        className="inline-flex w-fit rounded-full bg-emerald-500 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-emerald-400 disabled:opacity-60"
      >
        {isPending ? "Saving organization..." : "Create organization"}
      </button>
    </form>
  );
}

function Field({
  label,
  error,
  children,
}: {
  label: string;
  error?: string;
  children: ReactNode;
}) {
  return (
    <label className="grid gap-2 text-sm text-slate-300">
      <span>{label}</span>
      {children}
      {error ? <span className="text-xs text-rose-400">{error}</span> : null}
    </label>
  );
}

const fieldClassName =
  "w-full rounded-2xl border border-slate-700 bg-slate-950 px-4 py-3 text-sm text-white outline-none transition focus:border-emerald-400";
