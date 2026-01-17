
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
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 grid gap-6">
            <Suspense fallback={<Skeleton className="h-72 w-full" />}>
                <DailyHabits />
            </Suspense>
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
        <div className="lg:col-span-1 grid gap-6">
             <Suspense fallback={<Skeleton className="h-48 w-full" />}>
                <ContributionGraph />
            </Suspense>
            <Suspense fallback={<Skeleton className="h-72 w-full" />}>
                <WaterTracker />
            </Suspense>
        </div>
      </div>
    </div>
  );
}
