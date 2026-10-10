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
    <nav
      aria-label="Product"
      className={cn(
        "inline-flex h-11 items-center gap-1 rounded-full border-2 border-border bg-card p-1 shadow-chunky-sm",
        className
      )}
    >
      <Link
        href="/presenter/decks"
        aria-current={!onTakeaway ? "page" : undefined}
        className={cn(
          "inline-flex h-8 items-center justify-center rounded-full px-4 font-display text-base font-bold transition-colors duration-150 outline-none focus-visible:ring-4 focus-visible:ring-ring/35",
          !onTakeaway
            ? "bg-brand text-brand-foreground"
            : "text-muted-foreground hover:bg-muted hover:text-foreground"
        )}
      >
        Decks
      </Link>
      <Link
        href="/presenter/takeaway"
        aria-current={onTakeaway ? "page" : undefined}
        className={cn(
          "inline-flex h-8 items-center justify-center rounded-full px-4 font-display text-base font-bold transition-colors duration-150 outline-none focus-visible:ring-4 focus-visible:ring-ring/35",
          onTakeaway
            ? "bg-brand text-brand-foreground"
            : "text-muted-foreground hover:bg-muted hover:text-foreground"
        )}
      >
        TakeAway
      </Link>
    </nav>
  )
}
