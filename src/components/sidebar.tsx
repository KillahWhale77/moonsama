"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useState } from "react"
import {
  LayoutDashboard,
  ListTodo,
  CalendarDays,
  Focus,
  Moon,
  Settings,
  Plus,
  X,
} from "lucide-react"
import { cn } from "@/lib/utils"

const navItems = [
  { href: "/", label: "Today", icon: LayoutDashboard },
  { href: "/tasks", label: "Tasks", icon: ListTodo },
  { href: "/calendar", label: "Calendar", icon: CalendarDays },
  { href: "/focus", label: "Focus", icon: Focus },
  { href: "/shutdown", label: "Shutdown", icon: Moon },
]

export function Sidebar() {
  const pathname = usePathname()
  const [settingsOpen, setSettingsOpen] = useState(false)

  const handleAddTask = () => {
    // If not on Today or Tasks, navigate to Today first
    if (pathname !== "/" && pathname !== "/tasks") {
      window.location.href = "/#add"
      return
    }
    // Dispatch event so QuickAdd can focus itself
    window.dispatchEvent(new CustomEvent("moonsama:focus-add"))
    // Also scroll to top of main content smoothly
    const main = document.querySelector("main")
    if (main) main.scrollTo({ top: 0, behavior: "smooth" })
  }

  return (
    <>
      <aside className="w-64 h-screen bg-sidebar text-sidebar-text flex flex-col fixed left-0 top-0 z-40">
        {/* Logo */}
        <div className="px-5 py-6 flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-accent flex items-center justify-center">
            <Moon className="w-5 h-5 text-white" />
          </div>
          <span className="text-sidebar-text-active font-semibold text-lg tracking-tight">
            Moonsama
          </span>
        </div>

        {/* Add Task Button */}
        <div className="px-4 mb-4">
          <button
            onClick={handleAddTask}
            className="w-full flex items-center justify-center gap-2 bg-accent hover:bg-accent-hover text-white rounded-lg py-2.5 px-4 text-sm font-medium transition-colors"
          >
            <Plus className="w-4 h-4" />
            Add Task
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-3 space-y-1">
          {navItems.map((item) => {
            const isActive = pathname === item.href
            const Icon = item.icon
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors",
                  isActive
                    ? "bg-sidebar-active text-sidebar-text-active"
                    : "hover:bg-sidebar-hover text-sidebar-text"
                )}
              >
                <Icon className={cn("w-5 h-5", isActive && "text-accent")} />
                {item.label}
              </Link>
            )
          })}
        </nav>

        {/* Bottom */}
        <div className="p-3 border-t border-sidebar-hover">
          <button
            onClick={() => setSettingsOpen(true)}
            className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium hover:bg-sidebar-hover text-sidebar-text w-full transition-colors"
          >
            <Settings className="w-5 h-5" />
            Settings
          </button>
        </div>
      </aside>

      {/* Settings Modal */}
      {settingsOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
          <div className="bg-surface rounded-xl border border-border shadow-xl w-full max-w-md mx-4 p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold text-text">Settings</h2>
              <button
                onClick={() => setSettingsOpen(false)}
                className="p-1.5 rounded-lg hover:bg-surface-alt text-text-muted transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <p className="text-text-muted text-sm">
              More settings coming soon — dark mode, data export, and integrations.
            </p>
            <div className="pt-2">
              <button
                onClick={() => {
                  if (confirm("Clear all tasks and reset to demo data?")) {
                    localStorage.removeItem("moonsama-tasks")
                    localStorage.removeItem("moonsama-shutdown")
                    window.location.reload()
                  }
                }}
                className="w-full py-2.5 px-4 rounded-lg border border-danger text-danger hover:bg-red-50 text-sm font-medium transition-colors"
              >
                Reset All Data
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
