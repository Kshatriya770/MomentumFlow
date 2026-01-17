
import { PageHeader } from "@/components/page-header";
import { HabitList } from "@/components/habits/habit-list";
import { AddHabitDialog } from "@/components/habits/add-habit-dialog";
import { Suspense } from "react";
import { Skeleton } from "@/components/ui/skeleton";

export default function HabitsPage() {
  return (
    <div className="grid gap-8">
      <div className="flex items-center justify-between">
        <PageHeader
          title="Habit Tracker"
          description="Manage your habits and track your progress over time."
        />
        <AddHabitDialog />
      </div>
      <Suspense fallback={<Skeleton className="h-64 w-full" />}>
        <HabitList />
      </Suspense>
    </div>
  );
}
