"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"

import { cn } from "@/design-system"

type Props = {
  className?: string
}

/**
 * Pill switcher between Decks (live) and TakeAway (async lessons).
 */
export function PresenterProductSwitcher({ className }: Props) {
  const pathname = usePathname()
  const onTakeaway = pathname.startsWith("/presenter/takeaway")

  return (
    <div
      role="tablist"
      aria-label="Product"
      className={cn(
        "inline-flex h-9 items-center rounded-full border border-border bg-muted/50 p-0.5 shadow-sm",
        className
      )}
    >
      <Link
        href="/presenter/decks"
        role="tab"
        aria-selected={!onTakeaway}
        className={cn(
          "inline-flex h-8 items-center justify-center rounded-full px-4 text-sm font-medium transition-colors",
          !onTakeaway
            ? "bg-background text-foreground shadow-sm"
            : "text-muted-foreground hover:text-foreground"
        )}
      >
        Decks
      </Link>
      <Link
        href="/presenter/takeaway"
        role="tab"
        aria-selected={onTakeaway}
        className={cn(
          "inline-flex h-8 items-center justify-center rounded-full px-4 text-sm font-medium transition-colors",
          onTakeaway
            ? "bg-background text-foreground shadow-sm"
            : "text-muted-foreground hover:text-foreground"
        )}
      >
        TakeAway
      </Link>
    </div>
  )
}
