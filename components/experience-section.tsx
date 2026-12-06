"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { ChevronUp, ChevronDown } from "lucide-react"

const techStack = [
  "React",
  "RJSF",
  "Next.js",
  "NestJS",
  "Node.js",
  "PostgreSQL",
  "MongoDB",
  "Redis",
  "Kafka",
  "Sharding",
  "LangChain",
  "LangGraph",
  "n8n",
  "Docker",
  "Jenkins",
  "CI/CD",
]

const responsibilities = [
  {
    title: "Customer-Facing Dashboard & Distributed Backend:",
    description:
      "Architected and owned a multi-tenant customer-facing dashboard using React, RJSF, and a reusable component architecture, backed by a distributed backend leveraging Redis caching, Apache Kafka event streaming, and horizontal database sharding to optimize read/write performance, decouple asynchronous workloads, and support scalable data access.",
  },
  {
    title: "Hotel Booking Platform:",
    description:
      "Designed and delivered an end-to-end hotel booking platform from the ground up using Next.js, NestJS, PostgreSQL, and MongoDB, containerizing backend microservices with Docker and engineering authentication, hotel/room inventory integrations through RateHawk B2B APIs, guest booking and check-in workflows, and Nuvei Auth & Capture payment processing.",
  },
  {
    title: "Production LangChain RAG System:",
    description:
      "Engineered a production-oriented Retrieval-Augmented Generation (RAG) platform using React, LangChain, and vector databases, implementing context-aware document chunking, hybrid retrieval, and source-grounded response generation to improve retrieval relevance, maintain contextual accuracy, and reduce hallucinations.",
  },
  {
    title: "n8n & LangGraph Agentic Workflows:",
    description:
      "Architected multi-step AI workflow orchestration using n8n and LangGraph, integrating stateful agent execution, tool-calling capabilities, webhook-driven event triggers, and React-based observability dashboards to automate complex operational processes and provide visibility into workflow execution.",
  },
  {
    title: "CI/CD & DevOps Infrastructure:",
    description:
      "Engineered automated CI/CD pipelines using Jenkins and Docker, incorporating build validation, automated testing gates, and environment-specific deployment workflows across development, staging, and production to streamline release management and improve deployment reliability.",
  },
]

export function ExperienceSection() {
  const [isOpen, setIsOpen] = useState(true)

  return (
    <section id="experience" className="relative overflow-hidden py-20 px-4 pb-16 sm:py-32 sm:px-6 sm:pb-24">
      <div className="pointer-events-none absolute top-0 left-0 right-0 z-[45] flex justify-center select-none">
        <span className="font-bold text-center text-[12.5vw] sm:text-[11.5vw] md:text-[10.5vw] lg:text-[9.5vw] xl:text-[8.2vw] leading-none tracking-tighter text-foreground whitespace-nowrap translate-y-2 md:translate-y-3 lg:translate-y-4">
          EXPERIENCE
        </span>
      </div>

      <div className="relative z-[45] max-w-5xl mx-auto mt-12 sm:mt-16 md:mt-20 lg:mt-24 xl:mt-28">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="rounded-3xl border border-border/60 bg-background/80 backdrop-blur-md overflow-hidden shadow-sm"
        >
          {/* Header */}
          <button
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            className="w-full text-left px-6 py-5 sm:px-8 sm:py-6 flex items-start sm:items-center justify-between gap-4 hover:bg-muted/20 transition-colors cursor-pointer"
          >
            <div className="flex items-start sm:items-center gap-4">
              <div className="w-11 h-11 rounded-xl bg-white/95 border border-border/60 flex items-center justify-center shrink-0 overflow-hidden p-1.5">
                <img
                  src="/images/logo.png"
                  alt="CharmAI Technologies Pvt. Ltd."
                  className="w-full h-full object-contain"
                />
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-2.5">
                  <h3 className="text-lg sm:text-xl font-semibold text-foreground">
                    CharmAI Technologies Pvt. Ltd.
                  </h3>
                  <span className="px-2.5 py-0.5 text-xs font-medium rounded-md bg-muted text-muted-foreground border border-border/60">
                    Full-Time
                  </span>
                </div>
                <p className="text-sm sm:text-base text-muted-foreground mt-0.5">
                  Software Developer
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4 shrink-0">
              <div className="text-right hidden sm:block">
                <p className="text-sm sm:text-base font-medium text-foreground">
                  May 2025 – Present
                </p>
                <p className="text-xs sm:text-sm text-muted-foreground mt-0.5">
                  New Delhi, India
                </p>
              </div>
              <div className="text-muted-foreground">
                {isOpen ? (
                  <ChevronUp className="w-4 h-4" />
                ) : (
                  <ChevronDown className="w-4 h-4" />
                )}
              </div>
            </div>
          </button>

          {/* Mobile date/location */}
          <div className="px-6 pb-3 sm:hidden flex items-center justify-between text-xs text-muted-foreground border-b border-border/40">
            <span>May 2025 – Present</span>
            <span>New Delhi, India</span>
          </div>

          <AnimatePresence initial={false}>
            {isOpen && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                className="overflow-hidden"
              >
                <div className="px-6 pb-6 pt-2 sm:px-8 sm:pb-8 border-t border-border/40">
                  <ul className="space-y-4 mt-4">
                    {responsibilities.map((item) => (
                      <li
                        key={item.title}
                        className="flex items-start gap-3 text-sm sm:text-base leading-relaxed text-muted-foreground"
                      >
                        <span className="mt-2 w-1.5 h-1.5 rounded-full bg-primary/70 shrink-0" />
                        <span>
                          <strong className="text-foreground font-medium">
                            {item.title}
                          </strong>{" "}
                          {item.description}
                        </span>
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap gap-2.5 mt-6 pt-5 border-t border-border/40">
                    {techStack.map((tech, index) => (
                      <motion.span
                        key={tech}
                        animate={{
                          y: [0, -4, 0],
                          x: [0, index % 2 === 0 ? 2.5 : -2.5, 0],
                        }}
                        transition={{
                          duration: 3.5 + (index % 3) * 0.5,
                          repeat: Infinity,
                          ease: "easeInOut",
                          delay: index * 0.15,
                        }}
                        className="inline-block px-3 py-1 text-xs font-medium rounded-md bg-white text-black border border-black/10 shadow-sm"
                      >
                        {tech}
                      </motion.span>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  )
}
