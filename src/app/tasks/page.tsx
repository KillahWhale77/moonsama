"use client"

import { useTasks } from "@/hooks/use-tasks"
import { TaskCard } from "@/components/task-card"
import { QuickAdd } from "@/components/quick-add"
import { ListTodo } from "lucide-react"

export default function TasksPage() {
  const { tasks, loaded, addTask, toggleTask, deleteTask } = useTasks()

  if (!loaded) return null

  const todo = tasks.filter((t) => t.status !== "done")
  const done = tasks.filter((t) => t.status === "done")

  return (
    <div className="p-8 max-w-4xl mx-auto space-y-6">
      <div className="flex items-center gap-3">
        <ListTodo className="w-6 h-6 text-accent" />
        <h1 className="text-2xl font-bold text-text">All Tasks</h1>
        <span className="text-sm text-text-muted ml-auto">{tasks.length} total</span>
      </div>

      <QuickAdd onAdd={addTask} />

      <div className="space-y-3">
        <h2 className="text-sm font-semibold text-text-muted uppercase tracking-wider">
          To Do ({todo.length})
        </h2>
        {todo.map((task) => (
          <TaskCard
            key={task.id}
            task={task}
            onToggle={toggleTask}
            onDelete={deleteTask}
          />
        ))}
        {todo.length === 0 && (
          <p className="text-text-muted text-sm py-4">No tasks remaining. Nice work!</p>
        )}
      </div>

      <div className="space-y-3">
        <h2 className="text-sm font-semibold text-text-muted uppercase tracking-wider pt-4">
          Done ({done.length})
        </h2>
        {done.map((task) => (
          <TaskCard
            key={task.id}
            task={task}
            onToggle={toggleTask}
            onDelete={deleteTask}
          />
        ))}
      </div>
    </div>
  )
}
