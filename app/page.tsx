import { FluidCursorLoader } from "@/components/fluid-cursor-loader"
import { FancyCursor } from "@/components/fancy-cursor"
import { Header } from "@/components/header"
import { HeroSection } from "@/components/hero-section"
import { StatsSection } from "@/components/stats-section"
import { ExperienceSection } from "@/components/experience-section"
import { SkillsSection } from "@/components/skills-section"
import { PricingSection } from "@/components/pricing-section"
import { ServicesSection } from "@/components/services-section"
import { ContactSection } from "@/components/contact-section"
import { Footer } from "@/components/footer"
import { SectionIndex } from "@/components/section-index"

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
      <SectionIndex />
      <HeroSection />
      <StatsSection />
      <SkillsSection />
      <ExperienceSection />
      <PricingSection />
      <ServicesSection />
      <ContactSection />
      <Footer />
    </main>
  )
}
