"use client"

import React from "react"

import { useTransportMode } from "./theme-context"
import {
  Gauge,
  Link2,
  Fingerprint,
  CreditCard,
  RotateCcw,
  Building2,
  Users,
  Bot,
  RefreshCw,
  MapPin,
  UserCheck,
  Network,
} from "lucide-react"
import { useEffect, useRef, useState } from "react"

const aviationFeatures = [
  {
    icon: Gauge,
    title: "Agency Velocity Monitoring",
    description:
      "Track booking frequency patterns across agencies. Flag abnormal bursts that signal automated fraud or credential stuffing.",
    accent: "blue",
  },
  {
    icon: Link2,
    title: "Multi-PNR Correlation",
    description:
      "Cross-reference passenger name records across airlines. Detect identity reuse, phantom bookings, and coordinated fraud rings.",
    accent: "teal",
  },
  {
    icon: Fingerprint,
    title: "Device Fingerprinting",
    description:
      "Browser, OS, screen resolution, timezone. We build a composite device identity that persists across sessions.",
    accent: "blue",
  },
  {
    icon: CreditCard,
    title: "Card Testing Detection",
    description:
      "Identify low-value probe transactions that precede large fraudulent bookings. Catch stolen cards before the damage scales.",
    accent: "teal",
  },
  {
    icon: RotateCcw,
    title: "Refund Loop Abuse",
    description:
      "Spot systematic book-and-cancel patterns. From phantom itineraries to refund timing exploits, every loop gets flagged.",
    accent: "blue",
  },
  {
    icon: Building2,
    title: "Fake OTA Identification",
    description:
      "Domain age, WHOIS data, SSL certificate analysis. We score travel agencies on legitimacy before a single ticket is sold.",
    accent: "teal",
  },
]

const railwayFeatures = [
  {
    icon: Users,
    title: "Bulk Seat Hoarding",
    description:
      "Detect mass reservation patterns designed to hold and resell seats. Block scalper networks before they corner supply.",
    accent: "orange",
  },
  {
    icon: Bot,
    title: "Tatkal Bot Detection",
    description:
      "Behavioral analysis of booking speed, mouse movements, and form-fill timing. Separate humans from automation at scale.",
    accent: "amber",
  },
  {
    icon: RefreshCw,
    title: "Refund Resale Rings",
    description:
      "Track tickets that cycle through cancellation and rebooking. Expose organized resale operations hiding behind legitimate accounts.",
    accent: "orange",
  },
  {
    icon: MapPin,
    title: "Cross-City Pattern Analysis",
    description:
      "Correlate booking patterns across routes and stations. Identify coordinated fraud that spans geographic boundaries.",
    accent: "amber",
  },
  {
    icon: UserCheck,
    title: "Passenger Name Rotation",
    description:
      "Flag accounts that systematically rotate passenger identities. Detect identity farms and synthetic traveler profiles.",
    accent: "orange",
  },
  {
    icon: Network,
    title: "Payment Graph Analysis",
    description:
      "Map payment instrument relationships. Shared cards, wallets, and bank accounts reveal hidden connections between accounts.",
    accent: "amber",
  },
]

const accentColors: Record<string, string> = {
  blue: "#2B7CC9",
  teal: "#2BBBC9",
  orange: "#D4885C",
  amber: "#E5A846",
}

function FeatureCard({
  icon: Icon,
  title,
  description,
  accent,
  index,
}: {
  icon: React.ComponentType<{ className?: string }>
  title: string
  description: string
  accent: string
  index: number
}) {
  const ref = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)
  const color = accentColors[accent]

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
      className={`card-bordered card-accent-${accent} p-6 transition-all duration-700 group ${
        visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
      }`}
      style={{ transitionDelay: `${index * 100}ms` }}
    >
      <div className="flex items-start gap-4">
        <div
          className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-110"
          style={{ backgroundColor: `${color}15`, border: `2px solid ${color}30` }}
        >
          <Icon className="w-6 h-6" style={{ color }} />
        </div>
        <div>
          <h3 className="font-heading text-lg font-bold text-[#1a1a1a] mb-2">
            {title}
          </h3>
          <p className="text-sm leading-relaxed text-[#555]">
            {description}
          </p>
        </div>
      </div>
    </div>
  )
}

export function FeaturesSection() {
  const { mode } = useTransportMode()
  const isAviation = mode === "aviation"
  const features = isAviation ? aviationFeatures : railwayFeatures
  const color = isAviation ? "#2B7CC9" : "#D4885C"

  return (
    <section id="features" className="relative px-6 py-24">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="font-heading text-4xl sm:text-5xl font-black text-[#111] mb-4 text-balance tracking-tight">
            {isAviation
              ? "Aviation Detection Suite"
              : "Railway Detection Suite"}
          </h2>
          <p className="text-[#666] text-lg max-w-2xl mx-auto leading-relaxed">
            {isAviation
              ? "Six layers of defense for every airline transaction. The correlation nobody else checks."
              : "From station to station, every booking passes through our detection mesh. Pattern recognition that adapts faster than fraudsters evolve."}
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-5">
          {features.map((feature, i) => (
            <FeatureCard key={feature.title} {...feature} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
