"use client"

import { useState } from "react"
import { Copy, Check } from "@react-zero-ui/icon-sprite"
import type { CodeBlock } from "@/features/decks/parse-slide-code"
import { slideMarkdownToSafeHtml } from "@/features/decks/render-slide-markdown"
import { cn } from "@/design-system"

export type CodeSlideCardLayout = "card" | "overlay"

export type CodeSlideCardProps = {
  block: CodeBlock
  layout?: CodeSlideCardLayout
}

export function CodeSlideCard({ block, layout = "card" }: CodeSlideCardProps) {
  const [copied, setCopied] = useState(false)

  const handleCopy = () => {
    navigator.clipboard.writeText(block.rawCode).then(() => {
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    })
  }

  const overlay = layout === "overlay"

  return (
    <article
      className={cn(
        "w-full overflow-hidden border border-(--slide-codeblock-border) bg-(--slide-codeblock-bg) shadow-[0_4px_0_var(--slide-codeblock-border)] [--slide-codeblock-bg:oklch(0.23_0.012_60)] [--slide-codeblock-border:oklch(0.15_0.01_60)]",
        overlay ? "max-w-4xl rounded-2xl" : "max-w-full rounded-lg"
      )}
    >
      <div className="flex items-center justify-between border-b border-white/8 bg-[oklch(0.27_0.012_60)] px-4 py-2.5">
        <span className="font-mono text-xs font-semibold text-white/70">
          {block.language || "code"}
        </span>
        <button
          onClick={handleCopy}
          className="flex items-center justify-center rounded-full p-1.5 text-white/70 transition-colors hover:bg-white/10 hover:text-white"
          aria-label="Copy code"
        >
          {copied ? (
            <Check className="h-4 w-4 text-success" />
          ) : (
            <Copy className="h-4 w-4" />
          )}
        </button>
      </div>
      <div
        className={cn(
          "code-slide-body w-full overflow-auto text-sm leading-relaxed text-white/90",
          overlay ? "max-h-[60vh] p-2 text-base" : "max-h-[300px] p-1"
        )}
        dangerouslySetInnerHTML={{
          __html: slideMarkdownToSafeHtml(block.rawMarkdown),
        }}
      />
    </article>
  )
}
