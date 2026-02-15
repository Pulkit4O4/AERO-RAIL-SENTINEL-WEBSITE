"use client"

import React from "react"
import { useTransportMode } from "./theme-context"
import { Link2, Cpu, ShieldCheck, FileText } from "lucide-react"
import { useEffect, useRef, useState } from "react"

const steps = [
  {
    icon: Link2,
    step: "01",
    title: "Submit URL",
    description:
      "Paste any booking portal, agency website, or OTA link. Our crawler extracts metadata, pricing structures, and domain intelligence in real-time.",
  },
  {
    icon: Cpu,
    step: "02",
    title: "AI Processing",
    description:
      "Six models run simultaneously. Ensemble classifiers score the transaction while anomaly detectors flag statistical outliers across 200+ features.",
  },
  {
    icon: ShieldCheck,
    step: "03",
    title: "Risk Assessment",
    description:
      "A composite risk score (0-100) with granular breakdown. Safe, Suspicious, or High Risk. Every decision comes with an explainable reasoning chain.",
  },
  {
    icon: FileText,
    step: "04",
    title: "Actionable Report",
    description:
      "Domain age, pricing anomalies, velocity patterns, cross-modal links, device mismatches. A full audit trail that compliance teams can actually use.",
  },
]

function StepCard({
  icon: Icon,
  step,
  title,
  description,
  color,
  index,
}: {
  icon: React.ComponentType<{ className?: string }>
  step: string
  title: string
  description: string
  color: string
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
      { threshold: 0.2 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  return (
    <div
      ref={ref}
      className={`card-bordered p-6 transition-all duration-700 ${
        visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
      }`}
      style={{ transitionDelay: `${index * 150}ms`, borderTopColor: color, borderTopWidth: "4px" }}
    >
      <div className="flex items-center gap-3 mb-4">
        <div
          className="w-12 h-12 rounded-xl flex items-center justify-center"
          style={{ backgroundColor: `${color}12`, border: `2px solid ${color}30` }}
        >
          <Icon className="w-6 h-6" style={{ color }} />
        </div>
        <div
          className="w-10 h-10 rounded-full flex items-center justify-center font-heading font-black text-sm text-white"
          style={{ backgroundColor: color }}
        >
          {step}
        </div>
      </div>

      <h3 className="font-heading text-xl font-black text-[#111] mb-2">
        {title}
      </h3>
      <p className="text-sm leading-relaxed text-[#555]">
        {description}
      </p>
    </div>
  )
}

export function HowItWorks() {
  const { mode } = useTransportMode()
  const color = mode === "aviation" ? "#2B7CC9" : "#D4885C"

  return (
    <section id="how-it-works" className="relative px-6 py-24">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="font-heading text-4xl sm:text-5xl font-black text-[#111] mb-4 text-balance tracking-tight">
            How It Works
          </h2>
          <p className="text-[#666] text-lg max-w-2xl mx-auto leading-relaxed">
            Four steps from URL to verdict. The entire pipeline runs in under 50
            milliseconds, so fraud gets caught at booking time, not during reconciliation.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {steps.map((step, i) => (
            <StepCard
              key={step.step}
              {...step}
              color={color}
              index={i}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
