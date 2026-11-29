"use client"

import { useEffect, useRef, useState } from "react"

export function FancyCursor() {
  const [mounted, setMounted] = useState(false)
  const [isVisible, setIsVisible] = useState(false)
  const [isHovered, setIsHovered] = useState(false)

  const cursorRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    // Only run on desktop devices with a mouse
    if (typeof window === "undefined" || !window.matchMedia("(pointer: fine)").matches) {
      return
    }

    setMounted(true)

    let mouseX = -100
    let mouseY = -100
    let curX = -100
    let curY = -100
    let rafId: number

    const onMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX
      mouseY = e.clientY
      if (!isVisible) setIsVisible(true)

      // Only expand on actual interactive links and clickable buttons, not regular cards/containers
      const target = e.target as HTMLElement | null
      if (target) {
        const clickable = target.closest("a, button, [role='button']")
        setIsHovered(!!clickable)
      }
    }

    const onMouseLeave = () => setIsVisible(false)
    const onMouseEnter = () => setIsVisible(true)

    // Single unified animation loop: dot and circle move together so the dot is ALWAYS perfectly centered
    const renderLoop = () => {
      curX += (mouseX - curX) * 0.35
      curY += (mouseY - curY) * 0.35

      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate3d(${curX}px, ${curY}px, 0)`
      }

      rafId = requestAnimationFrame(renderLoop)
    }

    window.addEventListener("mousemove", onMouseMove, { passive: true, capture: true })
    window.addEventListener("pointermove", onMouseMove, { passive: true, capture: true })
    document.addEventListener("mouseleave", onMouseLeave)
    document.addEventListener("mouseenter", onMouseEnter)

    rafId = requestAnimationFrame(renderLoop)

    return () => {
      window.removeEventListener("mousemove", onMouseMove, { capture: true })
      window.removeEventListener("pointermove", onMouseMove, { capture: true })
      document.removeEventListener("mouseleave", onMouseLeave)
      document.removeEventListener("mouseenter", onMouseEnter)
      cancelAnimationFrame(rafId)
    }
  }, [isVisible])

  if (!mounted) return null

  return (
    <div
      ref={cursorRef}
      className={`pointer-events-none fixed top-0 left-0 z-[9999] flex items-center justify-center transition-opacity duration-200 ${
        isVisible ? "opacity-100" : "opacity-0"
      }`}
      style={{
        willChange: "transform",
        transform: "translate3d(-100px, -100px, 0)",
      }}
      aria-hidden
    >
      {/* Outer Circle Ring: Perfectly centered around the dot at all times */}
      <div
        className={`rounded-full border border-foreground/50 transition-all duration-200 ease-out flex items-center justify-center ${
          isHovered
            ? "h-11 w-11 border-foreground/85 bg-foreground/15 backdrop-blur-[2px] shadow-[0_0_12px_rgba(255,255,255,0.25)]"
            : "h-8 w-8 bg-foreground/[0.04] shadow-[0_0_8px_rgba(0,0,0,0.06)]"
        }`}
      >
        {/* Inner Center Dot: ALWAYS locked in the exact center of the circle */}
        <div
          className={`h-2.5 w-2.5 rounded-full bg-foreground shadow-[0_0_6px_rgba(255,255,255,0.8)] transition-transform duration-200 ${
            isHovered ? "scale-75 opacity-70" : "scale-100 opacity-100"
          }`}
        />
      </div>
    </div>
  )
}
