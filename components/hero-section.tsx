"use client"
import { useEffect, useState } from "react"
import { useTheme } from "next-themes"
import { AnimatedText } from "./animated-text"

export function HeroSection() {
  const [isVisible, setIsVisible] = useState(false)
  const [scrollProgress, setScrollProgress] = useState(0)
  const [mounted, setMounted] = useState(false)
  const { resolvedTheme } = useTheme()

  useEffect(() => {
    setMounted(true)
  }, [])

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(true)
    }, 100)
    return () => clearTimeout(timer)
  }, [])

  useEffect(() => {
    let rafId: number
    let currentProgress = 0

    const handleScroll = () => {
      const scrollY = window.scrollY
      const maxScroll = 400
      const targetProgress = Math.min(scrollY / maxScroll, 1)

      const smoothUpdate = () => {
        currentProgress += (targetProgress - currentProgress) * 0.1

        if (Math.abs(targetProgress - currentProgress) > 0.001) {
          setScrollProgress(currentProgress)
          rafId = requestAnimationFrame(smoothUpdate)
        } else {
          setScrollProgress(targetProgress)
        }
      }

      cancelAnimationFrame(rafId)
      smoothUpdate()
    }

    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => {
      window.removeEventListener("scroll", handleScroll)
      cancelAnimationFrame(rafId)
    }
  }, [])

  const easeOutQuad = (t: number) => t * (2 - t)
  const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3)

  const scale = 1 - easeOutQuad(scrollProgress) * 0.15
  const borderRadius = easeOutCubic(scrollProgress) * 48
  const heightVh = 100 - easeOutQuad(scrollProgress) * 37.5
  // Calculate height reduction as phone scales from 1.0 down to 0.85
  // On desktop (~351px width, ~710px height), max height delta is ~105px -> pull up ~45px
  // On mobile (~234px width, ~470px height), max height delta is ~70px -> pull up ~20px
  const isMobile = typeof window !== "undefined" && window.innerWidth < 768
  const maxPullUp = isMobile ? 24 : 48
  const pullUpMargin = -easeOutQuad(scrollProgress) * maxPullUp
  const isDark = mounted && resolvedTheme === "dark"

  return (
    <section className="pt-32 pb-6 sm:pb-8 px-6 min-h-screen flex items-center relative">
      <div className="absolute inset-0 top-0 z-0 overflow-hidden">
        <div
          className="w-full will-change-transform overflow-hidden"
          style={{
            transform: `scale(${scale})`,
            borderRadius: `${borderRadius}px`,
            height: `${heightVh}vh`,
          }}
        >
          <video
            autoPlay
            loop
            muted
            playsInline
            className="h-full w-full object-cover"
            style={{ filter: isDark ? "none" : "invert(1)" }}
            src="/20260510-1_2026_05_10_02_30_07.mov"
          />
        </div>
      </div>

      <div
        className="pointer-events-none absolute inset-0 z-[2] min-h-screen"
        style={{
          background:
            "linear-gradient(180deg, hsl(var(--background)) 0%, hsl(var(--background) / 0.94) 28%, hsl(var(--background) / 0.78) 42%, hsl(var(--background) / 0.35) 58%, hsl(var(--background) / 0.08) 72%, transparent 82%)",
        }}
        aria-hidden
      />

      <div className="max-w-7xl mx-auto w-full relative z-[45]">
        <div className="text-center mb-12">
          <div
            className={`transition-all duration-1000 delay-[800ms] ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-4"}`}
          >
            <h1 className="mb-6 w-full max-w-6xl mx-auto px-2 sm:px-4 text-center">
              <AnimatedText
                text={"Hi, I am Kartik\nFull-Stack GenAI Engineer"}
                delay={0.12}
                lineClassNames={[
                  "font-bold text-center text-5xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-9xl leading-[1.08] tracking-tight font-serif text-foreground",
                  "font-semibold text-center whitespace-nowrap text-lg sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl 2xl:text-7xl leading-snug tracking-tight font-serif text-foreground/90",
                ]}
              />
            </h1>
          </div>
        </div>

        <div className="flex flex-col items-center justify-center gap-8">
          <div
            className="relative will-change-[margin-bottom]"
            style={{
              marginBottom: `${pullUpMargin}px`,
            }}
          >
            <div
              className={`relative w-[234px] md:w-[281px] lg:w-[351px] will-change-transform transition-all duration-[1500ms] ease-out delay-500 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-[400px]"
              }`}
            >
              <div
                className="w-full will-change-transform"
                style={{
                  transform: `scale(${scale})`,
                  transformOrigin: "center top",
                }}
              >
                <img src="/images/iphone-frame.png" alt="Portfolio app preview" className="relative z-[45] h-auto w-full" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
