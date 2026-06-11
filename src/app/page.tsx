"use client"

import { useTasks } from "@/hooks/use-tasks"
import { TaskCard } from "@/components/task-card"
import { QuickAdd } from "@/components/quick-add"
import { StatsBar } from "@/components/stats-bar"
import { Calendar, Sunrise } from "lucide-react"

export default function TodayPage() {
  const { todayTasks, doneToday, loaded, addTask, toggleTask, deleteTask } = useTasks()

  const totalEstimated = todayTasks.reduce(
    (sum, t) => sum + (t.estimatedMinutes || 0),
    0
  )

  const today = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
  })

  if (!loaded) return null

  return (
    <div className="p-8 max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <div className="flex items-center gap-2 text-accent mb-1">
            <Sunrise className="w-5 h-5" />
            <span className="text-sm font-medium">Good Morning</span>
          </div>
          <h1 className="text-3xl font-bold text-text">Today</h1>
          <p className="text-text-muted text-sm mt-1">{today}</p>
        </div>
        <div className="flex items-center gap-2 text-text-muted text-sm">
          <Calendar className="w-4 h-4" />
          <span>{todayTasks.length + doneToday.length} tasks</span>
        </div>
      </div>

      {/* Stats */}
      <StatsBar
        todoCount={todayTasks.length}
        doneCount={doneToday.length}
        totalEstimatedMinutes={totalEstimated}
      />

      {/* Quick Add */}
      <QuickAdd onAdd={addTask} />

      {/* Task List */}
      <div className="space-y-3">
        <h2 className="text-sm font-semibold text-text-muted uppercase tracking-wider">
          Your Tasks
        </h2>

        {todayTasks.length === 0 && doneToday.length === 0 && (
          <div className="text-center py-12 text-text-muted">
            <p className="text-lg font-medium">All caught up! 🎉</p>
            <p className="text-sm mt-2">Add a task above to get started.</p>
          </div>
        )}

        {todayTasks.map((task) => (
          <TaskCard
            key={task.id}
            task={task}
            onToggle={toggleTask}
            onDelete={deleteTask}
          />
        ))}

        {doneToday.length > 0 && (
          <>
            <h2 className="text-sm font-semibold text-text-muted uppercase tracking-wider pt-4">
              Completed
            </h2>
            {doneToday.map((task) => (
              <TaskCard
                key={task.id}
                task={task}
                onToggle={toggleTask}
                onDelete={deleteTask}
              />
            ))}
          </>
        )}
      </div>
    </div>
  )
}
