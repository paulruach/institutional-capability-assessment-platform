insert into public.assessment_frameworks (id, name, description, version, is_active)
values
  (
    'framework-rumusc-v1',
    'Rumusc Institutional Capability Framework',
    'A practical readiness framework for institutions improving digital, governance, people, AI, and data capability.',
    'v1',
    true
  )
on conflict (id) do update
set
  name = excluded.name,
  description = excluded.description,
  version = excluded.version,
  is_active = excluded.is_active;

insert into public.pillars (id, framework_id, name, description, weight, sort_order)
values
  ('pillar-digital', 'framework-rumusc-v1', 'Digital Transformation', 'Measures digital strategy, systems enablement, and process modernization.', 1, 1),
  ('pillar-innovation', 'framework-rumusc-v1', 'Innovation Capability', 'Measures experimentation discipline, portfolio management, and delivery of new value.', 1, 2),
  ('pillar-governance', 'framework-rumusc-v1', 'Governance & Risk', 'Measures decision quality, accountability, and institutional risk controls.', 1, 3),
  ('pillar-human-capital', 'framework-rumusc-v1', 'Human Capital & Skills', 'Measures workforce capability, leadership alignment, and upskilling capacity.', 1, 4),
  ('pillar-service-delivery', 'framework-rumusc-v1', 'Service Delivery', 'Measures customer-centric execution, operational consistency, and service quality.', 1, 5),
  ('pillar-ai', 'framework-rumusc-v1', 'AI Readiness', 'Measures AI policy, governance, use-case readiness, and implementation capability.', 1, 6),
  ('pillar-data', 'framework-rumusc-v1', 'Data Maturity', 'Measures data quality, access, stewardship, and evidence-driven decision making.', 1, 7)
on conflict (id) do update
set
  framework_id = excluded.framework_id,
  name = excluded.name,
  description = excluded.description,
  weight = excluded.weight,
  sort_order = excluded.sort_order;

