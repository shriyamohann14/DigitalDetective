import { z } from 'zod';

export const submitAnswerSchema = z.object({
  params: z.object({
    id: z.string().uuid('Invalid Case ID format'),
  }),
  body: z.object({
    answers: z.array(
      z.object({
        targetField: z.enum(['metadata', 'source', 'manipulation_type', 'multiple_choice'], {
          errorMap: () => ({ message: 'Invalid investigation target field type' }),
        }),
        submittedValue: z.string().min(1, 'Answer submission cannot be blank'),
      })
    ).min(1, 'At least one investigative answer must be submitted'),
  }),
});

export const caseIdParamSchema = z.object({
  params: z.object({
    id: z.string().uuid('Invalid Case ID format'),
  }),
});