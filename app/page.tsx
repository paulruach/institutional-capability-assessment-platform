import Link from "next/link";
import { SiteHeader } from "@/components/site-header";
import { demoFramework, demoOrganization, demoPillars } from "@/lib/demo-data";

const audiences = [
  "Universities and higher education institutions",
  "Government agencies and public service teams",
  "SMEs scaling operations and governance",
  "Innovation hubs, accelerators, and ecosystem builders",
];

export default function HomePage() {
  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <SiteHeader />
      <main>
        <section className="relative overflow-hidden px-6 pb-20 pt-20">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(16,185,129,0.18),transparent_28%),radial-gradient(circle_at_bottom_right,rgba(15,23,42,0.9),transparent_40%)]" />
          <div className="relative mx-auto grid max-w-7xl gap-12 lg:grid-cols-[1.1fr_0.9fr]">
            <div>
              <p className="text-sm font-medium uppercase tracking-[0.35em] text-emerald-300/80">
                Institutional capability assessment platform
              </p>
              <h1 className="mt-6 max-w-4xl text-5xl font-semibold leading-tight md:text-7xl">
                Measure what matters before transformation stalls.
              </h1>
              <p className="mt-6 max-w-2xl text-base leading-8 text-slate-300">
                Rumusc Insight helps institutions assess readiness across digital,
                innovation, governance, people, services, AI, and data maturity,
                then turns scores into an action roadmap leaders can execute.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <Link
                  href="/signup"
                  className="rounded-full bg-emerald-500 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-emerald-400"
                >
                  Start assessment
                </Link>
                <Link
                  href="/dashboard"
                  className="rounded-full border border-white/10 px-6 py-3 text-sm font-semibold text-slate-100 transition hover:border-emerald-400/40"
                >
                  View demo workspace
                </Link>
              </div>
              <div className="mt-10 grid gap-4 sm:grid-cols-3">
                {[
                  ["7", "core pillars"],
                  ["35", "readiness questions"],
                  ["90-day", "action planning"],
                ].map(([value, label]) => (
                  <div
                    key={label}
                    className="rounded-[24px] border border-white/10 bg-white/5 p-5"
                  >
                    <div className="text-3xl font-semibold text-white">{value}</div>
                    <div className="mt-1 text-sm text-slate-400">{label}</div>
                  </div>
                ))}
              </div>
            </div>
            <div className="rounded-[32px] border border-white/10 bg-white/5 p-6 shadow-2xl shadow-slate-950/40">
              <p className="text-sm font-medium text-emerald-300">Sample report preview</p>
              <h2 className="mt-3 text-2xl font-semibold">
                {demoOrganization.name}
              </h2>
              <p className="mt-2 text-sm text-slate-400">
                Framework: {demoFramework.name} {demoFramework.version}
              </p>
              <div className="mt-8 grid gap-4">
                {demoPillars.slice(0, 4).map((pillar, index) => (
                  <div
                    key={pillar.id}
                    className="flex items-center justify-between rounded-2xl border border-white/8 bg-slate-950/60 px-4 py-3"
                  >
                    <span className="text-sm text-slate-300">{pillar.name}</span>
                    <span className="text-sm font-semibold text-white">
                      {["3.4", "3.2", "3.8", "3.1"][index]}/5
                    </span>
                  </div>
                ))}
              </div>
              <div className="mt-8 rounded-[28px] border border-emerald-400/20 bg-emerald-500/10 p-5">
                <div className="text-sm font-medium text-emerald-200">
                  Executive takeaway
                </div>
                <p className="mt-2 text-sm leading-7 text-slate-200">
                  Strong governance and service delivery foundations are in place.
                  The highest-return near-term opportunity is coordinated AI and
                  data capability enablement.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-6 py-16">
          <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
            <div>
              <p className="text-sm uppercase tracking-[0.35em] text-emerald-300/80">
                What it does
              </p>
              <h2 className="mt-4 text-3xl font-semibold">
                One product for assessment, prioritisation, and executive reporting.
              </h2>
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              {[
                ["Assess readiness", "Run structured capability reviews with weighted scoring and pillar-based questionnaires."],
                ["Clarify maturity", "Translate scores into maturity levels leaders can discuss without ambiguity."],
                ["Prioritise action", "Generate targeted recommendations, 90-day actions, and a 12-month roadmap."],
                ["Benchmark progress", "Compare pillars over time to make transformation progress visible and defensible."],
              ].map(([title, description]) => (
                <div key={title} className="rounded-[28px] border border-slate-800 bg-slate-900 p-6">
                  <h3 className="text-lg font-semibold text-white">{title}</h3>
                  <p className="mt-3 text-sm leading-7 text-slate-400">{description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-6 py-16">
          <div className="grid gap-8 lg:grid-cols-[1fr_1fr]">
            <div className="rounded-[32px] border border-slate-800 bg-slate-900 p-8">
              <p className="text-sm uppercase tracking-[0.35em] text-emerald-300/80">
                Who it is for
              </p>
              <ul className="mt-6 grid gap-4">
                {audiences.map((audience) => (
                  <li
                    key={audience}
                    className="rounded-2xl border border-slate-800 bg-slate-950/70 px-4 py-4 text-sm text-slate-300"
                  >
                    {audience}
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-[32px] border border-slate-800 bg-slate-900 p-8">
              <p className="text-sm uppercase tracking-[0.35em] text-emerald-300/80">
                Assessment pillars
              </p>
              <div className="mt-6 grid gap-4">
                {demoPillars.map((pillar) => (
                  <div
                    key={pillar.id}
                    className="rounded-2xl border border-slate-800 bg-slate-950/70 px-4 py-4"
                  >
                    <h3 className="text-base font-semibold text-white">{pillar.name}</h3>
                    <p className="mt-2 text-sm leading-7 text-slate-400">
                      {pillar.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-6 py-16">
          <div className="rounded-[36px] border border-slate-800 bg-slate-900 px-8 py-10 md:px-12">
            <div className="grid gap-6 lg:grid-cols-[1fr_auto] lg:items-end">
              <div>
                <p className="text-sm uppercase tracking-[0.35em] text-emerald-300/80">
                  Contact Rumusc
                </p>
                <h2 className="mt-4 text-3xl font-semibold text-white">
                  Build a capability baseline leaders can trust.
                </h2>
                <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-400">
                  Start with the built-in framework, or extend it for your sector.
                  Rumusc Insight is structured for guided onboarding, clear scoring,
                  and executive-ready outputs.
                </p>
              </div>
              <Link
                href="/signup"
                className="inline-flex rounded-full bg-emerald-500 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-emerald-400"
              >
                Create account
              </Link>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