insert into public.questions (id, pillar_id, question_text, guidance, score_min, score_max, sort_order)
values
  ('pillar-digital-question-1', 'pillar-digital', 'Digital Transformation: The organization has a documented strategy and accountable leadership for this capability.', 'Score 1 when capability is informal or absent. Score 5 when capability is repeatable, measured, and continuously improved.', 1, 5, 1),
  ('pillar-digital-question-2', 'pillar-digital', 'Digital Transformation: Core workflows are consistently supported by the right processes and tools.', 'Score 1 when capability is informal or absent. Score 5 when capability is repeatable, measured, and continuously improved.', 1, 5, 2),
  ('pillar-digital-question-3', 'pillar-digital', 'Digital Transformation: Staff have the skills, training, and support required to perform effectively.', 'Score 1 when capability is informal or absent. Score 5 when capability is repeatable, measured, and continuously improved.', 1, 5, 3),
  ('pillar-digital-question-4', 'pillar-digital', 'Digital Transformation: Performance is measured with meaningful metrics and reviewed routinely.', 'Score 1 when capability is informal or absent. Score 5 when capability is repeatable, measured, and continuously improved.', 1, 5, 4),
  ('pillar-digital-question-5', 'pillar-digital', 'Digital Transformation: Improvement initiatives are funded, prioritized, and executed with discipline.', 'Score 1 when capability is informal or absent. Score 5 when capability is repeatable, measured, and continuously improved.', 1, 5, 5),
  ('pillar-innovation-question-1', 'pillar-innovation', 'Innovation Capability: The organization has a documented strategy and accountable leadership for this capability.', 'Score 1 when capability is informal or absent. Score 5 when capability is repeatable, measured, and continuously improved.', 1, 5, 1),
  ('pillar-innovation-question-2', 'pillar-innovation', 'Innovation Capability: Core workflows are consistently supported by the right processes and tools.', 'Score 1 when capability is informal or absent. Score 5 when capability is repeatable, measured, and continuously improved.', 1, 5, 2),
  ('pillar-innovation-question-3', 'pillar-innovation', 'Innovation Capability: Staff have the skills, training, and support required to perform effectively.', 'Score 1 when capability is informal or absent. Score 5 when capability is repeatable, measured, and continuously improved.', 1, 5, 3),
  ('pillar-innovation-question-4', 'pillar-innovation', 'Innovation Capability: Performance is measured with meaningful metrics and reviewed routinely.', 'Score 1 when capability is informal or absent. Score 5 when capability is repeatable, measured, and continuously improved.', 1, 5, 4),
  ('pillar-innovation-question-5', 'pillar-innovation', 'Innovation Capability: Improvement initiatives are funded, prioritized, and executed with discipline.', 'Score 1 when capability is informal or absent. Score 5 when capability is repeatable, measured, and continuously improved.', 1, 5, 5),
  ('pillar-governance-question-1', 'pillar-governance', 'Governance & Risk: The organization has a documented strategy and accountable leadership for this capability.', 'Score 1 when capability is informal or absent. Score 5 when capability is repeatable, measured, and continuously improved.', 1, 5, 1),
  ('pillar-governance-question-2', 'pillar-governance', 'Governance & Risk: Core workflows are consistently supported by the right processes and tools.', 'Score 1 when capability is informal or absent. Score 5 when capability is repeatable, measured, and continuously improved.', 1, 5, 2),
  ('pillar-governance-question-3', 'pillar-governance', 'Governance & Risk: Staff have the skills, training, and support required to perform effectively.', 'Score 1 when capability is informal or absent. Score 5 when capability is repeatable, measured, and continuously improved.', 1, 5, 3),
  ('pillar-governance-question-4', 'pillar-governance', 'Governance & Risk: Performance is measured with meaningful metrics and reviewed routinely.', 'Score 1 when capability is informal or absent. Score 5 when capability is repeatable, measured, and continuously improved.', 1, 5, 4),
  ('pillar-governance-question-5', 'pillar-governance', 'Governance & Risk: Improvement initiatives are funded, prioritized, and executed with discipline.', 'Score 1 when capability is informal or absent. Score 5 when capability is repeatable, measured, and continuously improved.', 1, 5, 5),
  ('pillar-human-capital-question-1', 'pillar-human-capital', 'Human Capital & Skills: The organization has a documented strategy and accountable leadership for this capability.', 'Score 1 when capability is informal or absent. Score 5 when capability is repeatable, measured, and continuously improved.', 1, 5, 1),
  ('pillar-human-capital-question-2', 'pillar-human-capital', 'Human Capital & Skills: Core workflows are consistently supported by the right processes and tools.', 'Score 1 when capability is informal or absent. Score 5 when capability is repeatable, measured, and continuously improved.', 1, 5, 2),
  ('pillar-human-capital-question-3', 'pillar-human-capital', 'Human Capital & Skills: Staff have the skills, training, and support required to perform effectively.', 'Score 1 when capability is informal or absent. Score 5 when capability is repeatable, measured, and continuously improved.', 1, 5, 3),
  ('pillar-human-capital-question-4', 'pillar-human-capital', 'Human Capital & Skills: Performance is measured with meaningful metrics and reviewed routinely.', 'Score 1 when capability is informal or absent. Score 5 when capability is repeatable, measured, and continuously improved.', 1, 5, 4),
  ('pillar-human-capital-question-5', 'pillar-human-capital', 'Human Capital & Skills: Improvement initiatives are funded, prioritized, and executed with discipline.', 'Score 1 when capability is informal or absent. Score 5 when capability is repeatable, measured, and continuously improved.', 1, 5, 5),
  ('pillar-service-delivery-question-1', 'pillar-service-delivery', 'Service Delivery: The organization has a documented strategy and accountable leadership for this capability.', 'Score 1 when capability is informal or absent. Score 5 when capability is repeatable, measured, and continuously improved.', 1, 5, 1),
  ('pillar-service-delivery-question-2', 'pillar-service-delivery', 'Service Delivery: Core workflows are consistently supported by the right processes and tools.', 'Score 1 when capability is informal or absent. Score 5 when capability is repeatable, measured, and continuously improved.', 1, 5, 2),
  ('pillar-service-delivery-question-3', 'pillar-service-delivery', 'Service Delivery: Staff have the skills, training, and support required to perform effectively.', 'Score 1 when capability is informal or absent. Score 5 when capability is repeatable, measured, and continuously improved.', 1, 5, 3),
  ('pillar-service-delivery-question-4', 'pillar-service-delivery', 'Service Delivery: Performance is measured with meaningful metrics and reviewed routinely.', 'Score 1 when capability is informal or absent. Score 5 when capability is repeatable, measured, and continuously improved.', 1, 5, 4),
  ('pillar-service-delivery-question-5', 'pillar-service-delivery', 'Service Delivery: Improvement initiatives are funded, prioritized, and executed with discipline.', 'Score 1 when capability is informal or absent. Score 5 when capability is repeatable, measured, and continuously improved.', 1, 5, 5),
  ('pillar-ai-question-1', 'pillar-ai', 'AI Readiness: The organization has a documented strategy and accountable leadership for this capability.', 'Score 1 when capability is informal or absent. Score 5 when capability is repeatable, measured, and continuously improved.', 1, 5, 1),
  ('pillar-ai-question-2', 'pillar-ai', 'AI Readiness: Core workflows are consistently supported by the right processes and tools.', 'Score 1 when capability is informal or absent. Score 5 when capability is repeatable, measured, and continuously improved.', 1, 5, 2),
  ('pillar-ai-question-3', 'pillar-ai', 'AI Readiness: Staff have the skills, training, and support required to perform effectively.', 'Score 1 when capability is informal or absent. Score 5 when capability is repeatable, measured, and continuously improved.', 1, 5, 3),
  ('pillar-ai-question-4', 'pillar-ai', 'AI Readiness: Performance is measured with meaningful metrics and reviewed routinely.', 'Score 1 when capability is informal or absent. Score 5 when capability is repeatable, measured, and continuously improved.', 1, 5, 4),
  ('pillar-ai-question-5', 'pillar-ai', 'AI Readiness: Improvement initiatives are funded, prioritized, and executed with discipline.', 'Score 1 when capability is informal or absent. Score 5 when capability is repeatable, measured, and continuously improved.', 1, 5, 5),
  ('pillar-data-question-1', 'pillar-data', 'Data Maturity: The organization has a documented strategy and accountable leadership for this capability.', 'Score 1 when capability is informal or absent. Score 5 when capability is repeatable, measured, and continuously improved.', 1, 5, 1),
  ('pillar-data-question-2', 'pillar-data', 'Data Maturity: Core workflows are consistently supported by the right processes and tools.', 'Score 1 when capability is informal or absent. Score 5 when capability is repeatable, measured, and continuously improved.', 1, 5, 2),
  ('pillar-data-question-3', 'pillar-data', 'Data Maturity: Staff have the skills, training, and support required to perform effectively.', 'Score 1 when capability is informal or absent. Score 5 when capability is repeatable, measured, and continuously improved.', 1, 5, 3),
  ('pillar-data-question-4', 'pillar-data', 'Data Maturity: Performance is measured with meaningful metrics and reviewed routinely.', 'Score 1 when capability is informal or absent. Score 5 when capability is repeatable, measured, and continuously improved.', 1, 5, 4),
  ('pillar-data-question-5', 'pillar-data', 'Data Maturity: Improvement initiatives are funded, prioritized, and executed with discipline.', 'Score 1 when capability is informal or absent. Score 5 when capability is repeatable, measured, and continuously improved.', 1, 5, 5)
