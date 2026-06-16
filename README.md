# Rumusc Insight

Rumusc Insight is an institutional capability assessment platform for universities, public agencies, SMEs, and innovation organizations. It helps teams assess readiness across digital transformation, innovation, governance, people, service delivery, AI, and data maturity, then converts results into an executive-ready roadmap.

## Stack

- Next.js App Router
- TypeScript
- Tailwind CSS
- shadcn/ui primitives
- Supabase Auth with SSR cookie clients
- Supabase Postgres with Row Level Security
- Recharts
- React Hook Form + Zod

## What is included

- Premium landing page at `/`
- Auth pages at `/login` and `/signup`
- Dashboard at `/dashboard`
- Organizations at `/organizations`, `/organizations/new`, `/organizations/[id]`
- Assessments at `/assessments/new`, `/assessments/[id]`, `/assessments/[id]/results`
- Printable report view at `/assessments/[id]/report`
- Admin review pages at `/admin/frameworks`, `/admin/questions`, `/admin/recommendations`
- SQL migration at [supabase/migrations/20260612160000_init_rumusc_insight.sql](/C:/Users/ruach/Documents/Rumusc%20Insight/supabase/migrations/20260612160000_init_rumusc_insight.sql)
- Seed file at [supabase/seed.sql](/C:/Users/ruach/Documents/Rumusc%20Insight/supabase/seed.sql)
- Milestone checklist at [MILESTONES.md](/C:/Users/ruach/Documents/Rumusc%20Insight/MILESTONES.md)

## Local setup

1. Install dependencies:

```bash
npm install
```

2. Copy `.env.example` to `.env.local`.

3. Add your Supabase settings:

```env
NEXT_PUBLIC_SUPABASE_URL=your-project-url
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=your-publishable-key
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

4. Run the app:

```bash
npm run dev
```

5. Open [http://localhost:3000](http://localhost:3000).

## Demo mode

If Supabase environment variables are not configured, the app still runs in demo mode using built-in sample data. This is useful for UI review, local exploration, and stakeholder walkthroughs before backend setup is complete.

## Supabase setup

1. Create a Supabase project.
2. Apply the migration in [supabase/migrations/20260612160000_init_rumusc_insight.sql](/C:/Users/ruach/Documents/Rumusc%20Insight/supabase/migrations/20260612160000_init_rumusc_insight.sql).
3. Run the seed script in [supabase/seed.sql](/C:/Users/ruach/Documents/Rumusc%20Insight/supabase/seed.sql).
4. In Supabase Auth, enable Email auth.
5. Add your local redirect URL for email confirmation:

```text
http://localhost:3000/auth/confirm
```

6. If you want admin access, set the user role in `raw_app_meta_data` to `admin`.

## Notes

- The app uses the current Supabase SSR cookie client pattern with `@supabase/ssr` and `proxy.ts`.
- RLS policies are designed so users can manage their own data, while admins can access all records.
- Consultant access is stubbed via role detection and is ready for a future assignment table.
- PDF export currently uses browser print from the report page, which satisfies the first-pass export requirement.

## Verification commands

```bash
npm run lint
npm run build
```
