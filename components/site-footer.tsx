"use client"

import { useTransportMode } from "./theme-context"
import { Shield, Github, Twitter, Mail } from "lucide-react"

const footerLinks = {
  Product: ["URL Analyzer", "Risk Dashboard", "API Access", "Integrations"],
  Research: ["Model Architecture", "Dataset Types", "Benchmarks", "Whitepapers"],
  Company: ["About", "Team", "Careers", "Contact"],
  Legal: ["Privacy", "Terms", "Security", "Compliance"],
}

export function SiteFooter() {
  const { mode } = useTransportMode()
  const isAviation = mode === "aviation"
  const color = isAviation ? "#2B7CC9" : "#D4885C"

  return (
    <footer className="relative px-6 pt-20 pb-8">
      <div className="max-w-7xl mx-auto">
        {/* CTA Banner */}
        <div
          className="card-bordered p-10 sm:p-14 mb-20 text-center relative overflow-hidden"
          style={{
            background: isAviation
              ? "linear-gradient(135deg, rgba(43,124,201,0.08) 0%, rgba(224,242,255,0.5) 100%)"
              : "linear-gradient(135deg, rgba(212,136,92,0.08) 0%, rgba(255,239,219,0.5) 100%)",
          }}
        >
          <h2 className="font-heading text-3xl sm:text-4xl font-black text-[#111] mb-4 text-balance">
            Ready to secure your booking pipeline?
          </h2>
          <p className="text-[#555] text-base mb-8 max-w-lg mx-auto leading-relaxed">
            Start analyzing URLs in seconds. No integration required for the
            first 1,000 scans.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <a
              href="#hero"
              className="px-8 py-3.5 rounded-xl font-bold text-sm text-white transition-all hover:shadow-lg hover:-translate-y-0.5 active:scale-[0.98]"
              style={{ backgroundColor: color, border: "2px solid rgba(0,0,0,0.15)" }}
            >
              Start Free Analysis
            </a>
            <a
              href="#how-it-works"
              className="px-8 py-3.5 rounded-xl font-bold text-sm text-[#111] transition-all hover:bg-[rgba(0,0,0,0.04)]"
              style={{ border: "2.5px solid rgba(0,0,0,0.8)" }}
            >
              View Documentation
            </a>
          </div>
        </div>

        {/* Footer grid */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 mb-12">
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div
                className="w-9 h-9 rounded-lg flex items-center justify-center"
                style={{ backgroundColor: `${color}15`, border: `2px solid ${color}30` }}
              >
                <Shield className="w-4 h-4" style={{ color }} />
              </div>
              <span className="font-heading font-black text-sm text-[#111]">
                AeroRail Sentinel
              </span>
            </div>
            <p className="text-sm text-[#666] leading-relaxed mb-4">
              AI fraud detection for the travel industry. Built by researchers,
              trusted by enterprises.
            </p>
            <div className="flex items-center gap-3">
              {[Github, Twitter, Mail].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-9 h-9 rounded-lg flex items-center justify-center text-[#555] hover:text-[#111] transition-colors"
                  style={{ border: "2px solid rgba(0,0,0,0.12)" }}
                  aria-label={Icon === Github ? "GitHub" : Icon === Twitter ? "Twitter" : "Email"}
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h4 className="text-sm font-black text-[#111] mb-4 uppercase tracking-wider">
                {category}
              </h4>
              <ul className="flex flex-col gap-2.5">
                {links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-sm text-[#666] hover:text-[#111] transition-colors font-medium"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div
          className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4"
          style={{ borderTop: "2.5px solid rgba(0,0,0,0.08)" }}
        >
          <p className="text-xs font-bold text-[#888]">
            2026 AeroRail Sentinel. Built for the hackathon. Designed for production.
          </p>
          <p className="text-xs font-bold text-[#888]">
            Hybrid AI Engine v2.1 - Research Preview
          </p>
        </div>
      </div>
    </footer>
  )
}
