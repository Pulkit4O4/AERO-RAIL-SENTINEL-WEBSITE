"use client"

import { useState, useEffect } from "react"
import { useTransportMode } from "./theme-context"
import { Plane, TrainFront, Menu, X, Shield } from "lucide-react"

const navLinks = [
  { label: "How It Works", href: "#how-it-works" },
  { label: "Features", href: "#features" },
  { label: "Architecture", href: "#architecture" },
  { label: "Analyze", href: "#hero" },
]

export function Navigation() {
  const { mode } = useTransportMode()
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const isAviation = mode === "aviation"
  const accentColor = isAviation ? "#2B7CC9" : "#D4885C"

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "py-3"
          : "py-5"
      }`}
      style={{
        background: scrolled
          ? "rgba(255, 255, 255, 0.85)"
          : "transparent",
        backdropFilter: scrolled ? "blur(20px)" : "none",
        borderBottom: scrolled ? "2px solid rgba(0,0,0,0.08)" : "none",
      }}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <a href="#" className="flex items-center gap-2.5 group">
          <div
            className="w-10 h-10 rounded-xl flex items-center justify-center transition-colors duration-500"
            style={{ backgroundColor: `${accentColor}15`, border: `2px solid ${accentColor}30` }}
          >
            <Shield className="w-5 h-5" style={{ color: accentColor }} />
          </div>
          <span className="font-heading font-black text-lg tracking-tight text-[#111]">
            AeroRail{" "}
            <span className="transition-colors duration-500" style={{ color: accentColor }}>
              Sentinel
            </span>
          </span>
        </a>

        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-sm font-bold text-[#555] hover:text-[#111] transition-colors"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#hero"
            className="text-sm font-bold px-6 py-2.5 rounded-xl transition-all duration-500 text-white hover:shadow-lg active:scale-[0.98]"
            style={{ backgroundColor: accentColor, border: "2px solid rgba(0,0,0,0.15)" }}
          >
            Start Analysis
          </a>
        </div>

        <button
          type="button"
          className="md:hidden text-[#111]"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
        >
          {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {mobileOpen && (
        <div
          className="md:hidden mt-2 mx-4 rounded-xl p-4 flex flex-col gap-3"
          style={{
            background: "rgba(255,255,255,0.95)",
            border: "2.5px solid rgba(0,0,0,0.8)",
            boxShadow: "4px 4px 0 rgba(0,0,0,0.08)",
          }}
        >
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-sm font-bold text-[#555] hover:text-[#111] py-2 px-3 rounded-lg hover:bg-[rgba(0,0,0,0.03)] transition-colors"
              onClick={() => setMobileOpen(false)}
            >
              {link.label}
            </a>
          ))}
          <a
            href="#hero"
            className="text-sm font-bold px-5 py-2.5 rounded-xl text-center text-white"
            style={{ backgroundColor: accentColor }}
            onClick={() => setMobileOpen(false)}
          >
            Start Analysis
          </a>
        </div>
      )}
    </nav>
  )
}
