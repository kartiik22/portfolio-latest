"use client"

import { ExternalLink, Github } from "lucide-react"

const STACK_ICONS: Record<string, string> = {
  MERN: "/icons/mern.svg",
  Docker: "/icons/docker.svg",
  Kafka: "/icons/kafka.svg",
  Pinecone: "/icons/pinecone.svg",
  Cloudinary: "/icons/cloudinary.svg",
  Razorpay: "/icons/razorpay.svg",
  "Socket.IO": "/icons/socketdotio.svg",
  RAG: "/icons/rag.svg",
  Subscriptions: "/icons/redis.svg",
  UAM: "/icons/postgresql.svg",
}

const projects = [
  {
    title: "AnswerOs",
    description:
      "AI Customer Support RAG system designed for intelligent query resolution and retrieval. Built with high-throughput event streaming, vector similarity search, and containerized deployment.",
    stack: ["MERN", "Docker", "Kafka", "Pinecone", "Cloudinary"],
    image: "/Projects/Answeros.png",
    github: "https://github.com/kartiik22/AnswerOS",
    live: "https://answeros.vercel.app/login",
  },
  {
    title: "MovieMint",
    description:
      "Subscription MERN streaming app with Cloudinary media, secure auth, and a 30-day premium plan. A personal RAG assistant acts as customer care for content and account questions.",
    stack: ["MERN", "Cloudinary", "RAG", "Subscriptions"],
    image: "/Projects/Moviemint.png",
    github: "https://github.com/kartiik22/Moviemint",
    live: "https://net-2-bove.onrender.com/",
  },
  {
    title: "SmashICSE",
    description:
      "MERN EdTech platform for ICSE Class 11–12 with role-based UAM for students, teachers, and admins. Includes Razorpay payments, full-stack learning resources, and Socket.IO for live student–teacher communication.",
    stack: ["MERN", "Razorpay", "Socket.IO", "UAM"],
    image: "/Projects/Smashicse.png",
    github: "https://github.com/kartiik22/SmashICSE-EdTech-Platform",
    live: "https://smashicse-edtech-platform-1.onrender.com/",
  },
]

export function PricingSection() {
  return (
    <section id="pricing" className="relative overflow-hidden py-32 px-6">
      <div className="pointer-events-none absolute top-0 left-0 right-0 z-[45] flex justify-center select-none">
        <span className="font-bold text-center text-[14.5vw] sm:text-[13vw] md:text-[12vw] lg:text-[10.5vw] xl:text-[8.9vw] leading-none tracking-tighter text-foreground whitespace-nowrap md:-translate-y-1 lg:-translate-y-2">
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
                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`${project.title} GitHub`}
                        className="rounded-full border border-border p-2 text-muted-foreground transition-colors hover:text-foreground"
                      >
                        <Github className="h-4 w-4" />
                      </a>
                    )}
                    {project.live && (
                      <a
                        href={project.live}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`${project.title} live site`}
                        className="rounded-full border border-border p-2 text-muted-foreground transition-colors hover:text-foreground"
                      >
                        <ExternalLink className="h-4 w-4" />
                      </a>
                    )}
                  </div>
                </div>
                <p className="mb-6 flex-1 text-sm leading-relaxed text-muted-foreground">{project.description}</p>
                <div className="flex flex-wrap gap-2">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="inline-flex items-center gap-1.5 rounded-full border border-border bg-muted/60 px-2.5 py-1 text-[11px] uppercase tracking-wider text-muted-foreground"
                    >
                      {STACK_ICONS[tech] ? (
                        <img
                          src={STACK_ICONS[tech]}
                          alt=""
                          width={14}
                          height={14}
                          className="h-3.5 w-3.5 shrink-0 object-contain dark:invert"
                        />
                      ) : null}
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
