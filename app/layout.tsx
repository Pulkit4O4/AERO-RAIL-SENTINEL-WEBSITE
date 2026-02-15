import React from "react"
import type { Metadata, Viewport } from 'next'
import { Inter, Sora } from 'next/font/google'

import './globals.css'

const _inter = Inter({ subsets: ['latin'], variable: '--font-inter' })
const _sora = Sora({ subsets: ['latin'], variable: '--font-sora' })

export const metadata: Metadata = {
  title: 'AeroRail Sentinel | AI Risk Engine for Airline & Railway Fraud Detection',
  description: 'Hybrid AI-powered fraud detection engine for airline and railway B2B ecosystems. Detect fake agencies, pricing manipulation, refund abuse, and velocity attacks in real-time.',
}

export const viewport: Viewport = {
  themeColor: '#E0F2FF',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      className={`scroll-smooth ${_inter.variable} ${_sora.variable}`}
    >
      <body
        suppressHydrationWarning
        className="font-sans antialiased overflow-x-hidden"
      >
        {children}
      </body>
    </html>
  )
}
