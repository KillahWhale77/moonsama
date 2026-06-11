"use client"

import { useState } from "react"
import { Plus } from "lucide-react"
import { Priority } from "@/hooks/use-tasks"

interface QuickAddProps {
  onAdd: (task: {
    title: string
    description?: string
    priority: Priority
    status: "todo"
    tags: string[]
    channel?: string
    estimatedMinutes?: number
  }) => void
}

export function QuickAdd({ onAdd }: QuickAddProps) {
  const [title, setTitle] = useState("")
  const [priority, setPriority] = useState<Priority>("medium")
  const [expanded, setExpanded] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!title.trim()) return
    onAdd({
      title: title.trim(),
      priority,
      status: "todo",
      tags: [],
    })
    setTitle("")
    setPriority("medium")
    setExpanded(false)
  }

  return (
    <form onSubmit={handleSubmit} className="bg-surface rounded-xl border border-border p-4">
      <div className="flex items-center gap-3">
        <Plus className="w-5 h-5 text-text-muted" />
        <input
          type="text"
          placeholder="Add a task..."
          value={title}
          onChange={(e) => {
            setTitle(e.target.value)
            if (e.target.value && !expanded) setExpanded(true)
          }}
          className="flex-1 bg-transparent text-sm placeholder:text-text-muted outline-none"
        />
        <button
          type="submit"
          disabled={!title.trim()}
          className="bg-accent hover:bg-accent-hover disabled:opacity-40 text-white rounded-lg px-4 py-2 text-sm font-medium transition-colors"
        >
          Add
        </button>
      </div>

      {expanded && (
        <div className="flex items-center gap-2 mt-3 pt-3 border-t border-border">
          <span className="text-xs text-text-muted">Priority:</span>
          {(["low", "medium", "high"] as Priority[]).map((p) => (
            <button
              key={p}
              type="button"
              onClick={() => setPriority(p)}
              className={`text-xs px-3 py-1.5 rounded-lg font-medium capitalize transition-colors ${
                priority === p
                  ? "bg-sidebar-active text-sidebar-text-active"
                  : "hover:bg-surface-alt text-text-muted"
              }`}
            >
              {p}
            </button>
          ))}
        </div>
      )}
    </form>
  )
}
