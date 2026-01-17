'use server';
/**
 * @fileOverview AI-powered study session scheduler that prioritizes to-dos and schedules tasks.
 *
 * - scheduleStudySessionWithAIPrioritization - A function that schedules study sessions with AI assistance, incorporating past session data.
 * - ScheduleStudySessionWithAIPrioritizationInput - The input type for the scheduleStudySessionWithAIPrioritization function.
 * - ScheduleStudySessionWithAIPrioritizationOutput - The return type for the scheduleStudySessionWithAIPrioritization function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ScheduleStudySessionWithAIPrioritizationInputSchema = z.object({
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
export type ScheduleStudySessionWithAIPrioritizationInput = z.infer<typeof ScheduleStudySessionWithAIPrioritizationInputSchema>;

const ScheduleStudySessionWithAIPrioritizationOutputSchema = z.object({
  scheduledTasks: z
    .array(z.string())
    .describe('List of scheduled tasks with assigned time slots.'),
  prioritizedTodos: z.array(z.string()).describe('List of to-do items, prioritized by AI.'),
});
export type ScheduleStudySessionWithAIPrioritizationOutput = z.infer<typeof ScheduleStudySessionWithAIPrioritizationOutputSchema>;

export async function scheduleStudySessionWithAIPrioritization(
  input: ScheduleStudySessionWithAIPrioritizationInput
): Promise<ScheduleStudySessionWithAIPrioritizationOutput> {
  return scheduleStudySessionWithAIPrioritizationFlow(input);
}

const prompt = ai.definePrompt({
  name: 'scheduleStudySessionWithAIPrioritizationPrompt',
  input: {schema: ScheduleStudySessionWithAIPrioritizationInputSchema},
  output: {schema: ScheduleStudySessionWithAIPrioritizationOutputSchema},
  prompt: `You are an AI assistant that helps students schedule study sessions effectively, incorporating past session data to improve efficiency.

Given the following to-do list with deadlines: {{todos}}
And a summary of past study sessions, including performance and topics needing focus: {{pastSessions}}
And available time slots: {{availableTimeSlots}}

Prioritize the to-do items based on deadlines and topics needing extra focus from past sessions.
Schedule the prioritized tasks into the available time slots.
Return the scheduled tasks with assigned time slots and the prioritized to-do list.

Output in JSON format:
`,
});

const scheduleStudySessionWithAIPrioritizationFlow = ai.defineFlow(
  {
    name: 'scheduleStudySessionWithAIPrioritizationFlow',
    inputSchema: ScheduleStudySessionWithAIPrioritizationInputSchema,
    outputSchema: ScheduleStudySessionWithAIPrioritizationOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
