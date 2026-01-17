'use client';
import { useUser, useFirestore, useCollection, useMemoFirebase } from "@/firebase";
import { collection, query, orderBy } from "firebase/firestore";
import { Todo } from "@/lib/types";
import { TodoItem } from "@/components/todos/todo-item";
import { Skeleton } from "@/components/ui/skeleton";

export function TodoList() {
    const { user } = useUser();
    const firestore = useFirestore();

    const todosQuery = useMemoFirebase(() => {
        if (!user || !firestore) return null;
        return query(collection(firestore, `users/${user.uid}/todos`), orderBy("createdAt", "desc"));
    }, [user, firestore]);

    const { data: todos, isLoading } = useCollection<Todo>(todosQuery);

    if (isLoading) {
        return (
            <div className="space-y-4">
                <Skeleton className="h-12 w-full" />
                <Skeleton className="h-12 w-full" />
                <Skeleton className="h-12 w-full" />
            </div>
        )
    }
    
    if (!todos || todos.length === 0) {
        return (
            <div className="flex flex-col items-center gap-2 text-center p-8 text-muted-foreground">
                <h3 className="text-lg font-semibold">All done!</h3>
                <p className="text-sm">You have no pending tasks.</p>
            </div>
        )
    }

    return (
        <div className="space-y-2">
            {todos.map((todo) => (
                <TodoItem key={todo.id} todo={todo} />
            ))}
        </div>
    );
}
