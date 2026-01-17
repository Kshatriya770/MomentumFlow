import type { Habit, Todo } from '@/lib/types';
import { BookOpen, Droplets, Dumbbell, Repeat } from 'lucide-react';

export const habits: Habit[] = [
  {
    id: '1',
    name: 'Read a book',
    goal: 30,
    current: 10,
    unit: 'minutes',
    icon: BookOpen,
  },
  {
    id: '2',
    name: 'Exercise',
    goal: 45,
    current: 45,
    unit: 'minutes',
    icon: Dumbbell,
  },
  {
    id: '3',
    name: 'Daily review',
    goal: 1,
    current: 0,
    unit: 'session',
    icon: Repeat,
  },
];

export const todos: Todo[] = [
    {
        id: '1',
        task: 'Finish project proposal for Q3',
        completed: false,
        priority: 'high',
        dueDate: new Date(new Date().setDate(new Date().getDate() + 1)),
    },
    {
        id: '2',
        task: 'Schedule dentist appointment',
        completed: false,
        priority: 'medium',
        dueDate: new Date(new Date().setDate(new Date().getDate() + 3)),
    },
    {
        id: '3',
        task: 'Buy groceries for the week',
        completed: true,
        priority: 'low',
        dueDate: new Date(),
    },
    {
        id: '4',
        task: 'Start reading "Atomic Habits"',
        completed: false,
        priority: 'medium',
        dueDate: new Date(new Date().setDate(new Date().getDate() + 5)),
    },
];

export const waterIntake = {
    goal: 8,
    unit: 'glasses',
}