on conflict (id) do update
set
  pillar_id = excluded.pillar_id,
  question_text = excluded.question_text,
  guidance = excluded.guidance,
  score_min = excluded.score_min,
  score_max = excluded.score_max,
  sort_order = excluded.sort_order;

insert into public.recommendations (id, pillar_id, maturity_level, recommendation, priority)
values
  ('pillar-digital-initial', 'pillar-digital', 'Initial', 'Establish governance, clarify outcomes, and fund first-step interventions before expanding scope.', 'high'),
  ('pillar-digital-basic', 'pillar-digital', 'Basic', 'Create a named owner, baseline current-state maturity, and define a 90-day improvement plan with weekly checkpoints.', 'high'),
  ('pillar-digital-developing', 'pillar-digital', 'Developing', 'Standardize operating routines, publish performance metrics, and close capability gaps with targeted enablement.', 'medium'),
  ('pillar-digital-advanced', 'pillar-digital', 'Advanced', 'Scale what works, automate repeatable controls, and benchmark externally to sustain momentum.', 'low'),
  ('pillar-digital-transformational', 'pillar-digital', 'Transformational', 'Codify best practice, create lighthouse case studies, and reinvest efficiency gains into new strategic bets.', 'low'),
  ('pillar-innovation-initial', 'pillar-innovation', 'Initial', 'Establish governance, clarify outcomes, and fund first-step interventions before expanding scope.', 'high'),
  ('pillar-innovation-basic', 'pillar-innovation', 'Basic', 'Create a named owner, baseline current-state maturity, and define a 90-day improvement plan with weekly checkpoints.', 'high'),
  ('pillar-innovation-developing', 'pillar-innovation', 'Developing', 'Standardize operating routines, publish performance metrics, and close capability gaps with targeted enablement.', 'medium'),
  ('pillar-innovation-advanced', 'pillar-innovation', 'Advanced', 'Scale what works, automate repeatable controls, and benchmark externally to sustain momentum.', 'low'),
  ('pillar-innovation-transformational', 'pillar-innovation', 'Transformational', 'Codify best practice, create lighthouse case studies, and reinvest efficiency gains into new strategic bets.', 'low'),
  ('pillar-governance-initial', 'pillar-governance', 'Initial', 'Establish governance, clarify outcomes, and fund first-step interventions before expanding scope.', 'high'),
  ('pillar-governance-basic', 'pillar-governance', 'Basic', 'Create a named owner, baseline current-state maturity, and define a 90-day improvement plan with weekly checkpoints.', 'high'),
  ('pillar-governance-developing', 'pillar-governance', 'Developing', 'Standardize operating routines, publish performance metrics, and close capability gaps with targeted enablement.', 'medium'),
  ('pillar-governance-advanced', 'pillar-governance', 'Advanced', 'Scale what works, automate repeatable controls, and benchmark externally to sustain momentum.', 'low'),
  ('pillar-governance-transformational', 'pillar-governance', 'Transformational', 'Codify best practice, create lighthouse case studies, and reinvest efficiency gains into new strategic bets.', 'low'),
  ('pillar-human-capital-initial', 'pillar-human-capital', 'Initial', 'Establish governance, clarify outcomes, and fund first-step interventions before expanding scope.', 'high'),
  ('pillar-human-capital-basic', 'pillar-human-capital', 'Basic', 'Create a named owner, baseline current-state maturity, and define a 90-day improvement plan with weekly checkpoints.', 'high'),
  ('pillar-human-capital-developing', 'pillar-human-capital', 'Developing', 'Standardize operating routines, publish performance metrics, and close capability gaps with targeted enablement.', 'medium'),
  ('pillar-human-capital-advanced', 'pillar-human-capital', 'Advanced', 'Scale what works, automate repeatable controls, and benchmark externally to sustain momentum.', 'low'),
  ('pillar-human-capital-transformational', 'pillar-human-capital', 'Transformational', 'Codify best practice, create lighthouse case studies, and reinvest efficiency gains into new strategic bets.', 'low'),
  ('pillar-service-delivery-initial', 'pillar-service-delivery', 'Initial', 'Establish governance, clarify outcomes, and fund first-step interventions before expanding scope.', 'high'),
  ('pillar-service-delivery-basic', 'pillar-service-delivery', 'Basic', 'Create a named owner, baseline current-state maturity, and define a 90-day improvement plan with weekly checkpoints.', 'high'),
  ('pillar-service-delivery-developing', 'pillar-service-delivery', 'Developing', 'Standardize operating routines, publish performance metrics, and close capability gaps with targeted enablement.', 'medium'),
  ('pillar-service-delivery-advanced', 'pillar-service-delivery', 'Advanced', 'Scale what works, automate repeatable controls, and benchmark externally to sustain momentum.', 'low'),
  ('pillar-service-delivery-transformational', 'pillar-service-delivery', 'Transformational', 'Codify best practice, create lighthouse case studies, and reinvest efficiency gains into new strategic bets.', 'low'),
  ('pillar-ai-initial', 'pillar-ai', 'Initial', 'Establish governance, clarify outcomes, and fund first-step interventions before expanding scope.', 'high'),
  ('pillar-ai-basic', 'pillar-ai', 'Basic', 'Create a named owner, baseline current-state maturity, and define a 90-day improvement plan with weekly checkpoints.', 'high'),
  ('pillar-ai-developing', 'pillar-ai', 'Developing', 'Standardize operating routines, publish performance metrics, and close capability gaps with targeted enablement.', 'medium'),
  ('pillar-ai-advanced', 'pillar-ai', 'Advanced', 'Scale what works, automate repeatable controls, and benchmark externally to sustain momentum.', 'low'),
  ('pillar-ai-transformational', 'pillar-ai', 'Transformational', 'Codify best practice, create lighthouse case studies, and reinvest efficiency gains into new strategic bets.', 'low'),
  ('pillar-data-initial', 'pillar-data', 'Initial', 'Establish governance, clarify outcomes, and fund first-step interventions before expanding scope.', 'high'),
  ('pillar-data-basic', 'pillar-data', 'Basic', 'Create a named owner, baseline current-state maturity, and define a 90-day improvement plan with weekly checkpoints.', 'high'),
  ('pillar-data-developing', 'pillar-data', 'Developing', 'Standardize operating routines, publish performance metrics, and close capability gaps with targeted enablement.', 'medium'),
  ('pillar-data-advanced', 'pillar-data', 'Advanced', 'Scale what works, automate repeatable controls, and benchmark externally to sustain momentum.', 'low'),
  ('pillar-data-transformational', 'pillar-data', 'Transformational', 'Codify best practice, create lighthouse case studies, and reinvest efficiency gains into new strategic bets.', 'low')
