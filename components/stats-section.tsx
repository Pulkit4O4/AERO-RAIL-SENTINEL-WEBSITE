"use client"

import { useTransportMode } from "./theme-context"
import { useEffect, useRef, useState } from "react"

const aviationStats = [
  { value: "$12.5B", label: "Annual airline fraud losses" },
  { value: "2.4M+", label: "Threats blocked this year" },
  { value: "99.7%", label: "Detection accuracy" },
  { value: "<50ms", label: "Inference latency" },
]

const railwayStats = [
  { value: "340M+", label: "Tickets flagged annually" },
  { value: "1.8M+", label: "Bot attempts stopped" },
  { value: "98.9%", label: "Tatkal fraud detection" },
  { value: "<35ms", label: "Real-time response" },
]

function AnimatedStat({
  value,
  label,
  index,
}: {
  value: string
  label: string
  index: number
}) {
  const ref = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.3 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  return (
    <div
      ref={ref}
      className={`text-center transition-all duration-700 ${
        visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
      }`}
      style={{ transitionDelay: `${index * 150}ms` }}
    >
      <p className="font-heading text-4xl sm:text-5xl lg:text-6xl font-black text-[#111] mb-2">
        {value}
      </p>
      <p className="text-sm font-medium text-[#555] max-w-[180px] mx-auto leading-relaxed">
        {label}
      </p>
    </div>
  )
}

export function StatsSection() {
  const { mode } = useTransportMode()
  const isAviation = mode === "aviation"
  const stats = isAviation ? aviationStats : railwayStats
  const borderColor = isAviation ? "rgba(43,124,201,0.15)" : "rgba(212,136,92,0.15)"

  return (
    <section className="relative px-6 py-16">
      <div className="max-w-6xl mx-auto">
        <div
          className="rounded-2xl p-10 sm:p-14"
          style={{
            background: isAviation
              ? "rgba(224, 242, 255, 0.6)"
              : "rgba(255, 239, 219, 0.6)",
            border: `2.5px solid ${isAviation ? "rgba(0,0,0,0.8)" : "rgba(0,0,0,0.8)"}`,
            boxShadow: "4px 4px 0 rgba(0,0,0,0.08)",
          }}
        >
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-10">
            {stats.map((stat, i) => (
              <AnimatedStat key={stat.label} {...stat} index={i} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
