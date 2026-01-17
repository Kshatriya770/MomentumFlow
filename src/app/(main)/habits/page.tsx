import { PageHeader } from "@/components/page-header"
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
import { habits } from "@/lib/data"
import { PlusCircle } from "lucide-react"

export default function HabitsPage() {
  return (
    <div className="flex flex-col gap-8">
      <PageHeader
        title="Habit Tracker"
        description="Consistency is key. Track your daily habits and build momentum."
      />
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {habits.map((habit, index) => (
          <Card key={habit.id} className="animation-fade-in" style={{ animationDelay: `${index * 0.1}s` }}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-base font-medium">{habit.name}</CardTitle>
              <habit.icon className="h-5 w-5 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{habit.current} / {habit.goal}</div>
              <p className="text-xs text-muted-foreground">{habit.unit} completed today</p>
              <Progress value={(habit.current / habit.goal) * 100} className="mt-4 h-2" />
            </CardContent>
            <CardFooter>
                <Button variant="secondary" className="w-full">
                    <PlusCircle className="mr-2 h-4 w-4" />
                    Log Progress
                </Button>
            </CardFooter>
          </Card>
        ))}
         <Card className="flex items-center justify-center border-dashed animation-fade-in" style={{ animationDelay: `${habits.length * 0.1}s` }}>
            <Button variant="ghost" className="flex flex-col h-full w-full items-center justify-center">
                <PlusCircle className="h-8 w-8 text-muted-foreground" />
                <span className="mt-2 text-sm font-medium">Add New Habit</span>
            </Button>
        </Card>
      </div>
    </div>
  )
}
