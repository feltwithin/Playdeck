"use client"

import Link from "next/link"
import { BookMarked } from "@react-zero-ui/icon-sprite"

/** The student's "Saved" folder tile: questions saved in live sessions. */
export function SavedFolderCard({ count }: { count: number }) {
  return (
    <article className="group relative">
      <Link
        href="/takeaway/saved"
        className="glass-panel flex h-full flex-col overflow-hidden rounded-3xl text-[#1c2740] transition-transform duration-150 ease-(--ease-out) outline-none focus-visible:ring-4 focus-visible:ring-white/60 active:scale-[0.99]"
      >
        <div className="flex aspect-[5/2] w-full items-center justify-center bg-linear-to-br from-[#dce8fb] to-[#a9c6f2]">
          <BookMarked className="size-12 text-[#4a7fd4]" aria-hidden />
        </div>
        <div className="flex flex-1 flex-col gap-3 p-5">
          <h3 className="text-lg leading-snug font-bold tracking-[-0.01em]">
            Saved
          </h3>
          <p className="mt-auto text-sm text-[#1c2740]/65 tabular-nums">
            {count} {count === 1 ? "deck" : "decks"} · questions you saved in
            class
          </p>
        </div>
      </Link>
    </article>
  )
}
