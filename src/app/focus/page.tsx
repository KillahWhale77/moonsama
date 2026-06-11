"use client"

import { useState, useEffect, useCallback } from "react"
import { Focus, Play, Pause, RotateCcw, Coffee, Brain, Volume2, VolumeX } from "lucide-react"
import { cn } from "@/lib/utils"

type TimerMode = "work" | "break"

const WORK_MINUTES = 25
const BREAK_MINUTES = 5

export default function FocusPage() {
  const [mode, setMode] = useState<TimerMode>("work")
  const [secondsLeft, setSecondsLeft] = useState(WORK_MINUTES * 60)
  const [isRunning, setIsRunning] = useState(false)
  const [sessions, setSessions] = useState(0)
  const [soundEnabled, setSoundEnabled] = useState(false)

  const toggleTimer = useCallback(() => {
    setIsRunning((prev) => !prev)
  }, [])

  const resetTimer = useCallback(() => {
    setIsRunning(false)
    setSecondsLeft(mode === "work" ? WORK_MINUTES * 60 : BREAK_MINUTES * 60)
  }, [mode])

  const switchMode = useCallback(
    (newMode: TimerMode) => {
      setMode(newMode)
      setIsRunning(false)
      setSecondsLeft(newMode === "work" ? WORK_MINUTES * 60 : BREAK_MINUTES * 60)
    },
    []
  )

  // Play subtle beep
  const playBeep = useCallback(() => {
    if (!soundEnabled) return
    try {
      const ctx = new AudioContext()
      const osc = ctx.createOscillator()
      const gain = ctx.createGain()
      osc.connect(gain)
      gain.connect(ctx.destination)
      osc.frequency.value = 880
      gain.gain.value = 0.1
      osc.start()
      osc.stop(ctx.currentTime + 0.2)
    } catch {
      // Audio not supported
    }
  }, [soundEnabled])

  useEffect(() => {
    if (!isRunning) return
    const interval = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          clearInterval(interval)
          // Timer finished — auto-switch
          if (mode === "work") {
            setSessions((s) => s + 1)
            playBeep()
            setMode("break")
            setSecondsLeft(BREAK_MINUTES * 60)
          } else {
            playBeep()
            setMode("work")
            setSecondsLeft(WORK_MINUTES * 60)
          }
          setIsRunning(false)
          return 0
        }
        return prev - 1
      })
    }, 1000)
    return () => clearInterval(interval)
  }, [isRunning, mode, playBeep])

  const minutes = Math.floor(secondsLeft / 60)
  const seconds = secondsLeft % 60
  const progress =
    mode === "work"
      ? 1 - secondsLeft / (WORK_MINUTES * 60)
      : 1 - secondsLeft / (BREAK_MINUTES * 60)

  return (
    <div className="p-8 max-w-2xl mx-auto space-y-8">
      <div className="flex items-center gap-3">
        <Focus className="w-6 h-6 text-accent" />
        <h1 className="text-2xl font-bold text-text">Focus Mode</h1>
      </div>

      {/* Mode Toggle */}
      <div className="flex items-center justify-center gap-2">
        <button
          onClick={() => switchMode("work")}
          className={cn(
            "flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors",
            mode === "work"
              ? "bg-sidebar-active text-sidebar-text-active"
              : "text-text-muted hover:bg-surface"
          )}
        >
          <Brain className="w-4 h-4" />
          Deep Work
        </button>
        <button
          onClick={() => switchMode("break")}
          className={cn(
            "flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors",
            mode === "break"
              ? "bg-sidebar-active text-sidebar-text-active"
              : "text-text-muted hover:bg-surface"
          )}
        >
          <Coffee className="w-4 h-4" />
          Break
        </button>
      </div>

      {/* Timer Circle */}
      <div className="flex flex-col items-center">
        <div className="relative w-72 h-72">
          <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
            <circle
              cx="50"
              cy="50"
              r="45"
              fill="none"
              stroke="#e2e8f0"
              strokeWidth="3"
            />
            <circle
              cx="50"
              cy="50"
              r="45"
              fill="none"
              stroke={mode === "work" ? "#f97316" : "#22c55e"}
              strokeWidth="3"
              strokeDasharray={`${2 * Math.PI * 45}`}
              strokeDashoffset={`${2 * Math.PI * 45 * (1 - progress)}`}
              strokeLinecap="round"
              className="transition-all duration-1000 ease-linear"
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <div className="text-6xl font-bold text-text tabular-nums">
              {String(minutes).padStart(2, "0")}:{String(seconds).padStart(2, "0")}
            </div>
            <p className="text-sm text-text-muted mt-2">
              {mode === "work" ? "Stay focused" : "Take a breather"}
            </p>
          </div>
        </div>

        {/* Controls */}
        <div className="flex items-center gap-4 mt-6">
          <button
            onClick={toggleTimer}
            className={cn(
              "w-16 h-16 rounded-full flex items-center justify-center text-white transition-all",
              isRunning
                ? "bg-warning hover:bg-yellow-600"
                : mode === "work"
                ? "bg-accent hover:bg-accent-hover"
                : "bg-success hover:bg-green-600"
            )}
          >
            {isRunning ? (
              <Pause className="w-7 h-7" />
            ) : (
              <Play className="w-7 h-7 ml-1" />
            )}
          </button>

          <button
            onClick={resetTimer}
            className="w-12 h-12 rounded-full flex items-center justify-center bg-surface border border-border hover:bg-surface-alt text-text-muted transition-colors"
          >
            <RotateCcw className="w-5 h-5" />
          </button>

          <button
            onClick={() => setSoundEnabled((s) => !s)}
            className={cn(
              "w-12 h-12 rounded-full flex items-center justify-center border transition-colors",
              soundEnabled
                ? "bg-accent text-white border-accent hover:bg-accent-hover"
                : "bg-surface border-border hover:bg-surface-alt text-text-muted"
            )}
            title={soundEnabled ? "Sound on" : "Sound off"}
          >
            {soundEnabled ? (
              <Volume2 className="w-5 h-5" />
            ) : (
              <VolumeX className="w-5 h-5" />
            )}
          </button>
        </div>
      </div>

      {/* Sessions */}
      <div className="bg-surface rounded-xl border border-border p-6 text-center">
        <p className="text-sm text-text-muted">Sessions completed today</p>
        <p className="text-4xl font-bold text-accent mt-2">{sessions}</p>
      </div>
    </div>
  )
}
