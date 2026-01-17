
'use client';
import { useState, useEffect } from 'react';
import { useUser, useFirestore, useDoc, useMemoFirebase } from "@/firebase";
import { doc, setDoc, getDoc } from "firebase/firestore";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { WaterIntakeLog } from "@/lib/types";
import { format } from "date-fns";
import { Minus, Plus, GlassWater } from "lucide-react";
import { setDocumentNonBlocking } from '@/firebase/non-blocking-updates';
import { Skeleton } from '../ui/skeleton';

const WATER_GOAL = 2000; // in ml
const INCREMENT = 250; // in ml

export function WaterTracker() {
  const { user } = useUser();
  const firestore = useFirestore();
  const today = format(new Date(), "yyyy-MM-dd");
  const logId = `${user?.uid}_${today}`;
  
  const waterLogRef = useMemoFirebase(() => {
    if (!user || !firestore) return null;
    return doc(firestore, `users/${user.uid}/waterIntakeLogs`, logId);
  }, [user, firestore, logId]);

  const { data: waterLog, isLoading } = useDoc<WaterIntakeLog>(waterLogRef);

  const currentAmount = waterLog?.amount || 0;
  const progress = (currentAmount / WATER_GOAL) * 100;

  const handleWaterChange = (increment: number) => {
    if (!user || !firestore || !waterLogRef) return;
    
    const newAmount = Math.max(0, currentAmount + increment);
    
    const logData: Omit<WaterIntakeLog, 'id'> = {
      userId: user.uid,
      date: today,
      amount: newAmount
    };

    setDocumentNonBlocking(waterLogRef, logData, { merge: true });
  };

  useEffect(() => {
    if (user && firestore && waterLogRef && !waterLog) {
      getDoc(waterLogRef).then(docSnap => {
        if (!docSnap.exists()) {
           setDoc(waterLogRef, { userId: user.uid, date: today, amount: 0 });
        }
      });
    }
  }, [user, firestore, waterLogRef, waterLog, today]);


  if (isLoading) {
    return (
        <Card>
            <CardHeader>
                <Skeleton className="h-6 w-1/2" />
                <Skeleton className="h-4 w-3/4" />
            </CardHeader>
            <CardContent className="flex flex-col items-center gap-4">
                <Skeleton className="h-16 w-16" />
                <Skeleton className="h-6 w-24" />
                <Skeleton className="h-4 w-full" />
                 <div className="flex w-full items-center gap-2">
                    <Skeleton className="h-10 w-10" />
                    <Skeleton className="h-10 flex-1" />
                </div>
            </CardContent>
        </Card>
    )
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Water Intake</CardTitle>
        <CardDescription>Goal: {WATER_GOAL / 1000}L</CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col items-center gap-4">
        <GlassWater className="size-16 text-blue-500" />
        <div className="text-center">
            <p className="text-2xl font-bold">{currentAmount} ml</p>
            <p className="text-sm text-muted-foreground">of {WATER_GOAL} ml</p>
        </div>
        <Progress value={progress} className="w-full" />
        <div className="flex w-full items-center gap-2">
          <Button variant="outline" size="icon" onClick={() => handleWaterChange(-INCREMENT)} disabled={currentAmount <= 0}>
            <Minus />
          </Button>
          <Button className="flex-1" onClick={() => handleWaterChange(INCREMENT)}>
            <Plus className="mr-2" /> Add {INCREMENT}ml
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
