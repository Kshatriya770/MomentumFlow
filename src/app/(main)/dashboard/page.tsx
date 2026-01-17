import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter
} from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Separator } from "@/components/ui/separator"
import { PageHeader } from "@/components/page-header"

import { habits, todos, waterIntake } from "@/lib/data"
import Link from "next/link"
import { PlusCircle, GlassWater } from "lucide-react"

function HabitTrackerCard() {
  return (
    <Card className="animation-fade-in" style={{ animationDelay: "0.2s" }}>
      <CardHeader>
        <CardTitle>Habit Tracker</CardTitle>
        <CardDescription>Your daily progress</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {habits.slice(0, 2).map((habit) => (
          <div key={habit.id}>
            <div className="flex justify-between items-center mb-1">
              <span className="text-sm font-medium">{habit.name}</span>
              <span className="text-sm text-muted-foreground">{habit.current}/{habit.goal} {habit.unit}</span>
            </div>
            <Progress value={(habit.current / habit.goal) * 100} />
          </div>
        ))}
      </CardContent>
      <CardFooter>
        <Link href="/habits" className="w-full">
            <Button variant="outline" className="w-full">View All Habits</Button>
        </Link>
      </CardFooter>
    </Card>
  )
}

function WaterIntakeCard() {
  // This would be stateful in a real app
  const currentIntake = 4;
  return (
    <Card className="animation-fade-in" style={{ animationDelay: "0.3s" }}>
      <CardHeader>
        <CardTitle>Water Intake</CardTitle>
        <CardDescription>Stay hydrated!</CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col items-center justify-center gap-4">
        <div className="relative h-24 w-24">
          <svg className="h-full w-full" viewBox="0 0 36 36">
              <path
                className="stroke-current text-gray-200 dark:text-gray-700"
                d="M18 2.0845
                  a 15.9155 15.9155 0 0 1 0 31.831
                  a 15.9155 15.9155 0 0 1 0 -31.831"
                fill="none"
                strokeWidth="2"
              />
              <path
                className="stroke-current text-blue-500"
                strokeDasharray={`${(currentIntake / waterIntake.goal) * 100}, 100`}
                d="M18 2.0845
                  a 15.9155 15.9155 0 0 1 0 31.831
                  a 15.9155 15.9155 0 0 1 0 -31.831"
                fill="none"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <GlassWater className="h-6 w-6 text-blue-500"/>
          </div>
        </div>
        <div className="text-center">
            <p className="text-2xl font-bold">{currentIntake}/{waterIntake.goal}</p>
            <p className="text-sm text-muted-foreground">{waterIntake.unit}</p>
        </div>
      </CardContent>
      <CardFooter>
        <Button className="w-full">
            <PlusCircle className="mr-2 h-4 w-4" /> Log Water
        </Button>
      </CardFooter>
    </Card>
  );
}


function TodoListCard() {
  return (
    <Card className="animation-fade-in" style={{ animationDelay: "0.4s" }}>
      <CardHeader>
        <CardTitle>To-Do List</CardTitle>
        <CardDescription>Your most important tasks</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {todos.filter(t => !t.completed).slice(0, 3).map((todo, index) => (
            <>
              <div key={todo.id} className="flex items-center space-x-4">
                <Checkbox id={`todo-${todo.id}`} checked={todo.completed} />
                <label htmlFor={`todo-${todo.id}`} className="flex-1 text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                  {todo.task}
                </label>
              </div>
              {index < 2 && <Separator />}
            </>
        ))}
      </CardContent>
      <CardFooter>
        <Link href="/todos" className="w-full">
            <Button variant="outline" className="w-full">Manage To-Dos</Button>
        </Link>
      </CardFooter>
    </Card>
  );
}

export default function DashboardPage() {
  return (
    <div className="flex flex-col gap-8">
      <PageHeader
        title="Welcome Back!"
        description="Here’s a snapshot of your day."
        className="animation-fade-in"
      />
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <Card className="md:col-span-2 lg:col-span-1 lg:row-span-2 animation-fade-in" style={{ animationDelay: "0.1s" }}>
          <CardHeader>
            <CardTitle className="font-headline text-2xl">AI-Powered Scheduling</CardTitle>
            <CardDescription>Let AI optimize your study plan.</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">
              Leverage the power of AI to prioritize your tasks and schedule your study sessions based on deadlines, past performance, and your availability. Get a smart, adaptive study plan tailored just for you.
            </p>
          </CardContent>
          <CardFooter>
            <Link href="/study-scheduler" className="w-full">
              <Button className="w-full bg-gradient-to-r from-primary to-accent text-primary-foreground">
                Schedule with AI
              </Button>
            </Link>
          </CardFooter>
        </Card>
        <HabitTrackerCard />
        <WaterIntakeCard />
        <TodoListCard />
      </div>
    </div>
  )
}
