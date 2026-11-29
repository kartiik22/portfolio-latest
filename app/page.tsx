import { FluidCursorLoader } from "@/components/fluid-cursor-loader"
import { FancyCursor } from "@/components/fancy-cursor"
import { Header } from "@/components/header"
import { HeroSection } from "@/components/hero-section"
import { StatsSection } from "@/components/stats-section"
import { ServicesSection } from "@/components/services-section"
import { SkillsSection } from "@/components/skills-section"
import { PricingSection } from "@/components/pricing-section"
import { ContactSection } from "@/components/contact-section"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <main className="relative min-h-screen">
      <div
        className="pointer-events-none absolute inset-0 z-0 bg-background"
        aria-hidden
      />
      <FluidCursorLoader />
      <FancyCursor />
      <Header />
      <HeroSection />
      <StatsSection />
      <ServicesSection />
      <SkillsSection />
      <PricingSection />
      <ContactSection />
      <Footer />
    </main>
  )
}
