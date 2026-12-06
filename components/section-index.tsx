"use client"

import { useEffect, useState } from "react"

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
    const offset = 16
    const top = el.getBoundingClientRect().top + window.scrollY - offset
    window.scrollTo({ top, behavior: "smooth" })
  }

  return (
    <aside
      aria-label="Page Index"
      className="hidden xl:block fixed right-10 top-1/2 -translate-y-1/2 z-40 select-none"
    >
      <p className="text-xs font-semibold tracking-[0.2em] uppercase text-muted-foreground/70 mb-4 pl-6">
        INDEX
      </p>
      <nav className="flex flex-col gap-3">
        {indexItems.map((item) => {
          const isActive = activeId === item.id
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => scrollToSection(item.id)}
              className={`group flex items-center gap-3 text-left text-sm transition-colors cursor-pointer ${
                isActive
                  ? "text-foreground font-semibold"
                  : "text-muted-foreground/60 hover:text-muted-foreground"
              }`}
            >
              <span
                className={`inline-block h-[1.5px] transition-all duration-200 ${
                  isActive
                    ? "w-4 bg-foreground"
                    : "w-4 bg-transparent group-hover:bg-muted-foreground/40"
                }`}
              />
              <span>{item.label}</span>
            </button>
          )
        })}
      </nav>
    </aside>
  )
}
