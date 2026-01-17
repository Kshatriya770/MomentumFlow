import { PageHeader } from "@/components/page-header"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Checkbox } from "@/components/ui/checkbox"
import { Badge } from "@/components/ui/badge"
import { todos } from "@/lib/data"
import { PlusCircle, MoreHorizontal } from "lucide-react"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { cn } from "@/lib/utils"

const priorityVariant: { [key: string]: "default" | "secondary" | "destructive" } = {
  low: 'secondary',
  medium: 'default',
  high: 'destructive'
};

export default function TodosPage() {
  return (
    <div className="flex flex-col gap-8">
      <div className="flex justify-between items-center">
        <PageHeader
          title="To-Do List"
          description="Stay organized and focused on what matters most."
        />
        <Button>
          <PlusCircle className="mr-2 h-4 w-4" />
          Add Task
        </Button>
      </div>
      <Card>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-[50px]"></TableHead>
                <TableHead>Task</TableHead>
                <TableHead className="hidden md:table-cell">Priority</TableHead>
                <TableHead className="hidden md:table-cell">Due Date</TableHead>
                <TableHead className="w-[50px]"></TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {todos.map((todo) => (
                <TableRow key={todo.id} className={cn(todo.completed && "bg-muted/50")}>
                  <TableCell>
                    <Checkbox checked={todo.completed} aria-label={`Mark ${todo.task} as complete`}/>
                  </TableCell>
                  <TableCell>
                    <span className={cn("font-medium", todo.completed && "line-through text-muted-foreground")}>
                      {todo.task}
                    </span>
                  </TableCell>
                  <TableCell className="hidden md:table-cell">
                    <Badge variant={priorityVariant[todo.priority]}>
                      {todo.priority}
                    </Badge>
                  </TableCell>
                  <TableCell className="hidden md:table-cell">
                     <span className={cn(todo.completed && "text-muted-foreground")}>
                        {todo.dueDate.toLocaleDateString()}
                     </span>
                  </TableCell>
                  <TableCell>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon">
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent>
                        <DropdownMenuItem>Edit</DropdownMenuItem>
                        <DropdownMenuItem>Delete</DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}
