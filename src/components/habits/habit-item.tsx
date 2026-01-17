
'use client';
import { Habit, HabitLog } from "@/lib/types";
import { useUser, useFirestore } from "@/firebase";
import { doc } from "firebase/firestore";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";
import { Minus, Plus } from "lucide-react";
import { format } from "date-fns";
import * as LucideIcons from "lucide-react";
import { setDocumentNonBlocking } from "@/firebase/non-blocking-updates";
import { cn } from "@/lib/utils";

type LucideIconName = keyof typeof LucideIcons;

interface HabitItemProps {
  habit: Habit;
  log?: HabitLog;
  className?: string;
}

export function HabitItem({ habit, log, className }: HabitItemProps) {
  const { user, isUserLoading } = useUser();
  const firestore = useFirestore();
  const today = format(new Date(), "yyyy-MM-dd");

  const progress = log ? (log.progress / habit.goal) * 100 : 0;
  const isCompleted = log ? log.progress >= habit.goal : false;

  const handleProgressChange = (increment: number) => {
    if (!user || !firestore || isUserLoading) return;
    
    const currentProgress = log?.progress || 0;
    const newProgress = Math.max(0, currentProgress + increment);

    const logId = log?.id || `${habit.id}_${today}`;
    const logRef = doc(firestore, `users/${user.uid}/habitLogs`, logId);
    
    const logData: Omit<HabitLog, "id"> = {
      habitId: habit.id,
      userId: user.uid,
      date: today,
      progress: newProgress,
    };

    setDocumentNonBlocking(logRef, logData, { merge: true });
  };
  
  const Icon = LucideIcons[habit.icon as LucideIconName] || LucideIcons.Smile;

  return (
    <div className={cn("flex items-center gap-4 rounded-lg p-3 transition-colors", 
        isCompleted ? "bg-green-100 dark:bg-green-900/30" : "bg-card hover:bg-accent/50",
        className
    )}>
        <Icon className="size-8 text-primary shrink-0" />
        <div className="flex-1 space-y-2">
            <div className="flex justify-between items-center">
                <p className="font-semibold">{habit.name}</p>
                <p className="text-sm text-muted-foreground">
                    {log?.progress || 0} / {habit.goal} {habit.unit}
                </p>
            </div>
            <Progress value={progress} />
        </div>
        <div className="flex items-center gap-1">
            <Button variant="ghost" size="icon" onClick={() => handleProgressChange(-1)} disabled={!log || log.progress <= 0}>
                <Minus className="size-4" />
            </Button>
            <Button variant="ghost" size="icon" onClick={() => handleProgressChange(1)} disabled={isCompleted}>
                <Plus className="size-4" />
            </Button>
        </div>
    </div>
  );
}
