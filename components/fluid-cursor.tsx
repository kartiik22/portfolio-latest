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
    const mqMotion = window.matchMedia("(prefers-reduced-motion: reduce)")

    function update() {
      setShouldRender(!mqMotion.matches)
    }

    update()
    mqMotion.addEventListener("change", update)

    return () => {
      mqMotion.removeEventListener("change", update)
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
      className="pointer-events-none fixed inset-0 z-[40] opacity-70"
      aria-hidden
    >
      <canvas id="fluid" className="block h-full w-full min-h-[100dvh] min-w-full" />
    </div>
  )
}
