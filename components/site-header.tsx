import Link from "next/link";
import { logoutAction } from "@/app/actions";
import { hasEnvVars } from "@/lib/utils";
import type { Profile } from "@/lib/types";

const navItems = [
  { href: "/dashboard", label: "Dashboard" },
  { href: "/organizations", label: "Organizations" },
  { href: "/assessments/new", label: "Assessments" },
  { href: "/admin/frameworks", label: "Admin" },
];

export function SiteHeader({ profile }: { profile?: Profile }) {
  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-slate-950/85 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-6 py-4">
        <div className="flex items-center gap-6">
          <Link href="/" className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-emerald-500/15 text-sm font-bold text-emerald-300 ring-1 ring-emerald-400/25">
              RI
            </div>
            <div>
              <div className="text-sm font-semibold text-white">
                Rumusc Insight
              </div>
              <div className="text-xs text-slate-400">
                Measure. Improve. Transform.
              </div>
            </div>
          </Link>
          <nav className="hidden items-center gap-5 md:flex">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-sm text-slate-300 transition hover:text-white"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
        <div className="flex items-center gap-3">
          {profile ? (
            <>
              <div className="hidden text-right sm:block">
                <div className="text-sm font-medium text-white">
                  {profile.full_name}
                </div>
                <div className="text-xs text-slate-400">
                  {profile.role.replace("_", " ")}
                </div>
              </div>
              <form action={logoutAction}>
                <button className="rounded-full border border-white/10 px-4 py-2 text-sm text-slate-200 transition hover:border-emerald-400/40 hover:text-white">
                  {hasEnvVars ? "Sign out" : "Exit demo"}
                </button>
              </form>
            </>
          ) : (
            <>
              <Link
                href="/login"
                className="rounded-full border border-white/10 px-4 py-2 text-sm text-slate-200 transition hover:border-emerald-400/40 hover:text-white"
              >
                Log in
              </Link>
              <Link
                href="/signup"
                className="rounded-full bg-emerald-500 px-4 py-2 text-sm font-semibold text-slate-950 transition hover:bg-emerald-400"
              >
                Start assessment
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
