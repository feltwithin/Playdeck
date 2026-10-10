"use client"

import { FormEvent } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import { Search } from "@react-zero-ui/icon-sprite"

export function PresenterDeckSearch() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const qParam = searchParams.get("q") ?? ""

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const fd = new FormData(e.currentTarget)
    const q = ((fd.get("q") as string) ?? "").trim()
    router.push(
      q ? `/presenter/decks?q=${encodeURIComponent(q)}` : "/presenter/decks"
    )
  }

  return (
    <form
      onSubmit={onSubmit}
      className="flex h-11 w-full items-center gap-2 rounded-full border-2 border-border bg-card px-4 transition-[border-color,box-shadow] duration-150 focus-within:border-brand focus-within:ring-4 focus-within:ring-ring/25"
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
        className="min-w-0 flex-1 bg-transparent text-sm font-medium outline-none placeholder:font-normal placeholder:text-muted-foreground"
        type="search"
        autoComplete="off"
        enterKeyHint="search"
      />
    </form>
  )
}
