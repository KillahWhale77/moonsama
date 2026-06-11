"use client"

import { useState } from "react"
import { useTasks } from "@/hooks/use-tasks"
import { Moon, CheckCircle2, Star, ArrowRight, RotateCcw } from "lucide-react"
import { cn } from "@/lib/utils"

const ritualSteps = [
  {
    id: "review",
    title: "Review Today",
    description: "Look at what you accomplished. Celebrate the wins, no matter how small.",
    icon: CheckCircle2,
  },
  {
    id: "capture",
    title: "Capture Open Loops",
    description: "Write down anything still on your mind so you can let it go.",
    icon: Star,
  },
  {
    id: "plan",
    title: "Preview Tomorrow",
    description: "Set your top 3 priorities for tomorrow so you can start fresh.",
    icon: ArrowRight,
  },
]

export default function ShutdownPage() {
  const { doneToday, todayTasks } = useTasks()
  const [completedSteps, setCompletedSteps] = useState<Set<string>>(new Set())
  const [notes, setNotes] = useState("")
  const [tomorrowPriorities, setTomorrowPriorities] = useState(["", "", ""])

  const toggleStep = (id: string) => {
    setCompletedSteps((prev) => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  }

  const allDone = completedSteps.size === ritualSteps.length

  return (
    <div className="p-8 max-w-3xl mx-auto space-y-8">
      <div className="flex items-center gap-3">
        <Moon className="w-6 h-6 text-accent" />
        <h1 className="text-2xl font-bold text-text">Daily Shutdown</h1>
      </div>

      <p className="text-text-muted">
        End your workday with intention. Close the loops so you can truly rest.
      </p>

      {/* Stats */}
      <div className="grid grid-cols-2 gap-4">
        <div className="bg-surface rounded-xl border border-border p-4">
          <p className="text-sm text-text-muted">Completed today</p>
          <p className="text-3xl font-bold text-success mt-1">{doneToday.length}</p>
        </div>
        <div className="bg-surface rounded-xl border border-border p-4">
          <p className="text-sm text-text-muted">Remaining</p>
          <p className="text-3xl font-bold text-text mt-1">{todayTasks.length}</p>
        </div>
      </div>

      {/* Ritual Steps */}
      <div className="space-y-4">
        {ritualSteps.map((step) => {
          const isDone = completedSteps.has(step.id)
          const Icon = step.icon
          return (
            <button
              key={step.id}
              onClick={() => toggleStep(step.id)}
              className={cn(
                "w-full text-left bg-surface rounded-xl border p-5 transition-all",
                isDone
                  ? "border-success bg-green-50"
                  : "border-border hover:shadow-sm"
              )}
            >
              <div className="flex items-start gap-4">
                <div
                  className={cn(
                    "w-10 h-10 rounded-full flex items-center justify-center shrink-0",
                    isDone ? "bg-success text-white" : "bg-surface-alt text-text-muted"
                  )}
                >
                  <Icon className="w-5 h-5" />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-text">{step.title}</h3>
                  <p className="text-sm text-text-muted mt-1">{step.description}</p>

                  {step.id === "capture" && (
                    <textarea
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="What's on your mind?"
                      className="w-full mt-3 p-3 rounded-lg border border-border bg-surface-alt text-sm resize-none h-24 focus:outline-none focus:ring-2 focus:ring-accent"
                      onClick={(e) => e.stopPropagation()}
                    />
                  )}

                  {step.id === "plan" && (
                    <div className="mt-3 space-y-2">
                      {tomorrowPriorities.map((p, i) => (
                        <input
                          key={i}
                          value={p}
                          onChange={(e) => {
                            const next = [...tomorrowPriorities]
                            next[i] = e.target.value
                            setTomorrowPriorities(next)
                          }}
                          placeholder={`Priority ${i + 1}`}
                          className="w-full p-2.5 rounded-lg border border-border bg-surface-alt text-sm focus:outline-none focus:ring-2 focus:ring-accent"
                          onClick={(e) => e.stopPropagation()}
                        />
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </button>
          )
        })}
      </div>

      {/* Done State */}
      {allDone && (
        <div className="bg-accent-light rounded-xl border border-accent/20 p-8 text-center">
          <Moon className="w-12 h-12 text-accent mx-auto mb-4" />
          <h2 className="text-xl font-bold text-text">Workday Complete</h2>
          <p className="text-text-muted mt-2">
            Great job today. Rest well and come back refreshed tomorrow.
          </p>
          <button
            onClick={() => {
              setCompletedSteps(new Set())
              setNotes("")
              setTomorrowPriorities(["", "", ""])
            }}
            className="mt-4 inline-flex items-center gap-2 text-sm text-accent hover:text-accent-hover font-medium"
          >
            <RotateCcw className="w-4 h-4" />
            Start Over
          </button>
        </div>
      )}
    </div>
  )
}
