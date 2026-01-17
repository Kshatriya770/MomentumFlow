"use client";

import { useFormState, useFormStatus } from "react-dom";
import {
  scheduleStudySessionWithAIPrioritization,
  type ScheduleStudySessionWithAIPrioritizationOutput as ScheduleStudySessionOutput,
} from "@/ai/flows/schedule-study-sessions-with-ai-prioritization";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Loader2, ListChecks, CalendarDays } from "lucide-react";

const initialState: { output: ScheduleStudySessionOutput | null; error: string | null } = {
  output: null,
  error: null,
};

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="w-full">
      {pending ? (
        <>
          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          Optimizing...
        </>
      ) : (
        "Generate Schedule"
      )}
    </Button>
  );
}

async function formAction(
  prevState: { output: ScheduleStudySessionOutput | null; error: string | null },
  formData: FormData
) {
  try {
    const todos = formData.getAll("todos") as string[];
    const pastSessions = formData.get("pastSessions") as string;
    const availableTimeSlots = (
      formData.get("availableTimeSlots") as string
    ).split("\n");

    const result = await scheduleStudySessionWithAIPrioritization({
      todos,
      pastSessions,
      availableTimeSlots,
    });
    return { output: result, error: null };
  } catch (e: any) {
    return { output: null, error: e.message || "An unknown error occurred." };
  }
}

export function StudySchedulerClient() {
  const [state, formActionDispatcher] = useFormState(formAction, initialState);
  const { pending } = useFormStatus();

  return (
    <div className="grid md:grid-cols-2 gap-8">
      <Card>
        <CardHeader>
          <CardTitle>Your Input</CardTitle>
          <CardDescription>
            Provide details for the AI to create your schedule.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form action={formActionDispatcher} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="todos">To-Do Items (one per line)</Label>
              <Textarea
                id="todos"
                name="todos"
                placeholder="e.g., Chapter 5 math questions (due Friday)"
                rows={5}
                required
                defaultValue="Finish Math homework (due tomorrow)\nPrepare for History presentation (due in 3 days)\nReview Chemistry notes for quiz"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="pastSessions">Past Session Notes</Label>
              <Textarea
                id="pastSessions"
                name="pastSessions"
                placeholder="e.g., Struggled with calculus concepts, but did well in algebra."
                rows={3}
                required
                defaultValue="Struggled with organic chemistry reactions last week. Did well on history reading."
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="availableTimeSlots">
                Available Time Slots (one per line)
              </Label>
              <Textarea
                id="availableTimeSlots"
                name="availableTimeSlots"
                placeholder="e.g., 2024-05-20T14:00-15:00"
                rows={4}
                required
                defaultValue="2024-08-25T10:00-11:00\n2024-08-25T15:00-17:00\n2024-08-26T11:00-12:00"
              />
            </div>
            <SubmitButton />
          </form>
        </CardContent>
      </Card>

      <div className="space-y-8">
        <Card className="min-h-[300px]">
          <CardHeader>
             <div className="flex items-center gap-3">
                <ListChecks className="size-6 text-primary" />
                <CardTitle>AI Prioritized To-Dos</CardTitle>
             </div>
            <CardDescription>Your tasks, sorted by urgency and importance.</CardDescription>
          </CardHeader>
          <CardContent>
            {pending && !state.output && (
              <div className="flex justify-center items-center h-40">
                <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
              </div>
            )}
            {state.error && <p className="text-destructive">{state.error}</p>}
            {state.output?.prioritizedTodos && (
              <ul className="space-y-2">
                {state.output.prioritizedTodos.map((todo, index) => (
                  <li key={index} className="text-sm p-2 bg-background rounded-md border">
                    {todo}
                  </li>
                ))}
              </ul>
            )}
            {!pending && !state.output && (
                <p className="text-center text-muted-foreground pt-10">Results will appear here.</p>
            )}
          </CardContent>
        </Card>
        
        <Card className="min-h-[300px]">
          <CardHeader>
            <div className="flex items-center gap-3">
                <CalendarDays className="size-6 text-accent" />
                <CardTitle>Scheduled Tasks</CardTitle>
            </div>
            <CardDescription>Your AI-generated study calendar.</CardDescription>
          </CardHeader>
          <CardContent>
            {pending && !state.output && (
               <div className="flex justify-center items-center h-40">
                <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
              </div>
            )}
             {state.error && <p className="text-destructive">{state.error}</p>}
            {state.output?.scheduledTasks && (
              <ul className="space-y-2">
                {state.output.scheduledTasks.map((task, index) => (
                  <li key={index} className="text-sm p-2 bg-background rounded-md border">
                    {task}
                  </li>
                ))}
              </ul>
            )}
             {!pending && !state.output && (
                <p className="text-center text-muted-foreground pt-10">Results will appear here.</p>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
