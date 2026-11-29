"use client"
import { useEffect, useState } from "react"

const TECH_STACK = [
  { name: "Express", icon: "/icons/express.svg" },
  { name: "React", icon: "/icons/react.svg" },
  { name: "React Native", icon: "/icons/react.svg" },
  { name: "FastAPI", icon: "/icons/fastapi.svg" },
  { name: "SpringBoot", icon: "/icons/springboot.svg" },
  { name: "MongoDB", icon: "/icons/mongodb.svg" },
  { name: "Postgres", icon: "/icons/postgresql.svg" },
  { name: "SQL", icon: "/icons/sql.svg" },
  { name: "Redis", icon: "/icons/redis.svg" },
  { name: "Docker", icon: "/icons/docker.svg" },
  { name: "Kubernetes", icon: "/icons/kubernetes.svg" },
  { name: "AWS", icon: "/icons/amazonwebservices.svg" },
  { name: "GCP", icon: "/icons/gcp.svg" },
  { name: "Azure", icon: "/icons/azure.svg" },
  { name: "LangChain", icon: "/icons/langchain.svg" },
] as const

function useCountUp(end: number, duration = 2000, suffix = "", decimals = 0) {
  const [count, setCount] = useState(0)
  const [hasStarted, setHasStarted] = useState(false)

  useEffect(() => {
    if (!hasStarted) return

    let startTime: number
    let animationFrame: number

    const animate = (currentTime: number) => {
      if (!startTime) startTime = currentTime
      const progress = Math.min((currentTime - startTime) / duration, 1)

      const easeOutQuart = 1 - Math.pow(1 - progress, 4)
      const currentVal = easeOutQuart * end
      setCount(currentVal)

      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate)
      } else {
        setCount(end)
      }
    }

    animationFrame = requestAnimationFrame(animate)
    return () => cancelAnimationFrame(animationFrame)
  }, [end, duration, hasStarted])

  const formattedValue = decimals > 0 ? count.toFixed(decimals) : Math.floor(count).toString()
  return { value: formattedValue + suffix, start: () => setHasStarted(true), hasStarted }
}

function calculateExperienceYears(): number {
  // Start date: May 1, 2025
  const startDate = new Date(2025, 4, 1).getTime()
  const now = Date.now()
  const millisecondsPerYear = 1000 * 60 * 60 * 24 * 365.25
  const years = (now - startDate) / millisecondsPerYear
  // Round to 1 decimal place (e.g. 1.7)
  return Math.max(1, Math.round(years * 10) / 10)
}

export function StatsSection() {
  const [isVisible, setIsVisible] = useState(false)
  const [experienceYears, setExperienceYears] = useState(1.7)

  useEffect(() => {
    setExperienceYears(calculateExperienceYears())
  }, [])

  const homes = useCountUp(experienceYears, 2000, "+", 1)
  const cities = useCountUp(1.4, 2000, "k+", 1)
  const users = useCountUp(7, 2000, "+")

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !isVisible) {
          setIsVisible(true)
          homes.start()
          cities.start()
          users.start()
        }
      },
      { threshold: 0.05, rootMargin: "0px 0px -50px 0px" },
    )

    const section = document.getElementById("stats-section")
    if (section) observer.observe(section)

    return () => observer.disconnect()
  }, [isVisible])

  return (
    <section id="stats-section" className="relative pt-12 pb-20 sm:pt-16 sm:pb-24 px-6">
      <div
        className="pointer-events-none absolute inset-0 z-0 bg-background"
        aria-hidden
      />
      <div className="relative z-[45] max-w-4xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-16">
          <div
            className={`text-center transition-all duration-500 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
          >
            <p className="font-light text-foreground mb-2 text-6xl md:text-7xl leading-none">{homes.value}</p>
            <p className="text-xs text-muted-foreground uppercase tracking-wider">Year in production teams</p>
          </div>

          <div
            className={`text-center transition-all duration-500 delay-75 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
          >
            <p className="font-light text-foreground mb-2 text-6xl md:text-7xl leading-none">{cities.value}</p>
            <p className="text-xs text-muted-foreground uppercase tracking-wider">Pull requests merged</p>
          </div>

          <div
            className={`text-center transition-all duration-500 delay-150 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
          >
            <p className="font-light text-foreground mb-2 text-6xl md:text-7xl leading-none">{users.value}</p>
            <p className="text-xs text-muted-foreground uppercase tracking-wider">Apps & tools shipped</p>
          </div>
        </div>

        <div
          className={`mt-10 flex flex-wrap items-center justify-center gap-1.5 px-1 sm:mt-16 sm:gap-3 transition-all duration-500 delay-200 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
        >
          {TECH_STACK.map((tech) => (
            <span
              key={tech.name}
              className="inline-flex items-center gap-1.5 rounded-full border border-border bg-muted/60 px-2 py-1 text-[9px] uppercase tracking-wider text-muted-foreground sm:gap-2 sm:px-3 sm:py-1.5 sm:text-xs"
            >
              <img
                src={tech.icon}
                alt=""
                width={14}
                height={14}
                className="h-3 w-3 shrink-0 object-contain sm:h-4 sm:w-4"
              />
              {tech.name}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
