'use server';
/**
 * @fileOverview AI-powered study session scheduler that prioritizes to-dos and schedules tasks.
 *
 * - scheduleStudySession - A function that schedules study sessions with AI assistance.
 * - ScheduleStudySessionInput - The input type for the scheduleStudySession function.
 * - ScheduleStudySessionOutput - The return type for the scheduleStudySession function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ScheduleStudySessionInputSchema = z.object({
  todos: z.array(z.string()).describe('List of to-do items with deadlines.'),
  pastSessions: z
    .string()
    .describe(
      'Summary of past study sessions, including performance and topics needing focus.'
    ),
  availableTimeSlots: z
    .array(z.string())
    .describe(
      'Available time slots in the calendar, formatted as start and end times (e.g., 2024-04-29T14:00-15:00).'
    ),
});
export type ScheduleStudySessionInput = z.infer<typeof ScheduleStudySessionInputSchema>;

const ScheduleStudySessionOutputSchema = z.object({
  scheduledTasks: z
    .array(z.string())
    .describe('List of scheduled tasks with assigned time slots.'),
  prioritizedTodos: z.array(z.string()).describe('List of to-do items, prioritized by AI.'),
});
export type ScheduleStudySessionOutput = z.infer<typeof ScheduleStudySessionOutputSchema>;

export async function scheduleStudySession(
  input: ScheduleStudySessionInput
): Promise<ScheduleStudySessionOutput> {
  return scheduleStudySessionFlow(input);
}

const prompt = ai.definePrompt({
  name: 'scheduleStudySessionPrompt',
  input: {schema: ScheduleStudySessionInputSchema},
  output: {schema: ScheduleStudySessionOutputSchema},
  prompt: `You are an AI assistant that helps students schedule study sessions effectively.

Given the following to-do list with deadlines: {{todos}}
And a summary of past study sessions: {{pastSessions}}
And available time slots: {{availableTimeSlots}}

Prioritize the to-do items based on deadlines and topics needing extra focus from past sessions.
Schedule the prioritized tasks into the available time slots.
Return the scheduled tasks with assigned time slots and the prioritized to-do list.

Output in JSON format:
`,
});

const scheduleStudySessionFlow = ai.defineFlow(
  {
    name: 'scheduleStudySessionFlow',
    inputSchema: ScheduleStudySessionInputSchema,
    outputSchema: ScheduleStudySessionOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
