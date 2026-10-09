"use client"

import { useEffect, useId, useRef, useState } from "react"

import { useRouter } from "next/navigation"

import { useAuthUser } from "@/features/live/auth-provider"

import { cn } from "@/design-system"

type Props = {
  displayName: string
  /** Optional; device accounts may not have email. */
  email?: string | null
}

export function PresenterAccountMenu({ displayName, email }: Props) {
  const { signOut } = useAuthUser()
  const router = useRouter()
  const initial = displayName.trim().charAt(0).toUpperCase() || "?"
  const [menuOpen, setMenuOpen] = useState(false)
  const menuRef = useRef<HTMLDivElement>(null)
  const menuPanelId = useId()

  useEffect(() => {
    if (!menuOpen) return

    const onPointerDown = (e: PointerEvent) => {
      const el = menuRef.current
      if (el && !el.contains(e.target as Node)) {
        setMenuOpen(false)
      }
    }

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false)
    }

    document.addEventListener("pointerdown", onPointerDown, true)
    document.addEventListener("keydown", onKeyDown)
    return () => {
      document.removeEventListener("pointerdown", onPointerDown, true)
      document.removeEventListener("keydown", onKeyDown)
    }
  }, [menuOpen])

  return (
    <div ref={menuRef} className="relative flex items-center">
      <button
        type="button"
        id={`${menuPanelId}-trigger`}
        aria-haspopup="true"
        aria-expanded={menuOpen}
        aria-controls={menuPanelId}
        onClick={() => setMenuOpen((o) => !o)}
        className={cn(
          "flex cursor-pointer items-center justify-center outline-none select-none",
          "rounded-full focus-visible:ring-4 focus-visible:ring-ring/35"
        )}
      >
        <span
          className="flex size-11 shrink-0 items-center justify-center rounded-full border-2 border-brand/25 bg-brand-soft text-base font-extrabold text-brand-edge transition-colors hover:border-brand/50"
          aria-hidden
        >
          {initial}
        </span>
        <span className="sr-only">Account menu</span>
      </button>
      {menuOpen ? (
        <div
          id={menuPanelId}
          aria-labelledby={`${menuPanelId}-trigger`}
          className={cn(
            "absolute top-full right-0 z-50 mt-2 w-[min(14rem,calc(100vw-1rem))] origin-top-right rounded-2xl",
            "border-2 border-border bg-popover p-1.5 shadow-lift"
          )}
        >
          <div className={cn("overflow-hidden text-popover-foreground")}>
            <div className="px-2.5 py-2">
              <p className="truncate text-sm leading-tight font-bold text-foreground">
                {displayName}
              </p>
              {email ? (
                <p className="mt-0.5 truncate text-xs leading-tight text-muted-foreground">
                  {email}
                </p>
              ) : (
                <p className="mt-0.5 truncate text-xs leading-tight text-muted-foreground">
                  PlayDeck account
                </p>
              )}
            </div>
            <div
              className="mx-1 my-1 h-0.5 rounded-full bg-border"
              role="separator"
            />
            <button
              type="button"
              className={cn(
                "flex w-full cursor-pointer items-center rounded-xl px-2.5 py-2 text-left text-sm leading-none font-semibold",
                "text-foreground transition-colors outline-none",
                "hover:bg-muted focus-visible:bg-muted active:bg-muted/80"
              )}
              onClick={() => {
                setMenuOpen(false)
                router.replace("/")
                void signOut()
              }}
            >
              Sign out
            </button>
          </div>
        </div>
      ) : null}
    </div>
  )
}
