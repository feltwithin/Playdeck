"use client"

import { FormEvent } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import { Search } from "lucide-react"

export function PresenterDeckSearch() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const qParam = searchParams.get("q") ?? ""

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const fd = new FormData(e.currentTarget)
    const q = ((fd.get("q") as string) ?? "").trim()
    router.push(q ? `/presenter/decks?q=${encodeURIComponent(q)}` : "/presenter/decks")
  }

  return (
    <form
      onSubmit={onSubmit}
      className="flex h-9 w-full items-center gap-2 rounded-sm border border-border bg-muted/40 px-2.5 py-1.5 transition-[border-color,box-shadow] focus-within:border-ring/80 focus-within:ring-2 focus-within:ring-ring/40"
      role="search"
    >
      <Search className="size-4 shrink-0 text-muted-foreground" aria-hidden />
      <label htmlFor="presenter-deck-search" className="sr-only">
        Search decks
      </label>
      <input
        key={qParam}
        id="presenter-deck-search"
        name="q"
        defaultValue={qParam}
        placeholder="Search decks…"
        className="min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-muted-foreground"
        type="search"
        autoComplete="off"
        enterKeyHint="search"
      />
    </form>
  )
}
