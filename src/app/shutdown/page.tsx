"use client"

import { useState, useEffect } from "react"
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

const STORAGE_KEY = "moonsama-shutdown"

interface ShutdownData {
  completedSteps: string[]
  notes: string
  tomorrowPriorities: string[]
  date: string
}

function getTodayStr() {
  return new Date().toISOString().slice(0, 10)
}

function loadData(): ShutdownData {
  if (typeof window === "undefined") {
    return { completedSteps: [], notes: "", tomorrowPriorities: ["", "", ""], date: getTodayStr() }
  }
  const raw = localStorage.getItem(STORAGE_KEY)
  if (raw) {
    try {
      const parsed = JSON.parse(raw) as ShutdownData
      // Reset if it's a new day
      if (parsed.date !== getTodayStr()) {
        return { completedSteps: [], notes: "", tomorrowPriorities: ["", "", ""], date: getTodayStr() }
      }
      return parsed
    } catch {
      // ignore
    }
  }
  return { completedSteps: [], notes: "", tomorrowPriorities: ["", "", ""], date: getTodayStr() }
}

function saveData(data: ShutdownData) {
  if (typeof window === "undefined") return
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data))
}

export default function ShutdownPage() {
  const { doneToday, todayTasks } = useTasks()
  const [completedSteps, setCompletedSteps] = useState<Set<string>>(new Set())
  const [notes, setNotes] = useState("")
  const [tomorrowPriorities, setTomorrowPriorities] = useState(["", "", ""])
  const [loaded, setLoaded] = useState(false)

  // Load from localStorage on mount
  useEffect(() => {
    const data = loadData()
    setCompletedSteps(new Set(data.completedSteps))
    setNotes(data.notes)
    setTomorrowPriorities(data.tomorrowPriorities)
    setLoaded(true)
  }, [])

  // Persist to localStorage whenever state changes
  useEffect(() => {
    if (!loaded) return
    saveData({
      completedSteps: Array.from(completedSteps),
      notes,
      tomorrowPriorities,
      date: getTodayStr(),
    })
  }, [completedSteps, notes, tomorrowPriorities, loaded])

  const toggleStep = (id: string) => {
    setCompletedSteps((prev) => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  }

  const allDone = completedSteps.size === ritualSteps.length

  if (!loaded) return null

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
