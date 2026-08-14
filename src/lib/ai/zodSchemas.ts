import { z } from 'zod';

export const AiTutorResponseSchema = z.object({
  explanation: z.string().describe('Beginner friendly, structured explanation'),
  keyTakeaways: z.array(z.string()).describe('Short bullet points for revision'),
  conceptMapNodes: z.array(z.object({
    id: z.string(),
    label: z.string(),
    description: z.string().optional(),
    parent: z.string().optional()
  })).optional().describe('Nodes for concept map if relevant'),
  practiceQuestions: z.array(z.object({
    question: z.string(),
    options: z.array(z.string()),
    answer: z.number(),
    explanation: z.string()
  })).optional().describe('Optional practice questions')
});

export type AiTutorResponse = z.infer<typeof AiTutorResponseSchema>;
