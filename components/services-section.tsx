"use client"

import { Cloud, Code2, Sparkles } from "lucide-react"
import { useState, useEffect, useRef } from "react"

const services = [
  {
    icon: Code2,
    title: "Full-Stack Web Development",
    description:
      "Building scalable, high-performance web applications using modern frameworks like Next.js, React, and Node.js. Focused on clean code and exceptional user experience.",
  },
  {
    icon: Cloud,
    title: "Cloud Architecture & DevOps",
    description:
      "Designing robust cloud infrastructures on AWS/GCP. Implementing CI/CD pipelines, Docker orchestration, and automated scaling for production-grade reliability.",
  },
  {
    icon: Sparkles,
    title: "AI Integration & Automation",
    description:
      "Leveraging LLMs and Generative AI to build smart features. Automating complex workflows and integrating AI assistants into existing products.",
  },
]

function AnimatedIcon({ Icon }: { Icon: any }) {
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
  return (
    <section id="how-it-works" className="py-32 px-6 pb-24 relative overflow-hidden">
      <div className="pointer-events-none absolute top-0 left-0 right-0 z-[45] flex justify-center select-none">
        <span className="font-bold text-center text-[14.5vw] sm:text-[13vw] md:text-[12vw] lg:text-[10.5vw] xl:text-[8.9vw] leading-none tracking-tighter text-foreground whitespace-nowrap md:-translate-y-1 lg:-translate-y-2">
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

      <div className="max-w-7xl mx-auto relative z-[45] md:mt-10 lg:mt-14 xl:mt-20">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-normal mb-6 text-balance font-serif">My Core Expertise</h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={service.title}
              className="group p-8 rounded-3xl hover:bg-muted transition-colors duration-300 text-center"
            >
              <div className="mb-6 flex justify-center">
                <AnimatedIcon Icon={service.icon} />
              </div>
              <h3 className="text-xl font-medium mb-3 bg-gradient-to-r from-blue-700 to-indigo-800 dark:from-sky-400 dark:to-indigo-400 bg-clip-text text-transparent">{service.title}</h3>
              <p className="text-muted-foreground leading-relaxed text-sm">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
