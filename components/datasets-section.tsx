"use client"

import React from "react"
import { useTransportMode } from "./theme-context"
import { Database, Globe, FileBarChart, ShieldAlert } from "lucide-react"
import { useEffect, useRef, useState } from "react"

const datasets = [
  {
    icon: Globe,
    title: "Travel Domain Intelligence",
    items: [
      "1.2M+ travel agency domains indexed",
      "WHOIS, SSL, DNS, and registration patterns",
      "Real-time domain reputation scoring",
    ],
  },
  {
    icon: Database,
    title: "Transaction Behavioral Data",
    items: [
      "Booking velocity and session fingerprints",
      "Payment instrument graph relationships",
      "Multi-modal passenger identity records",
    ],
  },
  {
    icon: FileBarChart,
    title: "Pricing & Market Data",
    items: [
      "Historical fare data across 500+ routes",
      "Real-time pricing anomaly baselines",
      "Seasonal and demand-adjusted thresholds",
    ],
  },
  {
    icon: ShieldAlert,
    title: "Fraud Pattern Libraries",
    items: [
      "Labeled fraud cases from partner airlines",
      "Railway fraud incident reports (anonymized)",
      "Synthetic fraud scenarios for model training",
    ],
  },
]

function DatasetCard({
  icon: Icon,
  title,
  items,
  color,
  accentClass,
  index,
}: {
  icon: React.ComponentType<{ className?: string }>
  title: string
  items: string[]
  color: string
  accentClass: string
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
      className={`card-bordered ${accentClass} p-6 transition-all duration-700 ${
        visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
      }`}
      style={{ transitionDelay: `${index * 120}ms` }}
    >
      <div
        className="w-12 h-12 rounded-xl flex items-center justify-center mb-4"
        style={{ backgroundColor: `${color}12`, border: `2px solid ${color}30` }}
      >
        <Icon className="w-6 h-6" style={{ color }} />
      </div>
      <h3 className="font-heading text-xl font-black text-[#111] mb-3">
        {title}
      </h3>
      <ul className="flex flex-col gap-2.5">
        {items.map((item) => (
          <li key={item} className="flex items-start gap-2.5 text-sm text-[#555]">
            <div
              className="w-2 h-2 rounded-full mt-1.5 shrink-0"
              style={{ backgroundColor: color }}
            />
            <span className="leading-relaxed">{item}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}

export function DatasetsSection() {
  const { mode } = useTransportMode()
  const isAviation = mode === "aviation"
  const color = isAviation ? "#2B7CC9" : "#D4885C"
  const accents = isAviation
    ? ["card-accent-blue", "card-accent-teal", "card-accent-teal", "card-accent-blue"]
    : ["card-accent-orange", "card-accent-amber", "card-accent-amber", "card-accent-orange"]

  return (
    <section className="relative px-6 py-24">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="font-heading text-4xl sm:text-5xl font-black text-[#111] mb-4 text-balance tracking-tight">
            Dataset Architecture
          </h2>
          <p className="text-[#666] text-lg max-w-2xl mx-auto leading-relaxed">
            Four distinct data streams feed our detection pipeline. Every model
            is only as good as the signal it trains on.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 gap-5">
          {datasets.map((dataset, i) => (
            <DatasetCard key={dataset.title} {...dataset} color={color} accentClass={accents[i]} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
