"use client"

import Link from "next/link"
import { useQuery } from "convex/react"
import { ArrowLeft } from "@react-zero-ui/icon-sprite"

import { api } from "@/convex/_generated/api"
import { cn } from "@/design-system"

/** Small status label used across Studio tables. */
export function Pill({
  tone = "neutral",
  children,
}: {
  tone?: "neutral" | "good" | "warn" | "bad"
  children: React.ReactNode
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border px-2 py-0.5 text-xs font-medium whitespace-nowrap",
        tone === "neutral" && "border-border text-muted-foreground",
        tone === "good" && "border-emerald-500/40 text-emerald-700 dark:text-emerald-300",
        tone === "warn" && "border-amber-500/50 text-amber-700 dark:text-amber-300",
        tone === "bad" && "border-red-500/50 text-red-700 dark:text-red-300"
      )}
    >
      {children}
    </span>
  )
}

export function StudioHeader({
  back,
  title,
  subtitle,
  actions,
}: {
  back?: { href: string; label: string }
  title: React.ReactNode
  subtitle?: React.ReactNode
  actions?: React.ReactNode
}) {
  return (
    <header className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
      <div className="min-w-0 space-y-1.5">
        {back ? (
          <Link
            href={back.href}
            className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground"
          >
            <ArrowLeft className="size-3.5" aria-hidden />
            {back.label}
          </Link>
        ) : null}
        <h1 className="font-display text-2xl font-medium tracking-tight sm:text-3xl">{title}</h1>
        {subtitle ? <p className="text-sm text-muted-foreground">{subtitle}</p> : null}
      </div>
      {actions ? <div className="flex flex-wrap gap-2">{actions}</div> : null}
    </header>
  )
}

export function useCourseBySlug(slug: string) {
  return useQuery(api.dojo.studio.courses.getBySlug, { slug })
}

export function courseStatusTone(status: "draft" | "published" | "archived") {
  return status === "published" ? "good" : status === "archived" ? "neutral" : "warn"
}
