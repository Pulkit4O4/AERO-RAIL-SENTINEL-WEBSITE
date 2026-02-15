"use client"

import React from "react"
import { useState } from "react"
import { useTransportMode } from "./theme-context"
import { Search, Shield, ArrowRight, AlertTriangle, CheckCircle, XCircle } from "lucide-react"

export function HeroSection() {
  const { mode } = useTransportMode()
  const [url, setUrl] = useState("")
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [showResult, setShowResult] = useState(false)
  const isAviation = mode === "aviation"

  const handleAnalyze = () => {
    if (!url.trim()) return
    setIsAnalyzing(true)
    setShowResult(false)
    setTimeout(() => {
      setIsAnalyzing(false)
      setShowResult(true)
    }, 2500)
  }

  const accentColor = isAviation ? "#2B7CC9" : "#D4885C"

  return (
    <section id="hero" className="relative px-6 pb-16 pt-6">
      <div className="max-w-5xl mx-auto text-center">
        {/* Badge */}
        <div
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full mb-8 text-sm font-bold tracking-wide uppercase"
          style={{
            background: `${accentColor}12`,
            color: accentColor,
            border: `2px solid ${accentColor}30`,
          }}
        >
          <Shield className="w-4 h-4" />
          <span>{isAviation ? "Aviation Fraud Intelligence" : "Railway Fraud Intelligence"}</span>
        </div>

        {/* Main heading */}
        <h1 className="font-heading text-5xl sm:text-6xl lg:text-8xl font-black leading-[0.95] tracking-tight text-[#111] mb-6 text-balance">
          AeroRail{" "}
          <span
            className="transition-colors duration-500 block sm:inline"
            style={{ color: accentColor }}
          >
            Sentinel
          </span>
        </h1>

        <p className="text-lg sm:text-xl leading-relaxed text-[#555] max-w-2xl mx-auto mb-10">
          {isAviation
            ? "AI-powered risk intelligence for the airline B2B ecosystem. From PNR to payment graph, we detect what others overlook."
            : "AI-powered risk intelligence for the railway B2B ecosystem. From Tatkal bots to resale rings, nothing escapes the engine."}
        </p>

        {/* URL Input - Card style */}
        <div className="max-w-2xl mx-auto mb-8">
          <div
            className="card-bordered p-2 flex flex-col sm:flex-row gap-2"
          >
            <div className="relative flex-1">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#999]" />
              <input
                type="url"
                value={url}
                onChange={(e) => {
                  setUrl(e.target.value)
                  if (showResult) setShowResult(false)
                }}
                placeholder="Paste any booking or agency URL..."
                className="w-full pl-12 pr-4 py-4 rounded-xl bg-transparent text-[#111] placeholder:text-[#aaa] text-sm font-medium focus:outline-none"
              />
            </div>
            <button
              type="button"
              onClick={handleAnalyze}
              disabled={isAnalyzing || !url.trim()}
              className="flex items-center justify-center gap-2 px-8 py-4 rounded-xl text-sm font-bold text-white transition-all duration-300 disabled:opacity-40 disabled:cursor-not-allowed hover:shadow-lg active:scale-[0.98] shrink-0"
              style={{ backgroundColor: accentColor }}
            >
              {isAnalyzing ? (
                <>
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  <span>Analyzing...</span>
                </>
              ) : (
                <>
                  <Shield className="w-4 h-4" />
                  <span>Analyse Risk</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </div>
        </div>

        {/* Result card */}
        {showResult && (
          <div className="max-w-2xl mx-auto">
            <div className="card-bordered card-accent-amber p-6 text-left">
              <div className="flex items-start gap-4 mb-4">
                <div className="w-14 h-14 rounded-xl bg-amber-50 flex items-center justify-center shrink-0" style={{ border: "2px solid rgba(0,0,0,0.1)" }}>
                  <AlertTriangle className="w-7 h-7 text-amber-600" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-heading text-xl font-black text-[#111]">Risk Score: 73/100</h3>
                      <p className="text-sm font-bold text-amber-600 uppercase tracking-wider">Suspicious</p>
                    </div>
                    <div
                      className="w-16 h-16 rounded-full flex items-center justify-center"
                      style={{ border: "4px solid #E5A846", background: "rgba(229, 168, 70, 0.08)" }}
                    >
                      <span className="font-heading text-xl font-black text-amber-700">73</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Risk factors */}
              <div className="flex flex-wrap gap-2 mb-4">
                {[
                  { label: "Domain age: 23 days", risk: true },
                  { label: "Pricing anomaly detected", risk: true },
                  { label: "Velocity spike (4x avg)", risk: true },
                  { label: "No IATA accreditation", risk: true },
                  { label: "SSL certificate valid", risk: false },
                ].map((item) => (
                  <span
                    key={item.label}
                    className="inline-flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-full font-bold"
                    style={{
                      background: item.risk ? "rgba(229, 168, 70, 0.1)" : "rgba(34, 197, 94, 0.1)",
                      color: item.risk ? "#92600a" : "#166534",
                      border: `1.5px solid ${item.risk ? "rgba(229, 168, 70, 0.3)" : "rgba(34, 197, 94, 0.3)"}`,
                    }}
                  >
                    {item.risk ? <XCircle className="w-3 h-3" /> : <CheckCircle className="w-3 h-3" />}
                    {item.label}
                  </span>
                ))}
              </div>

              <div className="pt-3 border-t-2 border-[rgba(0,0,0,0.06)]">
                <p className="text-xs font-medium text-[#888]">
                  Explainable AI: SHAP analysis indicates domain_age (32%), pricing_deviation (28%), and booking_velocity (22%) as top contributing features.
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
