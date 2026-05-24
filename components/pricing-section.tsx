"use client"

import { useRef, useEffect, useState } from "react"
import { PropertyBookingCard } from "./property-booking-card"

const properties = [
  {
    propertyName: "Operations command center",
    location: "Full-stack · MERN",
    duration: "Ongoing enhancements",
    availableDate: "Production",
    image: "/images/property-beach-villa.jpg",
    pricePerNight: 10,
    currency: "",
    propertyType: "Internal tool",
    features: ["Role-aware views", "Mongo aggregations", "Socket freshness"],
    amenities: ["Express", "React 18", "Atlas"],
    rating: 4.9,
  },
  {
    propertyName: "Customer billing portal",
    location: "Full-stack · MERN",
    duration: "Quarterly releases",
    availableDate: "Live with Stripe",
    image: "/images/property-mountain-cabin.jpg",
    pricePerNight: 8,
    currency: "",
    propertyType: "Customer app",
    features: ["Invoice timelines", "PDF exports", "Audit trail"],
    amenities: ["Node workers", "JWT", "Jest"],
    rating: 4.8,
  },
  {
    propertyName: "Logistics tracker",
    location: "Full-stack · MERN",
    duration: "6-week MVP",
    availableDate: "Pilot customers",
    image: "/images/property-city-loft.jpg",
    pricePerNight: 6,
    currency: "",
    propertyType: "Field ops",
    features: ["Map overlays", "Offline-tolerant UI", "Geo queries"],
    amenities: ["Mongo indexes", "Mapbox", "Zod"],
    rating: 4.7,
  },
  {
    propertyName: "Partner integrations hub",
    location: "Full-stack · MERN",
    duration: "API program",
    availableDate: "Versioned REST",
    image: "/images/property-tuscan-estate.jpg",
    pricePerNight: 12,
    currency: "",
    propertyType: "Integrations",
    features: ["Idempotent webhooks", "Per-tenant keys", "Rate limits"],
    amenities: ["Express", "BullMQ", "OpenAPI"],
    rating: 4.9,
  },
  {
    propertyName: "HR onboarding wizard",
    location: "Full-stack · MERN",
    duration: "Sprint batches",
    availableDate: "Global rollout",
    image: "/images/property-tropical-bungalow.jpg",
    pricePerNight: 7,
    currency: "",
    propertyType: "Workflow",
    features: ["Multi-step forms", "Doc uploads", "Task automation"],
    amenities: ["React Hook Form", "S3", "SES"],
    rating: 4.8,
  },
  {
    propertyName: "Insights & experimentation",
    location: "Full-stack · MERN",
    duration: "Always-on iteration",
    availableDate: "Feature flagged",
    image: "/images/property-lakefront-modern.jpg",
    pricePerNight: 9,
    currency: "",
    propertyType: "Data product",
    features: ["Funnel reporting", "CSV snapshots", "Saved segments"],
    amenities: ["Recharts", "Redis cache", "Segment events"],
    rating: 4.9,
  },
]

export function PricingSection() {
  const scrollRef = useRef<HTMLDivElement>(null)
  const [isHovered, setIsHovered] = useState(false)
  const positionRef = useRef(0)
  const animationRef = useRef<number | undefined>(undefined)

  const duplicatedProperties = [...properties, ...properties, ...properties]

  useEffect(() => {
    const scrollContainer = scrollRef.current
    if (!scrollContainer) return

    const speed = isHovered ? 0.3 : 1 // Slow down on hover instead of changing animation duration
    let lastTime = performance.now()

    const animate = (currentTime: number) => {
      const deltaTime = currentTime - lastTime
      lastTime = currentTime

      positionRef.current += speed * (deltaTime / 16)

      const totalWidth = scrollContainer.scrollWidth / 3

      if (positionRef.current >= totalWidth) {
        positionRef.current = 0
      }

      scrollContainer.style.transform = `translateX(-${positionRef.current}px)`
      animationRef.current = requestAnimationFrame(animate)
    }

    animationRef.current = requestAnimationFrame(animate)

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current)
      }
    }
  }, [isHovered])

  return (
    <section id="pricing" className="relative py-32 overflow-hidden">
      <div className="relative z-10 max-w-7xl mx-auto px-6 text-center mb-20">
        <h2 className="text-4xl md:text-5xl font-normal mb-6 text-balance font-serif">Selected build logs</h2>
        <p className="text-muted-foreground max-w-2xl mx-auto leading-relaxed">
          A selection of initiatives I&apos;ve led or co-led — grounded in MongoDB, Express, React, and Node, with real traffic
          and real users.
        </p>
      </div>

      <div className="relative z-10 w-full" onMouseEnter={() => setIsHovered(true)} onMouseLeave={() => setIsHovered(false)}>
        <div ref={scrollRef} className="flex gap-6" style={{ width: "fit-content" }}>
          {duplicatedProperties.map((property, index) => (
            <div key={index} className="flex-shrink-0 w-[85vw] sm:w-[60vw] lg:w-[400px]">
              <PropertyBookingCard {...property} onBook={() => console.log(`Booking ${property.propertyName}`)} />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
