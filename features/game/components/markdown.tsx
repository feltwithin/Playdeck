import { useMemo } from "react"

import { cn } from "@/design-system"
import { slideMarkdownToSafeHtml } from "@/features/decks/render-slide-markdown"

/** Slide Markdown (incl. KaTeX) → sanitized HTML, same pipeline as slides. */
export function GameMarkdown({
  markdown,
  className,
  as: Tag = "div",
}: {
  markdown: string
  className?: string
  as?: "div" | "span"
}) {
  const html = useMemo(() => slideMarkdownToSafeHtml(markdown), [markdown])
  return (
    <Tag
      className={cn("md-lists [&_p]:m-0", className)}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  )
}
