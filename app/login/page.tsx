import Link from "next/link";
import { loginAction } from "@/app/actions";
import { SiteHeader } from "@/components/site-header";

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const params = await searchParams;
  const error = typeof params.error === "string" ? params.error : null;
  const created = params.created === "1";
  const demo = params.demo === "1";

  return (
    <div className="min-h-screen bg-slate-950">
      <SiteHeader />
      <main className="mx-auto flex min-h-[calc(100vh-80px)] max-w-5xl items-center px-6 py-16">
        <div className="grid w-full gap-10 rounded-[36px] border border-slate-800 bg-slate-900 p-8 md:grid-cols-2 md:p-10">
          <div>
            <p className="text-sm uppercase tracking-[0.35em] text-emerald-300/80">
              Log in
            </p>
            <h1 className="mt-4 text-4xl font-semibold text-white">
              Return to your capability workspace.
            </h1>
            <p className="mt-4 text-sm leading-7 text-slate-400">
              Access dashboards, open assessments, reports, and admin controls in
              one place.
            </p>
          </div>
          <form action={loginAction} className="grid gap-5">
            {error ? (
              <div className="rounded-2xl border border-rose-400/20 bg-rose-500/10 px-4 py-3 text-sm text-rose-200">
                {error}
              </div>
            ) : null}
            {created ? (
              <div className="rounded-2xl border border-emerald-400/20 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-200">
                Account created. Sign in to continue.
              </div>
            ) : null}
            {demo ? (
              <div className="rounded-2xl border border-sky-400/20 bg-sky-500/10 px-4 py-3 text-sm text-sky-200">
                Supabase is not configured yet. Signing in sends you to demo mode.
              </div>
            ) : null}
            <label className="grid gap-2 text-sm text-slate-300">
              <span>Email</span>
              <input name="email" type="email" className={fieldClassName} />
            </label>
            <label className="grid gap-2 text-sm text-slate-300">
              <span>Password</span>
              <input name="password" type="password" className={fieldClassName} />
            </label>
            <button className="rounded-full bg-emerald-500 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-emerald-400">
              Continue
            </button>
            <p className="text-sm text-slate-400">
              No account yet?{" "}
              <Link href="/signup" className="text-emerald-300 hover:text-emerald-200">
                Create one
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
