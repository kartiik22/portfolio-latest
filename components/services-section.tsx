"use client"

import { Home, Key, Shield } from "lucide-react"
import { useState, useEffect, useRef } from "react"

const services = [
  {
    icon: Home,
    title: "Product-minded delivery",
    description:
      "End-to-end MERN features: from Mongo schemas and Express routes to polished React screens your team can iterate on.",
  },
  {
    icon: Key,
    title: "Auth, roles, and safety",
    description:
      "JWT sessions, role-based access, validation, and guarded APIs so data stays consistent between client and server.",
  },
  {
    icon: Shield,
    title: "Observable and stable",
    description:
      "Basics done right: error handling, logging, indexes where they matter, and UI states that respect slow networks.",
  },
]

function AnimatedIcon({ Icon, delay = 0 }: { Icon: any; delay?: number }) {
  const [isVisible, setIsVisible] = useState(false)
  const iconRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.3 },
    )

    if (iconRef.current) {
      observer.observe(iconRef.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <div ref={iconRef} className="relative">
      <Icon
        className={`text-foreground h-16 w-16 ${isVisible ? "animate-draw-icon" : ""}`}
        strokeWidth={1}
        style={{
          strokeDasharray: isVisible ? undefined : 1000,
          strokeDashoffset: isVisible ? undefined : 1000,
        }}
      />
    </div>
  )
}

export function ServicesSection() {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.2 },
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <section id="how-it-works" className="py-32 px-6 pb-24 relative overflow-hidden">
      <div className="absolute top-0 left-0 right-0 flex justify-center pointer-events-none z-[6] select-none">
        <span className="font-bold text-center text-[18vw] sm:text-[16vw] md:text-[15vw] lg:text-[13vw] xl:text-[11vw] leading-none tracking-tighter text-black whitespace-nowrap md:-translate-y-1 lg:-translate-y-2">
          ABOUT
        </span>
      </div>

      <style jsx>{`
        @keyframes drawPath {
          from {
            stroke-dasharray: 1000;
            stroke-dashoffset: 1000;
          }
          to {
            stroke-dasharray: 1000;
            stroke-dashoffset: 0;
          }
        }
        :global(.animate-draw-icon) :global(path),
        :global(.animate-draw-icon) :global(line),
        :global(.animate-draw-icon) :global(polyline),
        :global(.animate-draw-icon) :global(circle),
        :global(.animate-draw-icon) :global(rect) {
          animation: drawPath 2s ease-out forwards;
        }
      `}</style>

      <div className="max-w-7xl mx-auto relative z-10 md:mt-10 lg:mt-14 xl:mt-20">
        <div ref={sectionRef} className="relative z-10 px-6 lg:px-8 py-16 lg:py-10 mb-32 overflow-hidden rounded-3xl">
          {/* Background image that spans full width */}
          <div className="absolute inset-0 w-full h-full">
            <img
              src="/images/7aecbceb-cbd3-4cbd-901c-dd0125d41525.png"
              alt="Developer workspace"
              className={`w-full h-full object-cover transition-transform duration-1000 ease-out ${
                isVisible ? "scale-100" : "scale-110"
              }`}
            />
            {/* Overlay for better text readability */}
            <div className="absolute inset-0 bg-black/20" />
          </div>

          {/* Text content on top */}
          <div className="relative z-10 grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <div className="order-1 lg:order-2">
              <p className="text-sm uppercase tracking-[0.2em] text-white/80 font-medium mb-4">Hello, I&apos;m Kartik</p>
              <h2 className="font-sans md:text-4xl lg:text-5xl font-medium text-white text-balance mb-8 text-5xl">
                One year shipping MERN apps with product teams
              </h2>
              <div className="space-y-6 text-white/90 leading-relaxed">
                <p>
                  I&apos;m a software developer focused on MongoDB, Express, React, and Node. Lately I&apos;ve been building
                  customer-facing dashboards, internal tools, and APIs — working with designers, PMs, and other engineers in
                  TypeScript-first codebases.
                </p>
                <p>
                  I care about clear contracts between layers, predictable UI states, and incremental delivery. If you need
                  someone who can own a slice of the stack from schema to screen, I&apos;m a strong fit.
                </p>
              </div>
              <div className="mt-10"></div>
            </div>
          </div>
        </div>

        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-normal mb-6 text-balance font-serif">How I work with teams</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Same rigor across the stack — data modeling, API design, React composition, and the operational details that
            keep releases boring in the best way.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="group p-8 rounded-3xl hover:bg-zinc-50 transition-colors duration-300 text-center"
            >
              <div className="mb-6 flex justify-center">
                <AnimatedIcon Icon={service.icon} delay={index * 0.2} />
              </div>
              <h3 className="text-xl font-medium mb-3 text-foreground">{service.title}</h3>
              <p className="text-muted-foreground leading-relaxed text-sm">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
