"use client"

import type { ComponentProps, ReactNode } from "react"
import Link from "next/link"
import { motion, useReducedMotion } from "framer-motion"

import { cn } from "@/design-system"
import { ClearSkyBackground } from "@/design-system/components/clear-sky-background"

/**
 * The student join screens: a clear blurry sky with frosted glass panels,
 * matching the landing page.
 */
export function JoinShell({
  children,
  className,
}: {
  children: ReactNode
  className?: string
}) {
  return (
    <div className="flex min-h-svh flex-col items-center px-4 pt-8 pb-10 sm:pt-10">
      <ClearSkyBackground />
      <Link
        href="/"
        className="rounded-full px-3 py-1 font-display text-[1.75rem] leading-none font-medium tracking-[-0.02em] text-white outline-none [text-shadow:0_1px_18px_rgb(60_80_140/0.35)] focus-visible:ring-4 focus-visible:ring-white/40"
      >
        PlayDeck
      </Link>
      <main
        className={cn(
          "flex w-full flex-1 flex-col justify-center py-8",
          className
        )}
      >
        {children}
      </main>
    </div>
  )
}

export const glassPanelClassName = "glass-panel rounded-3xl"

/** Frosted glass panel that rises in; `index` staggers sibling panels. */
export function GlassPanel({
  index = 0,
  className,
  ...props
}: ComponentProps<typeof motion.section> & { index?: number }) {
  const reduceMotion = useReducedMotion()
  return (
    <motion.section
      initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        type: "spring",
        duration: 0.6,
        bounce: 0.15,
        delay: index * 0.07,
      }}
      className={cn(glassPanelClassName, className)}
      {...props}
    />
  )
}
