import type { Db } from "jazz-tools"

import { app } from "@/schema"
import { deckById } from "@/features/live/refs"
import type { DeckDoc, DeckSlideItem } from "@/features/live/types"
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

/** Map a Jazz deck row to the plain `DeckDoc` shape used across the UI. */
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

/** Legacy mapper (plain record) — kept for tests and non-Jazz callers. */
export function mapDeckDoc(id: string, data: Record<string, unknown>): DeckDoc {
  return mapDeckRow(id, data)
}

export async function createDeckFromTitle(
  db: Db,
  uid: string,
  title: string
): Promise<{ ok: true; deckId: string } | { ok: false; error: string }> {
  const v = validateDeckTitle(title)
  if (!v.ok) return v
  const now = nowIso()
  try {
    // Local-first: the insert applies instantly and syncs in the background.
    // (Never `wait` on edge/global here — that would hang while offline.)
    const { value } = db.insert(app.decks, {
      ownerId: uid,
      title: v.title,
      markdown: `# ${v.title}\n\n`,
      updatedAt: now,
      createdAt: now,
    })
    return { ok: true, deckId: value.id }
  } catch (e) {
    return {
      ok: false,
      error: e instanceof Error ? e.message : "Create failed.",
    }
  }
}

export async function updateDeckTitle(
  db: Db,
  uid: string,
  deckId: string,
  title: string
): Promise<{ ok: true } | { ok: false; error: string }> {
  const v = validateDeckTitle(title)
  if (!v.ok) return v
  try {
    const existing = await db.one(deckById(deckId))
    if (!existing || existing.ownerId !== uid) {
      return { ok: false, error: "Deck not found." }
    }
    db.update(app.decks, existing.id, { title: v.title, updatedAt: nowIso() })
    return { ok: true }
  } catch (e) {
    return {
      ok: false,
      error: e instanceof Error ? e.message : "Update failed.",
    }
  }
}

export async function updateDeckMarkdown(
  db: Db,
  uid: string,
  deckId: string,
  markdown: string
): Promise<{ ok: true } | { ok: false; error: string }> {
  const v = validateDeckMarkdown(markdown)
  if (!v.ok) return v
  try {
    const existing = await db.one(deckById(deckId))
    if (!existing || existing.ownerId !== uid) {
      return { ok: false, error: "Deck not found." }
    }
    db.update(app.decks, existing.id, { markdown, updatedAt: nowIso() })
    return { ok: true }
  } catch (e) {
    return { ok: false, error: e instanceof Error ? e.message : "Save failed." }
  }
}

export async function deleteDeckById(
  db: Db,
  uid: string,
  deckId: string
): Promise<{ ok: true } | { ok: false; error: string }> {
  try {
    const existing = await db.one(deckById(deckId))
    if (!existing || existing.ownerId !== uid) {
      return { ok: false, error: "Deck not found." }
    }
    db.delete(app.decks, existing.id)
    return { ok: true }
  } catch (e) {
    return {
      ok: false,
      error: e instanceof Error ? e.message : "Delete failed.",
    }
  }
}
