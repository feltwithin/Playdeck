"use client"

import Link from "next/link"
import { useQuery } from "convex/react"

import { api } from "@/convex/_generated/api"
import type { Id } from "@/convex/_generated/dataModel"
import { buttonVariants, cn } from "@/design-system"

/** Entry to the class's Dojo tab; renders nothing while Dojo is off. */
export function DojoLink({ classId }: { classId: string }) {
  const me = useQuery(api.dojo.access.whoAmI, {})
  const flags = useQuery(
    api.dojo.teacher.inbox.listFlags,
    me?.dojoEnabled ? { classId: classId as Id<"classes"> } : "skip"
  )
  if (!me?.dojoEnabled) return null
  const open = flags?.length ?? 0
  return (
    <section className="flex flex-wrap items-center justify-between gap-3 rounded-sm border border-border bg-card p-4">
      <div>
        <h2 className="text-sm font-semibold">Dojo</h2>
        <p className="text-xs text-muted-foreground">
          Link courses, tune them for this class, and see who is stuck.
          {open > 0 ? ` ${open} open ${open === 1 ? "flag" : "flags"}.` : ""}
        </p>
      </div>
      <Link
        href={`/presenter/takeaway/${classId}/dojo`}
        className={cn(buttonVariants({ variant: "outline", size: "sm" }))}
      >
        Open Dojo
      </Link>
    </section>
  )
}
