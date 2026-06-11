"use client"

import { useState } from "react"
import { useTasks } from "@/hooks/use-tasks"
import { CalendarDays, ChevronLeft, ChevronRight, Inbox } from "lucide-react"
import { format, startOfMonth, endOfMonth, startOfWeek, endOfWeek, addDays, isSameMonth, isSameDay, addMonths, subMonths } from "date-fns"

export default function CalendarPage() {
  const { tasks } = useTasks()
  const [currentMonth, setCurrentMonth] = useState(new Date())

  const monthStart = startOfMonth(currentMonth)
  const monthEnd = endOfMonth(monthStart)
  const calendarStart = startOfWeek(monthStart)
  const calendarEnd = endOfWeek(monthEnd)

  const days: Date[] = []
  let day = calendarStart
  while (day <= calendarEnd) {
    days.push(day)
    day = addDays(day, 1)
  }

  const tasksForDay = (date: Date) =>
    tasks.filter((t) => {
      if (!t.dueDate) return false
      return isSameDay(new Date(t.dueDate), date)
    })

  return (
    <div className="p-8 max-w-5xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <CalendarDays className="w-6 h-6 text-accent" />
          <h1 className="text-2xl font-bold text-text">Calendar</h1>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setCurrentMonth(subMonths(currentMonth, 1))}
            className="p-2 rounded-lg hover:bg-surface border border-border"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <span className="text-sm font-medium w-32 text-center">
            {format(currentMonth, "MMMM yyyy")}
          </span>
          <button
            onClick={() => setCurrentMonth(addMonths(currentMonth, 1))}
            className="p-2 rounded-lg hover:bg-surface border border-border"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div className="bg-surface rounded-xl border border-border overflow-hidden">
        <div className="grid grid-cols-7 border-b border-border">
          {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((d) => (
            <div key={d} className="py-3 text-center text-xs font-semibold text-text-muted uppercase">
              {d}
            </div>
          ))}
        </div>
        <div className="grid grid-cols-7">
          {days.map((date, idx) => {
            const dayTasks = tasksForDay(date)
            const isCurrentMonth = isSameMonth(date, currentMonth)
            const isToday = isSameDay(date, new Date())

            return (
              <div
                key={idx}
                className={`min-h-[100px] p-2 border-b border-r border-border ${
                  !isCurrentMonth ? "bg-surface-alt text-text-muted" : ""
                } ${isToday ? "bg-accent-light" : ""}`}
              >
                <div className={`text-sm font-medium mb-1 ${isToday ? "text-accent" : ""}`}>
                  {format(date, "d")}
                </div>
                <div className="space-y-1">
                  {dayTasks.slice(0, 3).map((t) => (
                    <div
                      key={t.id}
                      className="text-[10px] px-1.5 py-0.5 rounded bg-sidebar-active text-sidebar-text truncate"
                    >
                      {t.title}
                    </div>
                  ))}
                  {dayTasks.length > 3 && (
                    <div className="text-[10px] text-text-muted">+{dayTasks.length - 3} more</div>
                  )}
                </div>
              </div>
            )
          })}
        </div>
      </div>

      {/* Empty state when no tasks have due dates */}
      {tasks.filter((t) => t.dueDate).length === 0 && (
        <div className="text-center py-12 text-text-muted">
          <Inbox className="w-10 h-10 mx-auto mb-3 opacity-40" />
          <p className="font-medium">No scheduled tasks yet</p>
          <p className="text-sm mt-1">Add a due date when creating a task to see it here.</p>
        </div>
      )}
    </div>
  )
}
