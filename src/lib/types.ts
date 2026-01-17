import { DocumentData } from 'firebase/firestore';

export interface Habit extends DocumentData {
  id: string;
  name: string;
  description?: string;
  goal: number;
  unit: string;
  icon: string;
  userId: string;
  createdAt: any;
}

export interface HabitLog extends DocumentData {
    id: string;
    habitId: string;
    userId: string;
    date: string;
    progress: number;
}

export interface WaterIntakeLog extends DocumentData {
    id: string;
    userId: string;
    date: string;
    amount: number;
}

export interface Todo extends DocumentData {
  id: string;
  userId: string;
  task: string;
  completed: boolean;
  createdAt: any;
}
