
'use client';
import { useState, useEffect } from 'react';
import { useUser, useFirestore, useDoc, useMemoFirebase } from "@/firebase";
import { doc, setDoc, getDoc } from "firebase/firestore";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { WaterIntakeLog } from "@/lib/types";
import { format } from "date-fns";
import { Minus, Plus, GlassWater } from "lucide-react";
import { setDocumentNonBlocking } from '@/firebase/non-blocking-updates';
import { Skeleton } from '../ui/skeleton';
import { cn } from '@/lib/utils';

const WATER_GOAL_ML = 2000; // in ml
const INCREMENT_ML = 250; // in ml
const GLASS_COUNT = WATER_GOAL_ML / INCREMENT_ML;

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
  const glassesFilled = Math.floor(currentAmount / INCREMENT_ML);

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
                <Skeleton className="h-16 w-full" />
                <Skeleton className="h-6 w-24" />
            </CardContent>
            <CardFooter>
                 <div className="flex w-full items-center gap-2">
                    <Skeleton className="h-10 w-10" />
                    <Skeleton className="h-10 flex-1" />
                </div>
            </CardFooter>
        </Card>
    )
  }

  return (
    <Card className="flex flex-col h-full">
      <CardHeader>
        <CardTitle>Water Intake</CardTitle>
        <CardDescription>Goal: {WATER_GOAL_ML / 1000}L ({GLASS_COUNT} glasses)</CardDescription>
      </CardHeader>
      <CardContent className="flex-1 flex flex-col justify-center items-center gap-4">
        <div className="grid grid-cols-4 gap-4">
          {Array.from({ length: GLASS_COUNT }).map((_, i) => (
            <GlassWater 
              key={i} 
              className={cn(
                "size-10 transition-colors", 
                i < glassesFilled ? "text-blue-500 fill-blue-300" : "text-muted-foreground/30"
              )} 
            />
          ))}
        </div>
        <div className="text-center">
            <p className="text-3xl font-bold">{currentAmount} ml</p>
        </div>
      </CardContent>
      <CardFooter>
        <div className="flex w-full items-center gap-2">
          <Button 
            variant="outline" 
            size="icon" 
            onClick={() => handleWaterChange(-INCREMENT_ML)} 
            disabled={currentAmount <= 0}
          >
            <Minus />
          </Button>
          <Button 
            className="flex-1" 
            onClick={() => handleWaterChange(INCREMENT_ML)}
            disabled={currentAmount >= WATER_GOAL_ML}
          >
            <Plus className="mr-2" /> Add a glass
          </Button>
        </div>
      </CardFooter>
    </Card>
  );
}
