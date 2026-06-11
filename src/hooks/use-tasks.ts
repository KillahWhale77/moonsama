"use client"

import { useState, useEffect, useCallback } from "react"

export type Priority = "low" | "medium" | "high"
export type Status = "todo" | "in_progress" | "done"

export interface Task {
  id: string
  title: string
  description?: string
  status: Status
  priority: Priority
  dueDate?: string
  tags: string[]
  createdAt: string
  completedAt?: string
  channel?: string
  estimatedMinutes?: number
}

const STORAGE_KEY = "moonsama-tasks"

function generateId(): string {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 9)
}

function getInitialTasks(): Task[] {
  if (typeof window === "undefined") return []
  const stored = localStorage.getItem(STORAGE_KEY)
  if (stored) {
    try {
      return JSON.parse(stored)
    } catch {
      return []
    }
  }
  return [
    {
      id: generateId(),
      title: "Plan your day",
      description: "Review calendar and set top 3 priorities",
      status: "todo",
      priority: "high",
      tags: ["planning"],
      createdAt: new Date().toISOString(),
      channel: "Daily Planning",
      estimatedMinutes: 15,
    },
    {
      id: generateId(),
      title: "Deep work session",
      description: "Focus on the most important task",
      status: "todo",
      priority: "high",
      tags: ["focus"],
      createdAt: new Date().toISOString(),
      channel: "Work",
      estimatedMinutes: 90,
    },
    {
      id: generateId(),
      title: "Review emails",
      status: "done",
      priority: "medium",
      tags: ["admin"],
      createdAt: new Date().toISOString(),
      completedAt: new Date().toISOString(),
      channel: "Admin",
      estimatedMinutes: 20,
    },
  ]
}

export function useTasks() {
  const [tasks, setTasks] = useState<Task[]>([])
  const [loaded, setLoaded] = useState(false)

  useEffect(() => {
    setTasks(getInitialTasks())
    setLoaded(true)
  }, [])

  useEffect(() => {
    if (loaded) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks))
    }
  }, [tasks, loaded])

  const addTask = useCallback(
    (task: Omit<Task, "id" | "createdAt">) => {
      const newTask: Task = {
        ...task,
        id: generateId(),
        createdAt: new Date().toISOString(),
      }
      setTasks((prev) => [newTask, ...prev])
      return newTask.id
    },
    []
  )

  const updateTask = useCallback((id: string, updates: Partial<Task>) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, ...updates } : t))
    )
  }, [])

  const toggleTask = useCallback((id: string) => {
    setTasks((prev) =>
      prev.map((t) => {
        if (t.id !== id) return t
        const isDone = t.status === "done"
        return {
          ...t,
          status: isDone ? "todo" : "done",
          completedAt: isDone ? undefined : new Date().toISOString(),
        }
      })
    )
  }, [])

  const deleteTask = useCallback((id: string) => {
    setTasks((prev) => prev.filter((t) => t.id !== id))
  }, [])

  const todayTasks = tasks.filter((t) => {
    if (t.status === "done") return false
    if (!t.dueDate) return true
    const today = new Date().toISOString().slice(0, 10)
    return t.dueDate <= today
  })

  const doneToday = tasks.filter(
    (t) =>
      t.status === "done" &&
      t.completedAt?.slice(0, 10) === new Date().toISOString().slice(0, 10)
  )

  return {
    tasks,
    todayTasks,
    doneToday,
    loaded,
    addTask,
    updateTask,
    toggleTask,
    deleteTask,
  }
}
