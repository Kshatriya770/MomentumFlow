'use client';

import { useState, useMemo } from 'react';
import { useUser, useFirestore, useCollection, useMemoFirebase } from '@/firebase';
import { collection, query, where } from 'firebase/firestore';
import { HabitLog } from '@/lib/types';
import {
  format,
  startOfMonth,
  endOfMonth,
  eachDayOfInterval,
  getDay,
  addMonths,
  subMonths,
  isSameMonth,
  isFuture,
} from 'date-fns';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import { cn } from '@/lib/utils';

export function ContributionGraph() {
  const { user } = useUser();
  const firestore = useFirestore();
  const [currentDate, setCurrentDate] = useState(new Date());

  const firstDayCurrentMonth = startOfMonth(currentDate);
  const lastDayCurrentMonth = endOfMonth(currentDate);

  const logsQuery = useMemoFirebase(() => {
    if (!user || !firestore) return null;
    return query(
      collection(firestore, `users/${user.uid}/habitLogs`),
      where('date', '>=', format(firstDayCurrentMonth, 'yyyy-MM-dd')),
      where('date', '<=', format(lastDayCurrentMonth, 'yyyy-MM-dd'))
    );
  }, [user, firestore, currentDate]);

  const { data: logs, isLoading } = useCollection<HabitLog>(logsQuery);

  const contributionData = useMemo(() => {
    const data = new Map<string, number>();
    if (logs) {
      logs.forEach(log => {
        if (log.progress > 0) {
          const count = data.get(log.date) || 0;
          data.set(log.date, count + 1);
        }
      });
    }
    return data;
  }, [logs]);

  const daysInMonth = eachDayOfInterval({
    start: firstDayCurrentMonth,
    end: lastDayCurrentMonth,
  });

  const startingDayIndex = getDay(firstDayCurrentMonth);
  const placeholders = Array.from({ length: startingDayIndex });

  const getIntensityColor = (count: number) => {
    if (count === 0) return 'bg-muted/30';
    if (count <= 1) return 'bg-primary/20';
    if (count <= 3) return 'bg-primary/50';
    return 'bg-primary/80';
  };
  
  const weekDays = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <div>
          <CardTitle>Activity</CardTitle>
          <CardDescription>{format(currentDate, 'MMMM yyyy')}</CardDescription>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="icon" onClick={() => setCurrentDate(subMonths(currentDate, 1))}>
            <ChevronLeft className="h-4 w-4" />
          </Button>
          <Button
            variant="outline"
            size="icon"
            onClick={() => setCurrentDate(addMonths(currentDate, 1))}
            disabled={isSameMonth(currentDate, new Date()) || isFuture(addMonths(currentDate, 1))}
          >
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        {isLoading ? (
          <Skeleton className="h-32 w-full" />
        ) : (
          <div className="flex justify-center">
            <div className="flex flex-col gap-2">
                <div className="grid grid-cols-7 gap-1">
                    {weekDays.map((day, i) => (
                        <div key={`${day}-${i}`} className="w-5 h-5 text-xs flex items-center justify-center font-medium text-muted-foreground">{day}</div>
                    ))}
                </div>
                <div className="grid grid-cols-7 gap-1">
                {placeholders.map((_, index) => (
                    <div key={`placeholder-${index}`} className="w-5 h-5" />
                ))}
                {daysInMonth.map(day => {
                    const dateString = format(day, 'yyyy-MM-dd');
                    const count = contributionData.get(dateString) || 0;
                    return (
                    <TooltipProvider key={dateString} delayDuration={100}>
                        <Tooltip>
                        <TooltipTrigger>
                            <div className={cn('w-5 h-5 rounded-sm', getIntensityColor(count))} />
                        </TooltipTrigger>
                        <TooltipContent>
                            <p className="text-sm">
                            {count > 0 
                                ? `${count} ${count === 1 ? 'contribution' : 'contributions'}` 
                                : 'No contributions'}{' '}
                            on {format(day, 'PPP')}
                            </p>
                        </TooltipContent>
                        </Tooltip>
                    </TooltipProvider>
                    );
                })}
                </div>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
