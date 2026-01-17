
import { PageHeader } from "@/components/page-header";
import { DailyHabits } from "@/components/dashboard/daily-habits";
import { WaterTracker } from "@/components/dashboard/water-tracker";
import { Suspense } from "react";
import { Skeleton } from "@/components/ui/skeleton";
import { TodoList } from "@/components/todos/todo-list";
import { AddTodoForm } from "@/components/todos/add-todo-form";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ContributionGraph } from "@/components/dashboard/contribution-graph";

export default function DashboardPage() {
  return (
    <div className="grid gap-8 max-w-6xl mx-auto w-full">
      <PageHeader
        title="Dashboard"
        description="Here's your overview for today. Stay focused and keep up the momentum!"
      />
      <Suspense fallback={<Skeleton className="h-48 w-full" />}>
        <ContributionGraph />
      </Suspense>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <div className="md:col-span-2 lg:col-span-2">
          <Suspense fallback={<Skeleton className="h-72 w-full" />}>
            <DailyHabits />
          </Suspense>
        </div>
        <div className="lg:col-span-1">
          <Suspense fallback={<Skeleton className="h-72 w-full" />}>
            <WaterTracker />
          </Suspense>
        </div>
        <div className="md:col-span-2 lg:col-span-3">
            <Card>
                <CardHeader>
                    <CardTitle>My Tasks</CardTitle>
                    <AddTodoForm />
                </CardHeader>
                <CardContent>
                    <Suspense fallback={<Skeleton className="h-64 w-full" />}>
                        <TodoList />
                    </Suspense>
                </CardContent>
            </Card>
        </div>
      </div>
    </div>
  );
}
