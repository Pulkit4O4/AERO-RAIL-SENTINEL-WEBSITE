"use client"

import { ThemeProvider } from "./theme-context"
import { AnimatedBackground } from "./animated-background"
import { Navigation } from "./navigation"
import { ModeSwitcher } from "./mode-switcher"
import { HeroSection } from "./hero-section"
import { StatsSection } from "./stats-section"
import { HowItWorks } from "./how-it-works"
import { FeaturesSection } from "./features-section"
import { ModelArchitecture } from "./model-architecture"
import { DatasetsSection } from "./datasets-section"
import { SiteFooter } from "./site-footer"

export function LandingPage() {
  return (
    <ThemeProvider>
      <AnimatedBackground />
      <Navigation />
      <main>
        <ModeSwitcher />
        <HeroSection />
        <StatsSection />
        <HowItWorks />
        <FeaturesSection />
        <ModelArchitecture />
        <DatasetsSection />
      </main>
      <SiteFooter />
    </ThemeProvider>
  )
}
