"use client"

import { useTransportMode } from "./theme-context"
import { Plane, TrainFront } from "lucide-react"

export function ModeSwitcher() {
  const { mode, setMode, isTransitioning } = useTransportMode()

  return (
    <div className="flex items-center justify-center pt-28 pb-6 relative z-10">
      <div
        className="rounded-2xl p-1.5 flex items-center gap-1.5"
        style={{
          background: "rgba(255,255,255,0.9)",
          border: "2.5px solid rgba(0,0,0,0.8)",
          boxShadow: "3px 3px 0 rgba(0,0,0,0.08)",
        }}
      >
        <button
          type="button"
          onClick={() => setMode("aviation")}
          disabled={isTransitioning}
          className={`relative flex items-center gap-2.5 px-7 py-3.5 rounded-xl text-sm font-black transition-all duration-500 ${
            mode === "aviation"
              ? "bg-[#2B7CC9] text-white shadow-md"
              : "text-[#666] hover:text-[#111] hover:bg-[rgba(0,0,0,0.04)]"
          }`}
          aria-label="Switch to aviation mode"
        >
          <Plane className={`w-5 h-5 transition-transform duration-500 ${mode === "aviation" ? "rotate-0" : "-rotate-12"}`} />
          <span>Aviation</span>
        </button>

        <button
          type="button"
          onClick={() => setMode("railway")}
          disabled={isTransitioning}
          className={`relative flex items-center gap-2.5 px-7 py-3.5 rounded-xl text-sm font-black transition-all duration-500 ${
            mode === "railway"
              ? "bg-[#D4885C] text-white shadow-md"
              : "text-[#666] hover:text-[#111] hover:bg-[rgba(0,0,0,0.04)]"
          }`}
          aria-label="Switch to railway mode"
        >
          <TrainFront className={`w-5 h-5 transition-transform duration-500 ${mode === "railway" ? "rotate-0" : "rotate-6"}`} />
          <span>Railway</span>
        </button>
      </div>
    </div>
  )
}
