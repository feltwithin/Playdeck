import type { ConvexReactClient } from "convex/react"

import { api } from "@/convex/_generated/api"
import type { Id } from "@/convex/_generated/dataModel"
import type { DeckDoc, DeckSlideItem } from "@/features/live/types"
import { toErrorMessage } from "@/features/live/mutation-errors"
import { parseMarkdownDocumentToSlides } from "@/features/decks/slide-markdown-document"

export function nowIso(): string {
  return new Date().toISOString()
}

export function validateDeckTitle(
  title: string
): { ok: true; title: string } | { ok: false; error: string } {
  const trimmed = title.trim()
  if (!trimmed) return { ok: false, error: "Title is required." }
  return { ok: true, title: trimmed }
}

export function validateDeckMarkdown(
  markdown: string
): { ok: true } | { ok: false; error: string } {
  const slides = parseMarkdownDocumentToSlides(markdown)
  if (slides.length === 0) {
    return {
      ok: false,
      error: "Add at least one slide (Markdown cannot be empty).",
    }
  }
  const hasContent = slides.some(
    (s) => s.title.trim() !== "" || s.body.trim() !== ""
  )
  if (!hasContent) {
    return {
      ok: false,
      error: "Add at least one slide (Markdown cannot be empty).",
    }
  }
  return { ok: true }
}

/**
 * Parse markdown into slide items with position-stable ids. Deck markdown is
 * the stored source of truth; slide ids are derived view state, so they must
 * not churn on every read.
 */
export function markdownToSlideItems(markdown: string): DeckSlideItem[] {
  return parseMarkdownDocumentToSlides(markdown).map((s, i) => ({
    id: `slide_${i}`,
    title: s.title,
    body: s.body,
  }))
}

/** Map a Convex deck document to the plain `DeckDoc` shape used across the UI. */
export function mapDeckRow(
  id: string,
  row: {
    title?: unknown
    markdown?: unknown
    updatedAt?: unknown
  }
): DeckDoc {
  const markdown = typeof row.markdown === "string" ? row.markdown : ""
  return {
    id,
    title: typeof row.title === "string" ? row.title : "Untitled",
    updatedAt: typeof row.updatedAt === "string" ? row.updatedAt : nowIso(),
    markdown,
    slides: markdown.trim() !== "" ? markdownToSlideItems(markdown) : [],
  }
}

export async function createDeckFromTitle(
  db: ConvexReactClient | null,
  _uid: string,
  title: string
): Promise<{ ok: true; deckId: string } | { ok: false; error: string }> {
  const v = validateDeckTitle(title)
  if (!v.ok) return v
  if (!db) return { ok: false, error: "Not connected." }
  try {
    const { deckId } = await db.mutation(api.decks.create, { title: v.title })
    return { ok: true, deckId }
  } catch (e) {
    return { ok: false, error: toErrorMessage(e) ?? "Create failed." }
  }
}

export async function updateDeckTitle(
  db: ConvexReactClient | null,
  _uid: string,
  deckId: string,
  title: string
): Promise<{ ok: true } | { ok: false; error: string }> {
  const v = validateDeckTitle(title)
  if (!v.ok) return v
  if (!db) return { ok: false, error: "Not connected." }
  try {
    await db.mutation(api.decks.updateTitle, {
      deckId: deckId as Id<"decks">,
      title: v.title,
    })
    return { ok: true }
  } catch (e) {
    return { ok: false, error: toErrorMessage(e) ?? "Update failed." }
  }
}

export async function updateDeckMarkdown(
  db: ConvexReactClient | null,
  _uid: string,
  deckId: string,
  markdown: string
): Promise<{ ok: true } | { ok: false; error: string }> {
  const v = validateDeckMarkdown(markdown)
  if (!v.ok) return v
  if (!db) return { ok: false, error: "Not connected." }
  try {
    await db.mutation(api.decks.updateMarkdown, {
      deckId: deckId as Id<"decks">,
      markdown,
    })
    return { ok: true }
  } catch (e) {
    return { ok: false, error: toErrorMessage(e) ?? "Save failed." }
  }
}

export async function deleteDeckById(
  db: ConvexReactClient | null,
  _uid: string,
  deckId: string
): Promise<{ ok: true } | { ok: false; error: string }> {
  if (!db) return { ok: false, error: "Not connected." }
  try {
    await db.mutation(api.decks.remove, { deckId: deckId as Id<"decks"> })
    return { ok: true }
  } catch (e) {
    return { ok: false, error: toErrorMessage(e) ?? "Delete failed." }
  }
}
