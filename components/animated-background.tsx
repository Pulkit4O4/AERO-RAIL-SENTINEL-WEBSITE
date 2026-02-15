"use client"

import { useTransportMode } from "./theme-context"
import { useEffect, useRef } from "react"

export function AnimatedBackground() {
  const { mode, isTransitioning } = useTransportMode()
  const isAviation = mode === "aviation"
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const animationRef = useRef<number>(0)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext("2d")
    if (!ctx) return

    const resize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }
    resize()
    window.addEventListener("resize", resize)

    let frame = 0

    const drawAviationScene = () => {
      const w = canvas.width
      const h = canvas.height

      // Sky gradient - sunrise light blue
      const skyGrad = ctx.createLinearGradient(0, 0, 0, h)
      skyGrad.addColorStop(0, "#C5E8FF")
      skyGrad.addColorStop(0.3, "#E0F2FF")
      skyGrad.addColorStop(0.6, "#F0F8FF")
      skyGrad.addColorStop(1, "#FFFFFF")
      ctx.fillStyle = skyGrad
      ctx.fillRect(0, 0, w, h)

      // Sun glow in top-right area
      const sunX = w * 0.78
      const sunY = h * 0.12
      const sunGrad = ctx.createRadialGradient(sunX, sunY, 10, sunX, sunY, 200)
      sunGrad.addColorStop(0, "rgba(255, 230, 180, 0.5)")
      sunGrad.addColorStop(0.3, "rgba(255, 240, 200, 0.25)")
      sunGrad.addColorStop(1, "transparent")
      ctx.fillStyle = sunGrad
      ctx.fillRect(0, 0, w, h)

      // Clouds - soft wispy shapes
      const drawCloud = (cx: number, cy: number, size: number, alpha: number) => {
        ctx.globalAlpha = alpha
        ctx.fillStyle = "#FFFFFF"
        ctx.beginPath()
        ctx.ellipse(cx, cy, size * 1.4, size * 0.5, 0, 0, Math.PI * 2)
        ctx.fill()
        ctx.beginPath()
        ctx.ellipse(cx - size * 0.6, cy + size * 0.1, size * 0.9, size * 0.4, 0, 0, Math.PI * 2)
        ctx.fill()
        ctx.beginPath()
        ctx.ellipse(cx + size * 0.7, cy + size * 0.05, size, size * 0.45, 0, 0, Math.PI * 2)
        ctx.fill()
        ctx.globalAlpha = 1
      }

      // Drifting clouds
      const t = frame * 0.3
      drawCloud(((t * 0.5) % (w + 400)) - 200, h * 0.15, 60, 0.5)
      drawCloud(((t * 0.35 + 500) % (w + 400)) - 200, h * 0.25, 80, 0.35)
      drawCloud(((t * 0.4 + 900) % (w + 400)) - 200, h * 0.35, 50, 0.4)
      drawCloud(((t * 0.25 + 300) % (w + 400)) - 200, h * 0.08, 70, 0.3)

      // Flight path dashed lines
      ctx.setLineDash([10, 15])
      ctx.strokeStyle = "rgba(43, 124, 201, 0.08)"
      ctx.lineWidth = 1.5
      ctx.beginPath()
      ctx.moveTo(0, h * 0.3)
      ctx.quadraticCurveTo(w * 0.5, h * 0.15, w, h * 0.35)
      ctx.stroke()
      ctx.setLineDash([])

      // Airplane with smoke trail
      const planeProgress = ((frame * 0.4) % (w + 300)) - 150
      const planeY = h * 0.22 + Math.sin(frame * 0.02) * 15

      // Smoke / contrail behind plane
      for (let i = 0; i < 30; i++) {
        const smokeX = planeProgress - i * 12
        const smokeY = planeY + 3 + Math.sin(i * 0.3 + frame * 0.03) * 3
        const smokeAlpha = Math.max(0, 0.25 - i * 0.008)
        const smokeSize = 4 + i * 0.8
        ctx.globalAlpha = smokeAlpha
        ctx.fillStyle = "rgba(255,255,255,0.9)"
        ctx.beginPath()
        ctx.arc(smokeX, smokeY, smokeSize, 0, Math.PI * 2)
        ctx.fill()
      }
      // Second trail (dual engine)
      for (let i = 0; i < 25; i++) {
        const smokeX = planeProgress - i * 11
        const smokeY = planeY + 10 + Math.sin(i * 0.25 + frame * 0.025) * 2
        const smokeAlpha = Math.max(0, 0.2 - i * 0.008)
        const smokeSize = 3 + i * 0.7
        ctx.globalAlpha = smokeAlpha
        ctx.fillStyle = "rgba(220,235,255,0.8)"
        ctx.beginPath()
        ctx.arc(smokeX, smokeY, smokeSize, 0, Math.PI * 2)
        ctx.fill()
      }
      ctx.globalAlpha = 1

      // Draw airplane silhouette
      ctx.save()
      ctx.translate(planeProgress, planeY)
      ctx.scale(0.55, 0.55)
      // Fuselage
      ctx.fillStyle = "rgba(43, 124, 201, 0.6)"
      ctx.beginPath()
      ctx.ellipse(0, 0, 38, 8, 0, 0, Math.PI * 2)
      ctx.fill()
      // Wings
      ctx.beginPath()
      ctx.moveTo(-5, -2)
      ctx.lineTo(-18, -28)
      ctx.lineTo(8, -28)
      ctx.lineTo(12, -2)
      ctx.fill()
      ctx.beginPath()
      ctx.moveTo(-5, 2)
      ctx.lineTo(-18, 28)
      ctx.lineTo(8, 28)
      ctx.lineTo(12, 2)
      ctx.fill()
      // Tail
      ctx.beginPath()
      ctx.moveTo(-34, -1)
      ctx.lineTo(-44, -16)
      ctx.lineTo(-30, -16)
      ctx.lineTo(-28, -1)
      ctx.fill()
      ctx.restore()
    }

    const drawRailwayScene = () => {
      const w = canvas.width
      const h = canvas.height

      // Sunset gradient - warm golden hour
      const sunsetGrad = ctx.createLinearGradient(0, 0, 0, h)
      sunsetGrad.addColorStop(0, "#FFD4A8")
      sunsetGrad.addColorStop(0.15, "#FFDFBC")
      sunsetGrad.addColorStop(0.35, "#FFEFDB")
      sunsetGrad.addColorStop(0.6, "#FFF5EC")
      sunsetGrad.addColorStop(1, "#FFFBF7")
      ctx.fillStyle = sunsetGrad
      ctx.fillRect(0, 0, w, h)

      // Large sunset sun
      const sunX = w * 0.5
      const sunY = h * 0.13
      const sunGlow = ctx.createRadialGradient(sunX, sunY, 20, sunX, sunY, 250)
      sunGlow.addColorStop(0, "rgba(255, 200, 100, 0.6)")
      sunGlow.addColorStop(0.3, "rgba(255, 180, 80, 0.3)")
      sunGlow.addColorStop(0.6, "rgba(255, 160, 60, 0.1)")
      sunGlow.addColorStop(1, "transparent")
      ctx.fillStyle = sunGlow
      ctx.fillRect(0, 0, w, h)

      // Sun disk
      ctx.fillStyle = "rgba(255, 210, 130, 0.5)"
      ctx.beginPath()
      ctx.arc(sunX, sunY, 45, 0, Math.PI * 2)
      ctx.fill()

      // Distant hills silhouette
      ctx.fillStyle = "rgba(212, 136, 92, 0.08)"
      ctx.beginPath()
      ctx.moveTo(0, h * 0.45)
      ctx.quadraticCurveTo(w * 0.15, h * 0.35, w * 0.3, h * 0.42)
      ctx.quadraticCurveTo(w * 0.5, h * 0.32, w * 0.7, h * 0.4)
      ctx.quadraticCurveTo(w * 0.85, h * 0.34, w, h * 0.42)
      ctx.lineTo(w, h)
      ctx.lineTo(0, h)
      ctx.fill()

      // Railway tracks - perspective from left to right
      const trackY = h * 0.38
      ctx.strokeStyle = "rgba(139, 90, 43, 0.12)"
      ctx.lineWidth = 2
      ctx.beginPath()
      ctx.moveTo(0, trackY)
      ctx.lineTo(w, trackY)
      ctx.stroke()
      ctx.beginPath()
      ctx.moveTo(0, trackY + 10)
      ctx.lineTo(w, trackY + 10)
      ctx.stroke()

      // Sleepers
      for (let i = 0; i < w / 30; i++) {
        const sx = i * 30
        ctx.strokeStyle = "rgba(139, 90, 43, 0.06)"
        ctx.lineWidth = 3
        ctx.beginPath()
        ctx.moveTo(sx, trackY - 4)
        ctx.lineTo(sx, trackY + 14)
        ctx.stroke()
      }

      // Train running from right to left
      const trainProgress = w + 200 - ((frame * 0.6) % (w + 500))
      const trainY = trackY - 28

      // Train body (locomotive)
      ctx.fillStyle = "rgba(120, 70, 30, 0.35)"
      // Main body
      ctx.fillRect(trainProgress, trainY, 80, 25)
      // Cabin
      ctx.fillRect(trainProgress + 55, trainY - 12, 25, 12)
      // Front slope
      ctx.beginPath()
      ctx.moveTo(trainProgress, trainY + 25)
      ctx.lineTo(trainProgress - 10, trainY + 25)
      ctx.lineTo(trainProgress, trainY + 10)
      ctx.fill()

      // Wheels
      ctx.fillStyle = "rgba(80, 50, 20, 0.3)"
      for (let i = 0; i < 3; i++) {
        ctx.beginPath()
        ctx.arc(trainProgress + 15 + i * 25, trainY + 27, 6, 0, Math.PI * 2)
        ctx.fill()
      }

      // Chimney
      ctx.fillStyle = "rgba(100, 60, 25, 0.3)"
      ctx.fillRect(trainProgress + 10, trainY - 14, 8, 14)

      // Steam from chimney - big plume
      for (let i = 0; i < 35; i++) {
        const steamX = trainProgress + 14 + i * 10 + Math.sin(i * 0.5 + frame * 0.04) * 8
        const steamY = trainY - 18 - i * 5 - Math.sin(i * 0.3 + frame * 0.02) * 6
        const steamAlpha = Math.max(0, 0.3 - i * 0.009)
        const steamSize = 6 + i * 1.5
        ctx.globalAlpha = steamAlpha
        ctx.fillStyle = "rgba(255, 255, 255, 0.85)"
        ctx.beginPath()
        ctx.arc(steamX, steamY, steamSize, 0, Math.PI * 2)
        ctx.fill()
      }
      ctx.globalAlpha = 1

      // Carriages behind train
      for (let c = 0; c < 3; c++) {
        const cx = trainProgress + 90 + c * 60
        ctx.fillStyle = "rgba(140, 85, 40, 0.2)"
        ctx.fillRect(cx, trainY + 2, 50, 20)
        // Carriage wheels
        ctx.fillStyle = "rgba(80, 50, 20, 0.2)"
        ctx.beginPath()
        ctx.arc(cx + 12, trainY + 24, 5, 0, Math.PI * 2)
        ctx.fill()
        ctx.beginPath()
        ctx.arc(cx + 38, trainY + 24, 5, 0, Math.PI * 2)
        ctx.fill()
      }
    }

    const animate = () => {
      frame++
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      if (isAviation) {
        drawAviationScene()
      } else {
        drawRailwayScene()
      }

      // Grid overlay on top of everything
      ctx.strokeStyle = isAviation
        ? "rgba(43, 124, 201, 0.06)"
        : "rgba(180, 120, 60, 0.05)"
      ctx.lineWidth = 1
      const gridSize = 60
      for (let x = 0; x < canvas.width; x += gridSize) {
        ctx.beginPath()
        ctx.moveTo(x, 0)
        ctx.lineTo(x, canvas.height)
        ctx.stroke()
      }
      for (let y = 0; y < canvas.height; y += gridSize) {
        ctx.beginPath()
        ctx.moveTo(0, y)
        ctx.lineTo(canvas.width, y)
        ctx.stroke()
      }

      animationRef.current = requestAnimationFrame(animate)
    }

    animate()

    return () => {
      window.removeEventListener("resize", resize)
      cancelAnimationFrame(animationRef.current)
    }
  }, [isAviation])

  return (
    <div className="fixed inset-0 -z-10 overflow-hidden">
      <canvas
        ref={canvasRef}
        className={`absolute inset-0 w-full h-full transition-opacity duration-700 ${
          isTransitioning ? "opacity-0" : "opacity-100"
        }`}
      />
    </div>
  )
}
