import { PageHeader } from "@/components/page-header";
import { TodoList } from "@/components/todos/todo-list";
import { AddTodoForm } from "@/components/todos/add-todo-form";
import { Suspense } from "react";
import { Skeleton } from "@/components/ui/skeleton";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function TodosPage() {
  return (
    <div className="flex flex-col gap-8 max-w-4xl mx-auto w-full">
      <PageHeader
        title="To-Do List"
        description="Stay organized and focused on what matters most."
      />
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
  );
}
