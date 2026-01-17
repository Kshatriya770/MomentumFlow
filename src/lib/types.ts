export type Habit = {
  id: string;
  name: string;
  goal: number;
  current: number;
  unit: string;
  icon: React.ComponentType<{ className?: string }>;
};

export type Todo = {
  id: string;
  task: string;
  completed: boolean;
  priority: 'low' | 'medium' | 'high';
  dueDate: Date;
};
