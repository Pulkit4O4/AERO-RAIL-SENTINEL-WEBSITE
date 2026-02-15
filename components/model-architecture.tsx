"use client"

import React from "react"
import { useTransportMode } from "./theme-context"
import { Brain, Layers, TreePine, Cpu, Activity, ScanEye } from "lucide-react"
import { useEffect, useRef, useState } from "react"

const models = [
  {
    icon: TreePine,
    name: "Ensemble Learning",
    stack: "Random Forest + XGBoost + SVM",
    description:
      "Three classifiers, one vote. Ensemble methods reduce false positives by cross-validating predictions across fundamentally different learning paradigms.",
  },
  {
    icon: Brain,
    name: "Anomaly Detection",
    stack: "Isolation Forest + Autoencoder + LOF",
    description:
      "Unsupervised outlier detection that learns what normal looks like, then flags everything that deviates. No labeled fraud data required to start.",
  },
  {
    icon: Cpu,
    name: "Device Fingerprinting",
    stack: "Browser + OS + Canvas + WebGL",
    description:
      "Composite device identity that persists across sessions and VPNs. Over 40 signals combined into a single fingerprint hash.",
  },
  {
    icon: Activity,
    name: "Behavioral Velocity",
    stack: "Time-series + Session analysis",
    description:
      "Booking speed, navigation patterns, form-fill cadence. Human behavior has a rhythm, and bots cannot replicate it.",
  },
  {
    icon: Layers,
    name: "Cross-Modal Correlation",
    stack: "Airline + Railway data fusion",
    description:
      "The correlation nobody else checks. Fraudsters who exploit airline systems often operate in railways too. We connect both datasets.",
  },
  {
    icon: ScanEye,
    name: "Explainable AI Layer",
    stack: "SHAP + LIME interpretability",
    description:
      "Every risk score comes with a reason. Feature importance, decision paths, and confidence intervals that auditors actually trust.",
  },
]

function ModelCard({
  icon: Icon,
  name,
  stack,
  description,
  color,
  accentClass,
  index,
}: {
  icon: React.ComponentType<{ className?: string }>
  name: string
  stack: string
  description: string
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
      { threshold: 0.15 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  return (
    <div
      ref={ref}
      className={`card-bordered ${accentClass} p-6 transition-all duration-700 group ${
        visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
      }`}
      style={{ transitionDelay: `${index * 100}ms` }}
    >
      <div className="flex items-start gap-4">
        <div
          className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-110"
          style={{ backgroundColor: `${color}12`, border: `2px solid ${color}30` }}
        >
          <Icon className="w-6 h-6" style={{ color }} />
        </div>
        <div>
          <h3 className="font-heading text-lg font-black text-[#111] mb-0.5">
            {name}
          </h3>
          <p
            className="text-xs font-mono font-bold mb-2 transition-colors duration-500"
            style={{ color }}
          >
            {stack}
          </p>
          <p className="text-sm leading-relaxed text-[#555]">
            {description}
          </p>
        </div>
      </div>
    </div>
  )
}

export function ModelArchitecture() {
  const { mode } = useTransportMode()
  const isAviation = mode === "aviation"
  const color = isAviation ? "#2B7CC9" : "#D4885C"
  const accents = isAviation
    ? ["card-accent-blue", "card-accent-teal", "card-accent-blue", "card-accent-teal", "card-accent-blue", "card-accent-teal"]
    : ["card-accent-orange", "card-accent-amber", "card-accent-orange", "card-accent-amber", "card-accent-orange", "card-accent-amber"]

  return (
    <section id="architecture" className="relative px-6 py-24">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="font-heading text-4xl sm:text-5xl font-black text-[#111] mb-4 text-balance tracking-tight">
            Hybrid AI Architecture
          </h2>
          <p className="text-[#666] text-lg max-w-2xl mx-auto leading-relaxed">
            Six specialized models working in concert. Each handles a different
            dimension of fraud, but the real power is in how they talk to each other.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-5">
          {models.map((model, i) => (
            <ModelCard key={model.name} {...model} color={color} accentClass={accents[i]} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
