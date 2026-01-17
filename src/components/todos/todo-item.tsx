'use client';
import { Todo } from "@/lib/types";
import { useUser, useFirestore } from "@/firebase";
import { doc } from "firebase/firestore";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Trash } from "lucide-react";
import { updateDocumentNonBlocking, deleteDocumentNonBlocking } from "@/firebase/non-blocking-updates";
import { cn } from "@/lib/utils";

interface TodoItemProps {
  todo: Todo;
}

export function TodoItem({ todo }: TodoItemProps) {
  const { user } = useUser();
  const firestore = useFirestore();

  const handleToggleComplete = () => {
    if (!user || !firestore) return;
    const todoRef = doc(firestore, `users/${user.uid}/todos`, todo.id);
    updateDocumentNonBlocking(todoRef, { completed: !todo.completed });
  };
  
  const handleDelete = () => {
    if (!user || !firestore) return;
    const todoRef = doc(firestore, `users/${user.uid}/todos`, todo.id);
    deleteDocumentNonBlocking(todoRef);
  }

  return (
    <div className="flex items-center gap-3 rounded-lg p-3 hover:bg-accent transition-colors">
        <Checkbox
            id={todo.id}
            checked={todo.completed}
            onCheckedChange={handleToggleComplete}
        />
        <label
            htmlFor={todo.id}
            className={cn(
                "flex-1 text-sm font-medium leading-none cursor-pointer transition-colors",
                todo.completed ? "line-through text-muted-foreground" : "text-card-foreground"
            )}
        >
            {todo.task}
        </label>
        <Button variant="ghost" size="icon" onClick={handleDelete}>
            <Trash className="size-4 text-destructive/70 hover:text-destructive" />
            <span className="sr-only">Delete task</span>
        </Button>
    </div>
  );
}
