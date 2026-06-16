import type { ReactNode } from "react";
import { SiteHeader } from "@/components/site-header";
import type { Profile } from "@/lib/types";

export function AppShell({
  profile,
  heading,
  subheading,
  children,
}: {
  profile: Profile;
  heading: string;
  subheading: string;
  children: ReactNode;
}) {
  return (
    <div className="min-h-screen bg-slate-950">
      <SiteHeader profile={profile} />
      <main className="mx-auto max-w-7xl px-6 py-10">
        <div className="mb-10 flex flex-col gap-3">
          <p className="text-sm font-medium uppercase tracking-[0.3em] text-emerald-300/80">
            Rumusc Insight
          </p>
          <h1 className="text-3xl font-semibold text-white md:text-5xl">
            {heading}
          </h1>
          <p className="max-w-3xl text-sm leading-7 text-slate-300 md:text-base">
            {subheading}
          </p>
        </div>
        {children}
      </main>
    </div>
  );
}
