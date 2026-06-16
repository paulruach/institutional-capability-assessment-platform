create extension if not exists pgcrypto;

create or replace function public.is_admin()
returns boolean
language sql
stable
as $$
  select coalesce((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin', false);
$$;

create or replace function public.is_consultant()
returns boolean
language sql
stable
as $$
  select coalesce((auth.jwt() -> 'app_metadata' ->> 'role') = 'consultant', false);
$$;

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text,
  email text,
  role text not null default 'organization_user' check (role in ('admin', 'consultant', 'organization_user')),
  created_at timestamptz not null default now()
);

create table if not exists public.organizations (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  sector text,
  country text,
  organization_type text,
  size text,
  created_by uuid references auth.users(id) on delete set null,
  created_at timestamptz not null default now()
);

create table if not exists public.assessment_frameworks (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  description text,
  version text,
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);

create table if not exists public.pillars (
  id uuid primary key default gen_random_uuid(),
  framework_id uuid not null references public.assessment_frameworks(id) on delete cascade,
  name text not null,
  description text,
  weight numeric not null default 1 check (weight > 0),
  sort_order int not null default 1
);

create table if not exists public.questions (
  id uuid primary key default gen_random_uuid(),
  pillar_id uuid not null references public.pillars(id) on delete cascade,
  question_text text not null,
  guidance text,
  score_min int not null default 1,
  score_max int not null default 5,
  sort_order int not null default 1,
  check (score_min <= score_max)
);

create table if not exists public.assessments (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null references public.organizations(id) on delete cascade,
  framework_id uuid not null references public.assessment_frameworks(id) on delete restrict,
  title text,
  status text not null default 'draft' check (status in ('draft', 'submitted')),
  created_by uuid references auth.users(id) on delete set null,
  submitted_at timestamptz,
  created_at timestamptz not null default now()
);

create table if not exists public.assessment_responses (
  id uuid primary key default gen_random_uuid(),
  assessment_id uuid not null references public.assessments(id) on delete cascade,
  question_id uuid not null references public.questions(id) on delete cascade,
  score int not null check (score between 1 and 5),
  evidence text,
  notes text,
  created_at timestamptz not null default now(),
  unique (assessment_id, question_id)
);

create table if not exists public.recommendations (
  id uuid primary key default gen_random_uuid(),
  pillar_id uuid not null references public.pillars(id) on delete cascade,
  maturity_level text not null,
  recommendation text not null,
  priority text not null default 'medium' check (priority in ('low', 'medium', 'high'))
);

create table if not exists public.reports (
  id uuid primary key default gen_random_uuid(),
  assessment_id uuid not null unique references public.assessments(id) on delete cascade,
  executive_summary text,
  overall_score numeric,
  maturity_level text,
  generated_at timestamptz not null default now()
);

create index if not exists organizations_created_by_idx on public.organizations(created_by);
create index if not exists pillars_framework_id_idx on public.pillars(framework_id);
create index if not exists questions_pillar_id_idx on public.questions(pillar_id);
create index if not exists assessments_organization_id_idx on public.assessments(organization_id);
create index if not exists assessments_created_by_idx on public.assessments(created_by);
create index if not exists assessment_responses_assessment_id_idx on public.assessment_responses(assessment_id);
create index if not exists recommendations_pillar_id_idx on public.recommendations(pillar_id);

grant usage on schema public to authenticated;
grant select, insert, update on public.profiles to authenticated;
grant select, insert, update on public.organizations to authenticated;
grant select on public.assessment_frameworks to authenticated;
grant select on public.pillars to authenticated;
grant select on public.questions to authenticated;
grant select, insert, update on public.assessments to authenticated;
grant select, insert, update on public.assessment_responses to authenticated;
grant select on public.recommendations to authenticated;
grant select, insert, update on public.reports to authenticated;

alter table public.profiles enable row level security;
alter table public.organizations enable row level security;
alter table public.assessment_frameworks enable row level security;
alter table public.pillars enable row level security;
alter table public.questions enable row level security;
alter table public.assessments enable row level security;
alter table public.assessment_responses enable row level security;
alter table public.recommendations enable row level security;
alter table public.reports enable row level security;

create policy "profiles_select_own_or_admin" on public.profiles for select using (auth.uid() = id or public.is_admin());
create policy "profiles_update_own_or_admin" on public.profiles for update using (auth.uid() = id or public.is_admin()) with check (auth.uid() = id or public.is_admin());
create policy "profiles_insert_own_or_admin" on public.profiles for insert with check (auth.uid() = id or public.is_admin());

create policy "organizations_select_owned_or_admin" on public.organizations for select using (created_by = auth.uid() or public.is_admin() or public.is_consultant());
create policy "organizations_insert_authenticated" on public.organizations for insert with check (created_by = auth.uid() or public.is_admin());
create policy "organizations_update_owned_or_admin" on public.organizations for update using (created_by = auth.uid() or public.is_admin()) with check (created_by = auth.uid() or public.is_admin());

create policy "frameworks_select_authenticated" on public.assessment_frameworks for select using (auth.role() = 'authenticated');
create policy "frameworks_admin_manage" on public.assessment_frameworks for all using (public.is_admin()) with check (public.is_admin());
create policy "pillars_select_authenticated" on public.pillars for select using (auth.role() = 'authenticated');
create policy "pillars_admin_manage" on public.pillars for all using (public.is_admin()) with check (public.is_admin());
create policy "questions_select_authenticated" on public.questions for select using (auth.role() = 'authenticated');
create policy "questions_admin_manage" on public.questions for all using (public.is_admin()) with check (public.is_admin());

create policy "assessments_select_owned_or_admin" on public.assessments for select using (
  public.is_admin()
  or created_by = auth.uid()
  or exists (select 1 from public.organizations o where o.id = organization_id and o.created_by = auth.uid())
  or public.is_consultant()
);

create policy "assessments_insert_owned_or_admin" on public.assessments for insert with check (
  public.is_admin()
  or created_by = auth.uid()
  or exists (select 1 from public.organizations o where o.id = organization_id and o.created_by = auth.uid())
);

create policy "assessments_update_owned_or_admin" on public.assessments for update using (
  public.is_admin()
  or created_by = auth.uid()
  or exists (select 1 from public.organizations o where o.id = organization_id and o.created_by = auth.uid())
) with check (
  public.is_admin()
  or created_by = auth.uid()
  or exists (select 1 from public.organizations o where o.id = organization_id and o.created_by = auth.uid())
);

create policy "assessment_responses_select_owned_or_admin" on public.assessment_responses for select using (
  public.is_admin()
  or exists (
    select 1
    from public.assessments a
    join public.organizations o on o.id = a.organization_id
    where a.id = assessment_id
      and (a.created_by = auth.uid() or o.created_by = auth.uid() or public.is_consultant())
  )
);

create policy "assessment_responses_insert_owned_or_admin" on public.assessment_responses for insert with check (
  public.is_admin()
  or exists (
    select 1
    from public.assessments a
    join public.organizations o on o.id = a.organization_id
    where a.id = assessment_id
      and (a.created_by = auth.uid() or o.created_by = auth.uid())
  )
);

create policy "assessment_responses_update_owned_or_admin" on public.assessment_responses for update using (
  public.is_admin()
  or exists (
    select 1
    from public.assessments a
    join public.organizations o on o.id = a.organization_id
    where a.id = assessment_id
      and (a.created_by = auth.uid() or o.created_by = auth.uid())
  )
) with check (
  public.is_admin()
  or exists (
    select 1
    from public.assessments a
    join public.organizations o on o.id = a.organization_id
    where a.id = assessment_id
      and (a.created_by = auth.uid() or o.created_by = auth.uid())
  )
);

create policy "recommendations_select_authenticated" on public.recommendations for select using (auth.role() = 'authenticated');
create policy "recommendations_admin_manage" on public.recommendations for all using (public.is_admin()) with check (public.is_admin());

create policy "reports_select_owned_or_admin" on public.reports for select using (
  public.is_admin()
  or exists (
    select 1
    from public.assessments a
    join public.organizations o on o.id = a.organization_id
    where a.id = assessment_id
      and (a.created_by = auth.uid() or o.created_by = auth.uid() or public.is_consultant())
  )
);

create policy "reports_insert_owned_or_admin" on public.reports for insert with check (
  public.is_admin()
  or exists (
    select 1
    from public.assessments a
    join public.organizations o on o.id = a.organization_id
    where a.id = assessment_id
      and (a.created_by = auth.uid() or o.created_by = auth.uid())
  )
);

create policy "reports_update_owned_or_admin" on public.reports for update using (
  public.is_admin()
  or exists (
    select 1
    from public.assessments a
    join public.organizations o on o.id = a.organization_id
    where a.id = assessment_id
      and (a.created_by = auth.uid() or o.created_by = auth.uid())
  )
) with check (
  public.is_admin()
  or exists (
    select 1
    from public.assessments a
    join public.organizations o on o.id = a.organization_id
    where a.id = assessment_id
      and (a.created_by = auth.uid() or o.created_by = auth.uid())
  )
);

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, full_name, email, role)
  values (
    new.id,
    coalesce(new.raw_user_meta_data ->> 'full_name', split_part(new.email, '@', 1)),
    new.email,
    coalesce(new.raw_app_meta_data ->> 'role', 'organization_user')
  )
  on conflict (id) do update
    set full_name = excluded.full_name,
        email = excluded.email,
        role = excluded.role;

  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created after insert on auth.users for each row execute procedure public.handle_new_user();
