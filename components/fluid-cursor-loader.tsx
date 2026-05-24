"use client"

import dynamic from "next/dynamic"

const FluidCursor = dynamic(() => import("@/components/fluid-cursor"), {
  ssr: false,
})

export function FluidCursorLoader() {
  return <FluidCursor />
}
