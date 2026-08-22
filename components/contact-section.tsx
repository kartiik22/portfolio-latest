"use client"

import { ArrowUpRight } from "lucide-react"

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

function ResumeIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8l-6-6zm1 7V3.5L19.5 9H15zM8 13h8v1.5H8V13zm0 3h8v1.5H8V16zm0-6h4v1.5H8V10z" />
    </svg>
  )
}

const MAIL_TO = "kartikspics@gmail.com"
const MAIL_SUBJECT = "Opportunity to connect about a role"
const MAIL_BODY = `Hi Kartik,

I'm reaching out regarding:
(Briefly tell me what prompted you to reach out, the role you're considering me for, and why you think I could be a good fit.)

A bit about the opportunity:
(Please share the company, role title, location or remote setup, seniority level, and a link to the job description.)

How we can connect:
(Let me know the best next step — email, phone call, LinkedIn, or an interview.)

Looking forward to hearing from you.

Best,
YOUR NAME`

function openComposeMail() {
  const gmail = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(MAIL_TO)}&su=${encodeURIComponent(MAIL_SUBJECT)}&body=${encodeURIComponent(MAIL_BODY)}`
  const opened = window.open(gmail, "_blank", "noopener,noreferrer")
  if (!opened) {
    window.location.href = `mailto:${MAIL_TO}?subject=${encodeURIComponent(MAIL_SUBJECT)}&body=${encodeURIComponent(MAIL_BODY)}`
  }
}

export function ContactSection() {
  return (
    <section id="contact" className="relative overflow-hidden py-32 px-6">
      <div className="pointer-events-none absolute top-0 left-0 right-0 z-[45] flex justify-center select-none">
        <span className="font-bold text-center text-[18vw] sm:text-[16vw] md:text-[15vw] lg:text-[13vw] xl:text-[11vw] leading-none tracking-tighter text-foreground whitespace-nowrap md:-translate-y-1 lg:-translate-y-2">
          CONTACT
        </span>
      </div>

      <div className="relative z-[45] mx-auto max-w-3xl text-center md:mt-10 lg:mt-14 xl:mt-20">
        <h2 className="mb-4 text-balance font-serif text-4xl font-normal md:text-5xl">Let&apos;s work together</h2>
        <p className="mx-auto mb-12 max-w-xl text-muted-foreground leading-relaxed">
          Open to full-time roles with product teams that value clear code, calm delivery, and ownership from schema to
          screen.
        </p>

        <div className="mb-12 flex items-start justify-center gap-10 sm:gap-14">
          <a
            href="https://github.com/kartiik22"
            target="_blank"
            rel="noreferrer"
            className="flex flex-col items-center gap-3 text-foreground transition-opacity hover:opacity-70"
          >
            <GitHubIcon className="h-12 w-12 sm:h-14 sm:w-14" />
            <span className="text-xs uppercase tracking-wider text-muted-foreground">GitHub</span>
          </a>
          <a
            href="https://www.linkedin.com/in/kartik-k-0b4892321/"
            target="_blank"
            rel="noreferrer"
            className="flex flex-col items-center gap-3 text-foreground transition-opacity hover:opacity-70"
          >
            <LinkedInIcon className="h-12 w-12 sm:h-14 sm:w-14" />
            <span className="text-xs uppercase tracking-wider text-muted-foreground">LinkedIn</span>
          </a>
          <a
            href="https://drive.google.com/file/d/1_2lkFnUDnCtj99ta6lpfkLbKC0vc3Njv/view?usp=drive_link"
            target="_blank"
            rel="noreferrer"
            className="flex flex-col items-center gap-3 text-foreground transition-opacity hover:opacity-70"
          >
            <ResumeIcon className="h-12 w-12 sm:h-14 sm:w-14" />
            <span className="text-xs uppercase tracking-wider text-muted-foreground">Resume</span>
          </a>
        </div>

        <button
          type="button"
          onClick={openComposeMail}
          className="relative z-[45] inline-flex cursor-pointer items-center gap-0 overflow-hidden rounded-full border border-zinc-300 bg-foreground pl-6 pr-1.5 py-1.5 text-background transition-all duration-300 group"
        >
          <span className="pr-4 text-sm uppercase tracking-wider">Get in touch</span>
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-background">
            <ArrowUpRight className="h-4 w-4 text-foreground transition-transform duration-300 group-hover:rotate-45" />
          </span>
        </button>
      </div>
    </section>
  )
}
