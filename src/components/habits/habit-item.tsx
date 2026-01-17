
'use client';
import { Habit, HabitLog } from "@/lib/types";
import { useUser, useFirestore } from "@/firebase";
import { doc } from "firebase/firestore";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";
import { Minus, Plus } from "lucide-react";
import { format } from "date-fns";
import { setDocumentNonBlocking } from "@/firebase/non-blocking-updates";
import { cn } from "@/lib/utils";
import * as LucideIcons from "lucide-react";

type LucideIconName = keyof typeof LucideIcons;

interface HabitItemProps {
  habit: Habit;
  log?: HabitLog;
  className?: string;
  variant?: 'default' | 'compact';
}

export function HabitItem({ habit, log, className, variant = 'default' }: HabitItemProps) {
  const { user, isUserLoading } = useUser();
  const firestore = useFirestore();
  const today = format(new Date(), "yyyy-MM-dd");
  const Icon = LucideIcons[habit.icon as LucideIconName] || LucideIcons.Smile;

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

  if (variant === 'compact') {
    return (
      <div className={cn("flex items-center gap-4 p-3 rounded-lg hover:bg-accent/50 transition-colors", className)}>
        <Icon className="size-6 text-primary shrink-0" />
        <div className="flex-1 space-y-1">
          <p className="font-medium">{habit.name}</p>
          <p className="text-sm text-muted-foreground">
            {log?.progress || 0} / {habit.goal} {habit.unit}
          </p>
        </div>
        <div className="flex items-center gap-1">
            <Button variant="outline" size="icon" onClick={() => handleProgressChange(-1)} disabled={!log || log.progress <= 0}>
                <Minus className="size-4" />
            </Button>
            <Button variant="outline" size="icon" onClick={() => handleProgressChange(1)} disabled={isCompleted}>
                <Plus className="size-4" />
            </Button>
        </div>
      </div>
    );
  }

  return (
    <div className={cn("flex flex-col gap-3", className)}>
        <div className="flex justify-between items-center">
            <p className="text-sm font-medium text-muted-foreground">
                {log?.progress || 0} / {habit.goal} {habit.unit}
            </p>
            <div className="flex items-center gap-1">
                <Button variant="outline" size="icon" onClick={() => handleProgressChange(-1)} disabled={!log || log.progress <= 0}>
                    <Minus className="size-4" />
                </Button>
                <Button variant="outline" size="icon" onClick={() => handleProgressChange(1)} disabled={isCompleted}>
                    <Plus className="size-4" />
                </Button>
            </div>
        </div>
        <Progress value={progress} />
    </div>
  );
}
