"use client"

import { createContext, useContext, useState, useCallback, type ReactNode } from "react"

type TransportMode = "aviation" | "railway"

interface ThemeContextType {
  mode: TransportMode
  setMode: (mode: TransportMode) => void
  isTransitioning: boolean
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined)

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [mode, setModeState] = useState<TransportMode>("aviation")
  const [isTransitioning, setIsTransitioning] = useState(false)

  const setMode = useCallback((newMode: TransportMode) => {
    if (newMode === mode) return
    setIsTransitioning(true)
    setTimeout(() => {
      setModeState(newMode)
      setTimeout(() => setIsTransitioning(false), 600)
    }, 300)
  }, [mode])

  return (
    <ThemeContext.Provider value={{ mode, setMode, isTransitioning }}>
      {children}
    </ThemeContext.Provider>
  )
}

export function useTransportMode() {
  const ctx = useContext(ThemeContext)
  if (!ctx) throw new Error("useTransportMode must be used within ThemeProvider")
  return ctx
}
