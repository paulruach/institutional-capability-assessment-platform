import { z } from "zod";

export const loginSchema = z.object({
  email: z.string().email("Enter a valid work email."),
  password: z.string().min(8, "Password must be at least 8 characters."),
});

export const signupSchema = loginSchema.extend({
  fullName: z.string().min(2, "Enter the user's full name."),
});

export const organizationSchema = z.object({
  name: z.string().min(2, "Organization name is required."),
  sector: z.string().min(2, "Sector is required."),
  country: z.string().min(2, "Country is required."),
  organization_type: z.string().min(2, "Organization type is required."),
  size: z.string().min(2, "Organization size is required."),
});

export const newAssessmentSchema = z.object({
  organizationId: z.string().min(1, "Choose an organization."),
  frameworkId: z.string().min(1, "Choose a framework."),
  title: z.string().min(3, "Assessment title is required."),
});

export const responseSchema = z.object({
  questionId: z.string(),
  score: z.number().int().min(1).max(5),
  evidence: z.string().max(500).optional(),
  notes: z.string().max(500).optional(),
});

export const assessmentSubmissionSchema = z.object({
  assessmentId: z.string(),
  responses: z.array(responseSchema).min(1),
  submit: z.boolean().default(false),
});
