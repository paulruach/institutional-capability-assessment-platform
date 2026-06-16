import Link from "next/link";
import { signupAction } from "@/app/actions";
import { SiteHeader } from "@/components/site-header";

export default async function SignupPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const params = await searchParams;
  const error = typeof params.error === "string" ? params.error : null;

  return (
    <div className="min-h-screen bg-slate-950">
      <SiteHeader />
      <main className="mx-auto flex min-h-[calc(100vh-80px)] max-w-5xl items-center px-6 py-16">
        <div className="grid w-full gap-10 rounded-[36px] border border-slate-800 bg-slate-900 p-8 md:grid-cols-2 md:p-10">
          <div>
            <p className="text-sm uppercase tracking-[0.35em] text-emerald-300/80">
              Start assessment
            </p>
            <h1 className="mt-4 text-4xl font-semibold text-white">
              Set up Rumusc Insight for your institution.
            </h1>
            <p className="mt-4 text-sm leading-7 text-slate-400">
              Create an account, configure your organization, and launch your first
              capability assessment in minutes.
            </p>
          </div>
          <form action={signupAction} className="grid gap-5">
            {error ? (
              <div className="rounded-2xl border border-rose-400/20 bg-rose-500/10 px-4 py-3 text-sm text-rose-200">
                {error}
              </div>
            ) : null}
            <label className="grid gap-2 text-sm text-slate-300">
              <span>Full name</span>
              <input name="fullName" className={fieldClassName} />
            </label>
            <label className="grid gap-2 text-sm text-slate-300">
              <span>Work email</span>
              <input name="email" type="email" className={fieldClassName} />
            </label>
            <label className="grid gap-2 text-sm text-slate-300">
              <span>Password</span>
              <input name="password" type="password" className={fieldClassName} />
            </label>
            <button className="rounded-full bg-emerald-500 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-emerald-400">
              Create account
            </button>
            <p className="text-sm text-slate-400">
              Already have an account?{" "}
              <Link href="/login" className="text-emerald-300 hover:text-emerald-200">
                Log in
              </Link>
            </p>
          </form>
        </div>
      </main>
    </div>
  );
}

const fieldClassName =
  "w-full rounded-2xl border border-slate-700 bg-slate-950 px-4 py-3 text-sm text-white outline-none transition focus:border-emerald-400";
