"use client"

import { CheckCircle2, ListTodo, Clock, Flame } from "lucide-react"

interface StatsBarProps {
  todoCount: number
  doneCount: number
  totalEstimatedMinutes: number
}

export function StatsBar({ todoCount, doneCount, totalEstimatedMinutes }: StatsBarProps) {
  const total = todoCount + doneCount
  const progress = total > 0 ? Math.round((doneCount / total) * 100) : 0

  return (
    <div className="grid grid-cols-4 gap-4">
      <div className="bg-surface rounded-xl border border-border p-4">
        <div className="flex items-center gap-2 mb-2">
          <ListTodo className="w-4 h-4 text-accent" />
          <span className="text-xs text-text-muted font-medium">Remaining</span>
        </div>
        <p className="text-2xl font-bold text-text">{todoCount}</p>
      </div>

      <div className="bg-surface rounded-xl border border-border p-4">
        <div className="flex items-center gap-2 mb-2">
          <CheckCircle2 className="w-4 h-4 text-success" />
          <span className="text-xs text-text-muted font-medium">Done Today</span>
        </div>
        <p className="text-2xl font-bold text-text">{doneCount}</p>
      </div>

      <div className="bg-surface rounded-xl border border-border p-4">
        <div className="flex items-center gap-2 mb-2">
          <Clock className="w-4 h-4 text-warning" />
          <span className="text-xs text-text-muted font-medium">Est. Time</span>
        </div>
        <p className="text-2xl font-bold text-text">
          {Math.round(totalEstimatedMinutes / 60 * 10) / 10}h
        </p>
      </div>

      <div className="bg-surface rounded-xl border border-border p-4">
        <div className="flex items-center gap-2 mb-2">
          <Flame className="w-4 h-4 text-danger" />
          <span className="text-xs text-text-muted font-medium">Progress</span>
        </div>
        <p className="text-2xl font-bold text-text">{progress}%</p>
      </div>
    </div>
  )
}
