"use client"

import { ExternalLink, Github } from "lucide-react"

const projects = [
  {
    title: "Inter NIT Scoreboard",
    description:
      "A real-time platform built for the All India Inter-NIT Sports Event, showcasing live scores, points tables, and embedded YouTube live streams. The portal successfully handled 5K+ visitors, 10K+ total page views, and over 30K+ requests during the event.",
    stack: ["MERN", "Google Sheet", "Redis", "Vercel"],
    image: "/images/projects/scoreboard.jpg",
    github: "#",
    live: "#",
  },
  {
    title: "CyberShield",
    description:
      "1st-place finisher @ Google Developers Club Ranchi hackathon. Drop any website URL and get an instant security score (0-10) plus a detailed vulnerability report. Stack: Python (Flask) scanner + React dashboard.",
    stack: ["Python", "Flask", "React", "OWASP ZAP", "Chart.js"],
    image: "/images/projects/cybershield.jpg",
    github: "#",
    live: "#",
  },
  {
    title: "Real-time Face Fatigue Detection",
    description:
      "A computer vision-based system that detects driver/user fatigue in real-time using facial landmark analysis.",
    stack: ["Python", "OpenCV", "MediaPipe"],
    image: "/images/projects/fatigue.jpg",
    github: "#",
    live: "#",
  },
]

export function PricingSection() {
  return (
    <section id="pricing" className="relative overflow-hidden py-32 px-6">
      <div className="pointer-events-none absolute top-0 left-0 right-0 z-[45] flex justify-center select-none">
        <span className="font-bold text-center text-[18vw] sm:text-[16vw] md:text-[15vw] lg:text-[13vw] xl:text-[11vw] leading-none tracking-tighter text-foreground whitespace-nowrap md:-translate-y-1 lg:-translate-y-2">
          PROJECTS
        </span>
      </div>

      <div className="relative z-[45] mx-auto max-w-7xl md:mt-10 lg:mt-14 xl:mt-20">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <article
              key={project.title}
              className="group flex flex-col overflow-hidden rounded-3xl border border-border bg-card transition-colors duration-300 hover:bg-muted"
            >
              <div className="relative aspect-[16/9] w-full overflow-hidden bg-muted">
                <img
                  src={project.image}
                  alt={project.title}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="flex flex-1 flex-col p-8">
              <div className="mb-6 flex items-start justify-between gap-3">
                <h3 className="text-xl font-medium text-foreground">{project.title}</h3>
                <div className="flex shrink-0 items-center gap-2">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`${project.title} GitHub`}
                    className="rounded-full border border-border p-2 text-muted-foreground transition-colors hover:text-foreground"
                  >
                    <Github className="h-4 w-4" />
                  </a>
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`${project.title} live site`}
                    className="rounded-full border border-border p-2 text-muted-foreground transition-colors hover:text-foreground"
                  >
                    <ExternalLink className="h-4 w-4" />
                  </a>
                </div>
              </div>
              <p className="mb-6 flex-1 text-sm leading-relaxed text-muted-foreground">{project.description}</p>
              <div className="flex flex-wrap gap-2">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-border bg-muted/60 px-3 py-1 text-[11px] uppercase tracking-wider text-muted-foreground"
                  >
                    {tech}
                  </span>
                ))}
              </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
