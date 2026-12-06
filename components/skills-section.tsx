"use client"

import Marquee from "react-fast-marquee"

const SKILL_ROW_TOP = [
  { name: "Express", icon: "/icons/express.svg" },
  { name: "React", icon: "/icons/react.svg" },
  { name: "Node.js", icon: "/icons/nodedotjs.svg" },
  { name: "FastAPI", icon: "/icons/fastapi.svg" },
  { name: "React Native", icon: "/icons/react.svg" },
  { name: "NestJS", icon: "/icons/nestjs.svg" },
  { name: "Next.js", icon: "/icons/nextdotjs.svg" },
] as const

const SKILL_ROW_BOTTOM = [
  { name: "AWS", icon: "/icons/amazonwebservices.svg" },
  { name: "Docker", icon: "/icons/docker.svg" },
  { name: "Kubernetes", icon: "/icons/kubernetes.svg" },
  { name: "LangChain", icon: "/icons/langchain.svg" },
  { name: "Postgres", icon: "/icons/postgresql.svg" },
  { name: "MongoDB", icon: "/icons/mongodb.svg" },
] as const

function SkillLogo({ name, icon }: { name: string; icon: string }) {
  return (
    <div className="mx-4 flex shrink-0 flex-col items-center gap-1 sm:mx-8 sm:gap-2">
      <img
        src={icon}
        alt={name}
        className="h-8 w-8 object-contain opacity-80 grayscale sm:h-12 sm:w-12 dark:invert"
      />
      <span className="text-[9px] uppercase tracking-wider text-muted-foreground sm:text-[11px]">{name}</span>
    </div>
  )
}

function SkillMarquee({
  items,
  direction,
  speed,
}: {
  items: readonly { name: string; icon: string }[]
  direction: "left" | "right"
  speed: number
}) {
  return (
    <div className="relative overflow-hidden py-2 sm:py-6">
      <Marquee pauseOnHover autoFill speed={speed} direction={direction}>
        {items.map((skill) => (
          <SkillLogo key={skill.name} name={skill.name} icon={skill.icon} />
        ))}
      </Marquee>
      <div className="pointer-events-none absolute inset-y-0 left-0 w-1/4 bg-gradient-to-r from-background" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-1/4 bg-gradient-to-l from-background" />
    </div>
  )
}

export function SkillsSection() {
  return (
    <section id="skills" className="relative overflow-hidden py-20 px-4 pb-16 sm:py-32 sm:px-6 sm:pb-24">
      <div className="pointer-events-none absolute top-0 left-0 right-0 z-[45] flex justify-center select-none">
        <span className="font-bold text-center text-[14.5vw] sm:text-[13vw] md:text-[12vw] lg:text-[10.5vw] xl:text-[8.9vw] leading-none tracking-tighter text-foreground whitespace-nowrap md:-translate-y-1 lg:-translate-y-2">
          SKILLS
        </span>
      </div>

      <div className="relative z-[45] mx-auto max-w-5xl xl:max-w-4xl space-y-4 sm:space-y-10 md:mt-10 lg:mt-14 xl:mt-20">
        <SkillMarquee items={SKILL_ROW_TOP} direction="right" speed={40} />
        <SkillMarquee items={SKILL_ROW_BOTTOM} direction="left" speed={30} />
      </div>
    </section>
  )
}
