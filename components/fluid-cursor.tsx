"use client"

import { useEffect, useLayoutEffect, useState } from "react"

import fluidCursor from "@/hooks/useFluidCursor"

export default function FluidCursor() {
  const [mounted, setMounted] = useState(false)
  const [shouldRender, setShouldRender] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  useEffect(() => {
    const mqFine = window.matchMedia("(pointer: fine)")
    const mqMotion = window.matchMedia("(prefers-reduced-motion: reduce)")

    function update() {
      const hasPointer = mqFine.matches
      const wideEnough = window.innerWidth >= 640
      const prefersReducedMotion = mqMotion.matches
      setShouldRender(hasPointer && wideEnough && !prefersReducedMotion)
    }

    update()
    mqFine.addEventListener("change", update)
    mqMotion.addEventListener("change", update)
    window.addEventListener("resize", update)

    return () => {
      mqFine.removeEventListener("change", update)
      mqMotion.removeEventListener("change", update)
      window.removeEventListener("resize", update)
    }
  }, [])

  useLayoutEffect(() => {
    if (!mounted || !shouldRender) return

    let cancelled = false
    let rafId = 0

    function tick() {
      if (cancelled) return
      const el = document.getElementById("fluid")
      if (!el || el.clientWidth < 2 || el.clientHeight < 2) {
        rafId = requestAnimationFrame(tick)
        return
      }
      try {
        fluidCursor()
      } catch {
        /* WebGL or context failure */
      }
    }

    rafId = requestAnimationFrame(() => {
      rafId = requestAnimationFrame(tick)
    })

    return () => {
      cancelled = true
      cancelAnimationFrame(rafId)
    }
  }, [mounted, shouldRender])

  if (!mounted || !shouldRender) return null

  return (
    <div
      className="pointer-events-none fixed inset-0 z-[5]"
      aria-hidden
    >
      <canvas id="fluid" className="block h-full w-full min-h-[100dvh] min-w-full" />
    </div>
  )
}
