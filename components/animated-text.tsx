"use client"

import { motion } from "framer-motion"
import { cn } from "@/lib/utils"

interface AnimatedTextProps {
  text: string
  delay?: number
  /** Optional Tailwind classes per line (same order as `\n`-separated lines). */
  lineClassNames?: string[]
}

const defaultLineClass =
  "font-bold text-center text-6xl leading-[0.85] tracking-tighter font-serif text-black lg:text-9xl"

export function AnimatedText({ text, delay = 0, lineClassNames }: AnimatedTextProps) {
  const lines = text.split("\n").filter((l) => l.length > 0)
  let charIndex = 0

  return (
    <motion.span
      className="block"
      initial="hidden"
      animate="visible"
      style={{ perspective: 800 }}
    >
      {lines.map((line, lineIndex) => {
        const words = line.split(" ").filter((w) => w.length > 0)
        const lineExtraDelay = lineIndex * 0.22

        return (
          <motion.span
            key={lineIndex}
            className={cn("block w-full", lineClassNames?.[lineIndex] ?? defaultLineClass)}
            style={{ marginBottom: lineIndex < lines.length - 1 ? "0.06em" : 0 }}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              type: "spring",
              stiffness: 120,
              damping: 22,
              delay: delay + lineExtraDelay,
            }}
          >
            {words.map((word, wordIndex) => (
              <span key={wordIndex} style={{ display: "inline-block", whiteSpace: "nowrap" }}>
                {word.split("").map((char, index) => {
                  const currentIndex = charIndex++
                  const stagger = delay + lineExtraDelay + currentIndex * 0.032
                  return (
                    <motion.span
                      key={`${lineIndex}-${wordIndex}-${index}`}
                      initial={{ opacity: 0, y: 28, filter: "blur(8px)", rotateX: -55, scale: 0.82 }}
                      animate={{ opacity: 1, y: 0, filter: "blur(0px)", rotateX: 0, scale: 1 }}
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 24,
                        mass: 0.85,
                        delay: stagger,
                      }}
                      style={{
                        display: "inline-block",
                        transformStyle: "preserve-3d",
                        transformOrigin: "center bottom",
                      }}
                    >
                      {char}
                    </motion.span>
                  )
                })}
                {wordIndex < words.length - 1 && "\u00A0"}
              </span>
            ))}
          </motion.span>
        )
      })}
    </motion.span>
  )
}