on conflict (id) do update
set
  pillar_id = excluded.pillar_id,
  maturity_level = excluded.maturity_level,
  recommendation = excluded.recommendation,
  priority = excluded.priority;

insert into public.organizations (
  id,
  name,
  sector,
  country,
  organization_type,
  size,
  created_by
)
values (
  'org-kisumu-innovation',
  'Kisumu Innovation & Services Agency',
  'Public Sector',
  'Kenya',
  'Government Agency',
  '251-500 employees',
  null
)
on conflict (id) do update
set
  name = excluded.name,
  sector = excluded.sector,
  country = excluded.country,
  organization_type = excluded.organization_type,
  size = excluded.size;

insert into public.assessments (
  id,
  organization_id,
  framework_id,
  title,
  status,
  created_by,
  submitted_at
)
values (
  'assessment-kisumu-q2',
  'org-kisumu-innovation',
  'framework-rumusc-v1',
  'Institutional Capability Review - Q2 2026',
  'submitted',
  null,
  now()
)
on conflict (id) do update
set
  organization_id = excluded.organization_id,
  framework_id = excluded.framework_id,
  title = excluded.title,
  status = excluded.status,
  submitted_at = excluded.submitted_at;

insert into public.assessment_responses (assessment_id, question_id, score, evidence, notes)
values
  ('assessment-kisumu-q2', 'pillar-digital-question-1', 4, 'Document review, leadership interviews, and process walkthroughs.', 'Demo seed response.'),
  ('assessment-kisumu-q2', 'pillar-digital-question-2', 3, 'Document review, leadership interviews, and process walkthroughs.', 'Demo seed response.'),
  ('assessment-kisumu-q2', 'pillar-digital-question-3', 3, 'Document review, leadership interviews, and process walkthroughs.', 'Demo seed response.'),
  ('assessment-kisumu-q2', 'pillar-digital-question-4', 4, 'Document review, leadership interviews, and process walkthroughs.', 'Demo seed response.'),
  ('assessment-kisumu-q2', 'pillar-digital-question-5', 3, 'Document review, leadership interviews, and process walkthroughs.', 'Demo seed response.')
