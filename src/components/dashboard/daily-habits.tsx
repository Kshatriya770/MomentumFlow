
'use client';
import { useUser, useFirestore, useCollection, useMemoFirebase } from "@/firebase";
import { collection, query, where } from "firebase/firestore";
import { Habit, HabitLog } from "@/lib/types";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { HabitItem } from "@/components/habits/habit-item";
import { format } from "date-fns";
import { Skeleton } from "@/components/ui/skeleton";
import Link from "next/link";
import { Button } from "../ui/button";

export function DailyHabits() {
  const { user } = useUser();
  const firestore = useFirestore();
  const today = format(new Date(), "yyyy-MM-dd");

  const habitsQuery = useMemoFirebase(() => {
    if (!user || !firestore) return null;
    return collection(firestore, `users/${user.uid}/habits`);
  }, [user, firestore]);

  const habitLogsQuery = useMemoFirebase(() => {
    if (!user || !firestore) return null;
    return query(collection(firestore, `users/${user.uid}/habitLogs`), where("date", "==", today));
  }, [user, firestore, today]);

  const { data: habits, isLoading: habitsLoading } = useCollection<Habit>(habitsQuery);
  const { data: habitLogs, isLoading: logsLoading } = useCollection<HabitLog>(habitLogsQuery);

  const isLoading = habitsLoading || logsLoading;

  if (isLoading) {
    return (
      <Card>
        <CardHeader>
          <Skeleton className="h-6 w-1/2" />
          <Skeleton className="h-4 w-3/4" />
        </CardHeader>
        <CardContent className="space-y-4">
          <Skeleton className="h-16 w-full" />
          <Skeleton className="h-16 w-full" />
          <Skeleton className="h-16 w-full" />
        </CardContent>
      </Card>
    );
  }

  if (!habits || habits.length === 0) {
    return (
         <Card className="flex flex-col items-center justify-center p-8 text-center h-full">
            <CardHeader>
                <CardTitle>No Habits Yet</CardTitle>
                <CardDescription>You haven&apos;t added any habits. Get started by creating one!</CardDescription>
            </CardHeader>
            <CardContent>
                <Button asChild>
                    <Link href="/habits">Add a Habit</Link>
                </Button>
            </CardContent>
         </Card>
    )
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Track Your Day</CardTitle>
        <CardDescription>Your progress for {format(new Date(), "MMMM d, yyyy")}.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {habits.slice(0, 5).map((habit) => {
          const log = habitLogs?.find((l) => l.habitId === habit.id);
          return <HabitItem key={habit.id} habit={habit} log={log} variant="compact" />;
        })}
      </CardContent>
    </Card>
  );
}
