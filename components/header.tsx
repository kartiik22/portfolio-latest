"use client"

import type React from "react"
import { useState } from "react"
import { Menu, X, ArrowUpRight, ArrowRight } from "lucide-react"
import { ThemeToggle } from "@/components/theme-toggle"
import { Logo } from "@/components/logo"

function GitHubIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
    </svg>
  )
}

function LinkedInIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  )
}

export function Header() {
  const [isOpen, setIsOpen] = useState(false)

  const handleSmoothScroll = (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
    e.preventDefault()
    const element = document.getElementById(targetId)

    if (element) {
      // Offset so the backdrop section title sits neatly in view below the navbar
      const headerOffset = targetId === "skills" ? 100 : 72
      const elementPosition = element.getBoundingClientRect().top + window.scrollY
      const offsetPosition = elementPosition - headerOffset

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      })
      setIsOpen(false)
    }
  }

  const handleLogoClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault()
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    })
    setIsOpen(false)
  }

  const navLinkClass =
    "text-base font-medium tracking-wide text-foreground/80 transition-colors cursor-pointer hover:text-foreground"

  return (
    <header className="fixed top-0 left-0 right-0 z-50 px-4 pt-2 transition-all duration-300">
      {/* Blurred fade mask for the space above and behind the navbar */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-background/90 via-background/60 to-transparent backdrop-blur-md [mask-image:linear-gradient(to_bottom,black_40%,transparent)]"
        aria-hidden
      />
      <div className="relative z-10 mx-auto max-w-7xl rounded-2xl border border-border bg-background/95 px-6 py-3 backdrop-blur-xl transition-all duration-300">
        <div className="flex items-center justify-between">
          <a href="#" onClick={handleLogoClick} className="flex cursor-pointer items-center gap-2.5">
            <Logo className="h-7 w-7 text-foreground transition-transform duration-300 hover:scale-105" />
            <span className="text-lg font-medium tracking-tight text-foreground">Kartik</span>
          </a>

          <nav className="hidden items-center gap-7 md:flex">
            <a href="#" onClick={handleLogoClick} className={navLinkClass}>
              Home
            </a>
            <a href="#skills" onClick={(e) => handleSmoothScroll(e, "skills")} className={navLinkClass}>
              Skills
            </a>
            <a href="#experience" onClick={(e) => handleSmoothScroll(e, "experience")} className={navLinkClass}>
              Experience
            </a>
            <a href="#pricing" onClick={(e) => handleSmoothScroll(e, "pricing")} className={navLinkClass}>
              Projects
            </a>
            <a href="#how-it-works" onClick={(e) => handleSmoothScroll(e, "how-it-works")} className={navLinkClass}>
              About
            </a>
            <a href="#contact" onClick={(e) => handleSmoothScroll(e, "contact")} className={navLinkClass}>
              Contact
            </a>
          </nav>

          <div className="flex items-center gap-2">
            <ThemeToggle />
            <a
              href="https://github.com/kartiik22"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="flex h-9 w-9 items-center justify-center text-foreground transition-opacity hover:opacity-70"
            >
              <GitHubIcon className="h-5 w-5" />
            </a>
            <a
              href="https://www.linkedin.com/in/kartik-k-0b4892321/"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="flex h-9 w-9 items-center justify-center text-foreground transition-opacity hover:opacity-70"
            >
              <LinkedInIcon className="h-5 w-5" />
            </a>
            <a
              href="/resume/CV_Kartik_2026.pdf"
              download="CV_Kartik_2026.pdf"
              className="relative hidden items-center overflow-hidden rounded-full border border-border py-1 pl-5 pr-1 transition-all duration-300 group md:flex"
            >
              <span className="absolute inset-0 origin-right scale-x-0 rounded-full bg-foreground transition-transform duration-300 group-hover:scale-x-100" />
              <span className="relative z-10 pr-3 text-sm text-foreground transition-colors duration-300 group-hover:text-background">
                Resume
              </span>
              <span className="relative z-10 flex h-8 w-8 items-center justify-center">
                <ArrowRight className="absolute h-4 w-4 text-foreground transition-opacity duration-300 group-hover:opacity-0" />
                <ArrowUpRight className="h-4 w-4 text-foreground opacity-0 transition-all duration-300 group-hover:text-background group-hover:opacity-100" />
              </span>
            </a>

            <button
              type="button"
              className="text-foreground md:hidden"
              onClick={() => setIsOpen(!isOpen)}
              aria-label="Toggle menu"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {isOpen ? (
          <nav className="mt-6 flex flex-col gap-4 border-t border-border pb-6 pt-6 md:hidden">
            <a href="#" onClick={handleLogoClick} className={navLinkClass}>
              Home
            </a>
            <a href="#skills" onClick={(e) => handleSmoothScroll(e, "skills")} className={navLinkClass}>
              Skills
            </a>
            <a href="#experience" onClick={(e) => handleSmoothScroll(e, "experience")} className={navLinkClass}>
              Experience
            </a>
            <a href="#pricing" onClick={(e) => handleSmoothScroll(e, "pricing")} className={navLinkClass}>
              Projects
            </a>
            <a href="#how-it-works" onClick={(e) => handleSmoothScroll(e, "how-it-works")} className={navLinkClass}>
              About
            </a>
            <a href="#contact" onClick={(e) => handleSmoothScroll(e, "contact")} className={navLinkClass}>
              Contact
            </a>
          </nav>
        ) : null}
      </div>
    </header>
  )
}
