"use client"

import { Task, Priority } from "@/hooks/use-tasks"
import { cn } from "@/lib/utils"
import { CheckCircle2, Circle, Clock, Tag, Trash2 } from "lucide-react"

const priorityStyles: Record<Priority, string> = {
  low: "bg-slate-100 text-slate-600",
  medium: "bg-amber-50 text-amber-700",
  high: "bg-red-50 text-red-700",
}

const priorityLabels: Record<Priority, string> = {
  low: "Low",
  medium: "Medium",
  high: "High",
}

interface TaskCardProps {
  task: Task
  onToggle: (id: string) => void
  onDelete: (id: string) => void
}

export function TaskCard({ task, onToggle, onDelete }: TaskCardProps) {
  const isDone = task.status === "done"

  return (
    <div
      className={cn(
        "group flex items-start gap-3 p-4 rounded-xl border transition-all hover:shadow-sm",
        isDone
          ? "bg-surface-alt border-border opacity-60"
          : "bg-surface border-border"
      )}
    >
      <button
        onClick={() => onToggle(task.id)}
        className="mt-0.5 shrink-0 transition-colors"
      >
        {isDone ? (
          <CheckCircle2 className="w-5 h-5 text-success" />
        ) : (
          <Circle className="w-5 h-5 text-text-muted hover:text-accent" />
        )}
      </button>

      <div className="flex-1 min-w-0">
        <p
          className={cn(
            "font-medium text-sm",
            isDone && "line-through text-text-muted"
          )}
        >
          {task.title}
        </p>
        {task.description && !isDone && (
          <p className="text-xs text-text-muted mt-1">{task.description}</p>
        )}
        <div className="flex items-center gap-2 mt-2 flex-wrap">
          {task.channel && (
            <span className="text-[11px] px-2 py-0.5 rounded-full bg-sidebar-active text-sidebar-text font-medium">
              {task.channel}
            </span>
          )}
          <span
            className={cn(
              "text-[11px] px-2 py-0.5 rounded-full font-medium",
              priorityStyles[task.priority]
            )}
          >
            {priorityLabels[task.priority]}
          </span>
          {task.estimatedMinutes && (
            <span className="flex items-center gap-1 text-[11px] text-text-muted">
              <Clock className="w-3 h-3" />
              {task.estimatedMinutes}m
            </span>
          )}
          {task.dueDate && (
            <span className="text-[11px] text-text-muted">
              📅 {new Date(task.dueDate).toLocaleDateString("en-US", { month: "short", day: "numeric" })}
            </span>
          )}
          {task.tags.map((tag) => (
            <span
              key={tag}
              className="flex items-center gap-1 text-[11px] text-text-muted"
            >
              <Tag className="w-3 h-3" />
              {tag}
            </span>
          ))}
        </div>
      </div>

      {/* Delete: always visible on touch/mobile, hover-only on desktop */}
      <button
        onClick={() => onDelete(task.id)}
        className="p-1.5 rounded-lg hover:bg-red-50 text-text-muted hover:text-danger transition-all md:opacity-0 md:group-hover:opacity-100"
        aria-label="Delete task"
      >
        <Trash2 className="w-4 h-4" />
      </button>
    </div>
  )
}
