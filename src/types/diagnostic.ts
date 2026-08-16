import { z } from 'zod';

export const DIAGNOSTIC_STEP_IDS = [
  'necessidade',
  'metal',
  'materiaPrima',
  'processo',
  'capacidade',
  'objetivo',
] as const;

export type DiagnosticStepId = (typeof DIAGNOSTIC_STEP_IDS)[number];

export const questionOptionSchema = z.object({
  value: z.string().min(1),
  label: z.string().min(1),
});
export type QuestionOption = z.infer<typeof questionOptionSchema>;

export const questionSchema = z.object({
  id: z.enum(DIAGNOSTIC_STEP_IDS),
  title: z.string().min(1),
  helpText: z.string().optional(),
  multiple: z.boolean(),
  allowUnknown: z.boolean(),
  unknownValue: z.string().min(1),
  options: z.array(questionOptionSchema).min(1),
});
export type Question = z.infer<typeof questionSchema>;

export const diagnosticAnswersSchema = z.object({
  necessidade: z.array(z.string()).default([]),
  metal: z.string().optional(),
  materiaPrima: z.string().optional(),
  processo: z.string().optional(),
  capacidade: z.string().optional(),
  objetivo: z.string().optional(),
});
export type DiagnosticAnswers = z.infer<typeof diagnosticAnswersSchema>;

export const EMPTY_DIAGNOSTIC_ANSWERS: DiagnosticAnswers = {
  necessidade: [],
  metal: undefined,
  materiaPrima: undefined,
  processo: undefined,
  capacidade: undefined,
  objetivo: undefined,
};
