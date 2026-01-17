
'use client';
import { useUser, useFirestore, useCollection, useMemoFirebase } from "@/firebase";
import { collection, query, where, orderBy } from "firebase/firestore";
import { Habit, HabitLog } from "@/lib/types";
import { HabitItem } from "@/components/habits/habit-item";
import { format } from "date-fns";
import { Skeleton } from "@/components/ui/skeleton";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "../ui/card";
import { deleteDocumentNonBlocking } from "@/firebase/non-blocking-updates";
import { doc } from "firebase/firestore";
import { Trash } from "lucide-react";
import { Button } from "../ui/button";
import * as LucideIcons from "lucide-react";
import { cn } from "@/lib/utils";
import { Progress } from "../ui/progress";

type LucideIconName = keyof typeof LucideIcons;

export function HabitList() {
    const { user } = useUser();
    const firestore = useFirestore();
    const today = format(new Date(), "yyyy-MM-dd");

    const habitsQuery = useMemoFirebase(() => {
        if (!user || !firestore) return null;
        return query(collection(firestore, `users/${user.uid}/habits`), orderBy("createdAt", "desc"));
    }, [user, firestore]);

    const habitLogsQuery = useMemoFirebase(() => {
        if (!user || !firestore) return null;
        return query(collection(firestore, `users/${user.uid}/habitLogs`), where("date", "==", today));
    }, [user, firestore, today]);

    const { data: habits, isLoading: habitsLoading } = useCollection<Habit>(habitsQuery);
    const { data: habitLogs, isLoading: logsLoading } = useCollection<HabitLog>(habitLogsQuery);

    const handleDelete = (habitId: string) => {
        if (!user || !firestore) return;
        const habitRef = doc(firestore, `users/${user.uid}/habits`, habitId);
        deleteDocumentNonBlocking(habitRef);
    }

    if (habitsLoading || logsLoading) {
        return (
            <div className="space-y-4">
                <Skeleton className="h-32 w-full" />
                <Skeleton className="h-32 w-full" />
                <Skeleton className="h-32 w-full" />
            </div>
        )
    }
    
    if (!habits || habits.length === 0) {
        return (
            <div className="flex flex-1 items-center justify-center rounded-lg border border-dashed shadow-sm h-64">
                <div className="flex flex-col items-center gap-1 text-center p-8">
                    <h3 className="text-2xl font-bold tracking-tight">You have no habits</h3>
                    <p className="text-sm text-muted-foreground">
                        Get started by adding a new habit.
                    </p>
                </div>
            </div>
        )
    }

    return (
        <div className="space-y-4">
            {habits.map((habit) => {
                const log = habitLogs?.find((l) => l.habitId === habit.id);
                const Icon = LucideIcons[habit.icon as LucideIconName] || LucideIcons.Smile;
                const progress = log ? (log.progress / habit.goal) * 100 : 0;
                const isCompleted = log ? log.progress >= habit.goal : false;
                return (
                    <Card 
                        key={habit.id} 
                        className={cn("transition-all", isCompleted ? "bg-primary/10" : "bg-card")}
                    >
                        <CardHeader>
                            <div className="flex justify-between items-start">
                                <div className="flex items-center gap-4">
                                    <Icon className="size-8 text-primary shrink-0" />
                                    <div className="space-y-1">
                                        <CardTitle className="text-lg">{habit.name}</CardTitle>
                                        <CardDescription>{habit.description || 'Practice daily'}</CardDescription>
                                    </div>
                                </div>
                                <Button variant="ghost" size="icon" onClick={() => handleDelete(habit.id)}>
                                    <Trash className="size-4 text-destructive/70 hover:text-destructive" />
                                </Button>
                            </div>
                        </CardHeader>
                        <CardContent>
                             <HabitItem habit={habit} log={log} />
                        </CardContent>
                        <CardFooter>
                            <Progress value={progress} className="h-2" />
                        </CardFooter>
                    </Card>
                )
            })}
        </div>
    );
}
