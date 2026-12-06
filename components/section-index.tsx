"use client"

import { useEffect, useState } from "react"
import { motion } from "framer-motion"

const indexItems = [
  { id: "hero", label: "Me" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "pricing", label: "Projects" },
  { id: "how-it-works", label: "About" },
  { id: "contact", label: "Contact" },
]

export function SectionIndex() {
  const [activeId, setActiveId] = useState<string>("hero")

  useEffect(() => {
    const handleScroll = () => {
      if (
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 60
      ) {
        setActiveId(indexItems[indexItems.length - 1].id)
        return
      }

      const triggerY = window.innerHeight * 0.4
      for (let i = indexItems.length - 1; i >= 0; i--) {
        const el = document.getElementById(indexItems[i].id)
        if (el && el.getBoundingClientRect().top <= triggerY) {
          setActiveId(indexItems[i].id)
          return
        }
      }
      setActiveId(indexItems[0].id)
    }

    handleScroll()
    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const scrollToSection = (id: string) => {
    if (id === "hero") {
      window.scrollTo({ top: 0, behavior: "smooth" })
      return
    }
    const el = document.getElementById(id)
    if (!el) return
    const offset = id === "skills" ? 100 : 72
    const top = el.getBoundingClientRect().top + window.scrollY - offset
    window.scrollTo({ top, behavior: "smooth" })
  }

  return (
    <aside
      aria-label="Page Index"
      className="hidden xl:block fixed right-6 top-1/2 -translate-y-1/2 z-[60] select-none rounded-2xl bg-background/40 backdrop-blur-xl px-4 py-4"
    >
      <p className="text-xs font-semibold tracking-[0.2em] uppercase text-muted-foreground/70 mb-4 pl-5">
        INDEX
      </p>
      <nav className="flex flex-col gap-3">
        {indexItems.map((item) => {
          const isActive = activeId === item.id
          return (
            <motion.button
              key={item.id}
              type="button"
              onClick={() => scrollToSection(item.id)}
              whileHover={{ x: 4 }}
              whileTap={{ scale: 0.96 }}
              transition={{ type: "spring", stiffness: 400, damping: 25 }}
              className={`group relative flex items-center gap-2 text-left text-sm transition-colors duration-200 cursor-pointer ${
                isActive
                  ? "text-foreground font-semibold"
                  : "text-muted-foreground/60 hover:text-foreground"
              }`}
            >
              <span className="relative flex items-center justify-end w-4 h-[1.5px]">
                {isActive && (
                  <motion.span
                    layoutId="index-active-indicator"
                    transition={{ type: "spring", stiffness: 350, damping: 30 }}
                    className="absolute inset-0 bg-foreground rounded-full"
                  />
                )}
                {!isActive && (
                  <span className="w-0 group-hover:w-3 h-[1.5px] bg-muted-foreground/60 rounded-full transition-all duration-200" />
                )}
              </span>
              <span>{item.label}</span>
            </motion.button>
          )
        })}
      </nav>
    </aside>
  )
}
