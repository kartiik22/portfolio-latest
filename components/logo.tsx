import React from "react"

export function Logo({ className = "h-7 w-7" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
    >
      {/* Outer rounded badge */}
      <rect
        x="1.5"
        y="1.5"
        width="37"
        height="37"
        rx="10"
        className="fill-foreground/5 stroke-foreground/20 dark:fill-foreground/10 dark:stroke-foreground/30"
        strokeWidth="1.5"
      />
      {/* Stylized Modern "K" Monogram */}
      {/* Vertical Spine */}
      <path
        d="M14 11V29"
        className="stroke-foreground"
        strokeWidth="3"
        strokeLinecap="round"
      />
      {/* Upper diagonal arm */}
      <path
        d="M15 20.5L25 11.5"
        className="stroke-foreground"
        strokeWidth="3"
        strokeLinecap="round"
      />
      {/* Lower diagonal arm with geometric kick */}
      <path
        d="M19 17L27 28.5"
        className="stroke-foreground"
        strokeWidth="3"
        strokeLinecap="round"
      />
      {/* Accent dot */}
      <circle cx="27" cy="11.5" r="1.75" className="fill-foreground" />
    </svg>
  )
}
