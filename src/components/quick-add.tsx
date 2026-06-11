"use client"

import { useState, useEffect, useRef } from "react"
import { Plus, Calendar } from "lucide-react"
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
    dueDate?: string
  }) => void
}

export function QuickAdd({ onAdd }: QuickAddProps) {
  const [title, setTitle] = useState("")
  const [priority, setPriority] = useState<Priority>("medium")
  const [dueDate, setDueDate] = useState("")
  const [expanded, setExpanded] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)

  // Listen for sidebar "Add Task" click
  useEffect(() => {
    const handler = () => {
      inputRef.current?.focus()
      setExpanded(true)
    }
    window.addEventListener("moonsama:focus-add", handler)
    return () => window.removeEventListener("moonsama:focus-add", handler)
  }, [])

  // Auto-focus when landing with #add hash
  useEffect(() => {
    if (window.location.hash === "#add") {
      inputRef.current?.focus()
      setExpanded(true)
      // Clear hash without scrolling
      history.replaceState(null, "", window.location.pathname)
    }
  }, [])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!title.trim()) return
    onAdd({
      title: title.trim(),
      priority,
      status: "todo",
      tags: [],
      dueDate: dueDate || undefined,
    })
    setTitle("")
    setPriority("medium")
    setDueDate("")
    setExpanded(false)
  }

  const todayStr = new Date().toISOString().slice(0, 10)

  return (
    <form onSubmit={handleSubmit} id="quick-add" className="bg-surface rounded-xl border border-border p-4">
      <div className="flex items-center gap-3">
        <Plus className="w-5 h-5 text-text-muted shrink-0" />
        <input
          ref={inputRef}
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
          className="bg-accent hover:bg-accent-hover disabled:opacity-40 text-white rounded-lg px-4 py-2 text-sm font-medium transition-colors shrink-0"
        >
          Add
        </button>
      </div>

      {expanded && (
        <div className="flex flex-wrap items-center gap-3 mt-3 pt-3 border-t border-border">
          <div className="flex items-center gap-2">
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

          <div className="flex items-center gap-2 ml-auto">
            <Calendar className="w-4 h-4 text-text-muted" />
            <input
              type="date"
              value={dueDate}
              onChange={(e) => setDueDate(e.target.value)}
              min={todayStr}
              className="text-xs px-2 py-1.5 rounded-lg border border-border bg-surface-alt text-text outline-none focus:ring-2 focus:ring-accent"
            />
          </div>
        </div>
      )}
    </form>
  )
}