on conflict (assessment_id, question_id) do update
set
  score = excluded.score,
  evidence = excluded.evidence,
  notes = excluded.notes;

insert into public.reports (id, assessment_id, executive_summary, overall_score, maturity_level)
values (
  'report-kisumu-q2',
  'assessment-kisumu-q2',
  'The organization shows strong governance and service-delivery foundations, with the clearest opportunity in AI readiness and enterprise data discipline. The next 90 days should focus on governance-owned AI policy, a prioritized data quality backlog, and measurable cross-functional enablement.',
  3.3,
  'Developing'
)
on conflict (id) do update
set
  assessment_id = excluded.assessment_id,
  executive_summary = excluded.executive_summary,
  overall_score = excluded.overall_score,
  maturity_level = excluded.maturity_level;

insert into public.assessment_responses (assessment_id, question_id, score, evidence, notes)
values
  ('assessment-kisumu-q2', 'pillar-innovation-question-1', 3, 'Document review, leadership interviews, and process walkthroughs.', 'Demo seed response.'),
  ('assessment-kisumu-q2', 'pillar-innovation-question-2', 3, 'Document review, leadership interviews, and process walkthroughs.', 'Demo seed response.'),
  ('assessment-kisumu-q2', 'pillar-innovation-question-3', 4, 'Document review, leadership interviews, and process walkthroughs.', 'Demo seed response.'),
  ('assessment-kisumu-q2', 'pillar-innovation-question-4', 3, 'Document review, leadership interviews, and process walkthroughs.', 'Demo seed response.'),
  ('assessment-kisumu-q2', 'pillar-innovation-question-5', 3, 'Document review, leadership interviews, and process walkthroughs.', 'Demo seed response.'),
  ('assessment-kisumu-q2', 'pillar-governance-question-1', 4, 'Document review, leadership interviews, and process walkthroughs.', 'Demo seed response.'),
  ('assessment-kisumu-q2', 'pillar-governance-question-2', 4, 'Document review, leadership interviews, and process walkthroughs.', 'Demo seed response.'),
  ('assessment-kisumu-q2', 'pillar-governance-question-3', 3, 'Document review, leadership interviews, and process walkthroughs.', 'Demo seed response.'),
  ('assessment-kisumu-q2', 'pillar-governance-question-4', 4, 'Document review, leadership interviews, and process walkthroughs.', 'Demo seed response.'),
  ('assessment-kisumu-q2', 'pillar-governance-question-5', 4, 'Document review, leadership interviews, and process walkthroughs.', 'Demo seed response.'),
  ('assessment-kisumu-q2', 'pillar-human-capital-question-1', 3, 'Document review, leadership interviews, and process walkthroughs.', 'Demo seed response.'),
  ('assessment-kisumu-q2', 'pillar-human-capital-question-2', 3, 'Document review, leadership interviews, and process walkthroughs.', 'Demo seed response.'),
  ('assessment-kisumu-q2', 'pillar-human-capital-question-3', 3, 'Document review, leadership interviews, and process walkthroughs.', 'Demo seed response.'),
  ('assessment-kisumu-q2', 'pillar-human-capital-question-4', 4, 'Document review, leadership interviews, and process walkthroughs.', 'Demo seed response.'),
  ('assessment-kisumu-q2', 'pillar-human-capital-question-5', 3, 'Document review, leadership interviews, and process walkthroughs.', 'Demo seed response.'),
  ('assessment-kisumu-q2', 'pillar-service-delivery-question-1', 4, 'Document review, leadership interviews, and process walkthroughs.', 'Demo seed response.'),
  ('assessment-kisumu-q2', 'pillar-service-delivery-question-2', 4, 'Document review, leadership interviews, and process walkthroughs.', 'Demo seed response.'),
  ('assessment-kisumu-q2', 'pillar-service-delivery-question-3', 3, 'Document review, leadership interviews, and process walkthroughs.', 'Demo seed response.'),
  ('assessment-kisumu-q2', 'pillar-service-delivery-question-4', 4, 'Document review, leadership interviews, and process walkthroughs.', 'Demo seed response.'),
  ('assessment-kisumu-q2', 'pillar-service-delivery-question-5', 4, 'Document review, leadership interviews, and process walkthroughs.', 'Demo seed response.'),
  ('assessment-kisumu-q2', 'pillar-ai-question-1', 3, 'Document review, leadership interviews, and process walkthroughs.', 'Demo seed response.'),
  ('assessment-kisumu-q2', 'pillar-ai-question-2', 2, 'Document review, leadership interviews, and process walkthroughs.', 'Demo seed response.'),
  ('assessment-kisumu-q2', 'pillar-ai-question-3', 3, 'Document review, leadership interviews, and process walkthroughs.', 'Demo seed response.'),
  ('assessment-kisumu-q2', 'pillar-ai-question-4', 2, 'Document review, leadership interviews, and process walkthroughs.', 'Demo seed response.'),
  ('assessment-kisumu-q2', 'pillar-ai-question-5', 2, 'Document review, leadership interviews, and process walkthroughs.', 'Demo seed response.'),
  ('assessment-kisumu-q2', 'pillar-data-question-1', 3, 'Document review, leadership interviews, and process walkthroughs.', 'Demo seed response.'),
  ('assessment-kisumu-q2', 'pillar-data-question-2', 3, 'Document review, leadership interviews, and process walkthroughs.', 'Demo seed response.'),
  ('assessment-kisumu-q2', 'pillar-data-question-3', 3, 'Document review, leadership interviews, and process walkthroughs.', 'Demo seed response.'),
  ('assessment-kisumu-q2', 'pillar-data-question-4', 4, 'Document review, leadership interviews, and process walkthroughs.', 'Demo seed response.'),
  ('assessment-kisumu-q2', 'pillar-data-question-5', 3, 'Document review, leadership interviews, and process walkthroughs.', 'Demo seed response.')
on conflict (assessment_id, question_id) do update
set
  score = excluded.score,
  evidence = excluded.evidence,
  notes = excluded.notes;
