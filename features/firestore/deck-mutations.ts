import {
  addDoc,
  deleteDoc,
  serverTimestamp,
  updateDoc,
  type Firestore,
} from "firebase/firestore"

import { deckDocRef, decksCollectionRef } from "@/features/firestore/refs"
import type { DeckDoc, DeckSlideItem } from "@/features/firestore/types"
import { parseMarkdownDocumentToSlides } from "@/features/decks/slide-markdown-document"

export function nowIso(): string {
  return new Date().toISOString()
}

export function newSlideId(): string {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
    return crypto.randomUUID()
  }
  return `slide_${Math.random().toString(36).slice(2)}${Date.now().toString(36)}`
}

export function validateDeckTitle(title: string): { ok: true; title: string } | { ok: false; error: string } {
  const trimmed = title.trim()
  if (!trimmed) return { ok: false, error: "Title is required." }
  return { ok: true, title: trimmed }
}

export function validateDeckMarkdown(markdown: string):
  | { ok: true }
  | { ok: false; error: string } {
  const slides = parseMarkdownDocumentToSlides(markdown)
  if (slides.length === 0) {
    return { ok: false, error: "Add at least one slide (Markdown cannot be empty)." }
  }
  const hasContent = slides.some(
    (s) => s.title.trim() !== "" || s.body.trim() !== "",
  )
  if (!hasContent) {
    return { ok: false, error: "Add at least one slide (Markdown cannot be empty)." }
  }
  return { ok: true }
}

export function markdownToSlideItems(
  markdown: string,
  prevItems?: Pick<DeckSlideItem, "id">[],
): DeckSlideItem[] {
  // Reuse the previous slide id by index so every autosave doesn't mint
  // brand-new ids (which churns snapshot keys, outline state, and any
  // id-keyed UI). Only genuinely new positions get fresh ids.
  return parseMarkdownDocumentToSlides(markdown).map((s, i) => ({
    id: prevItems?.[i]?.id ?? newSlideId(),
    title: s.title,
    body: s.body,
  }))
}

export function slideItemsToViews(slides: DeckSlideItem[]) {
  return slides.map((s) => ({
    id: s.id,
    title: s.title,
    body: s.body,
    updated_at: "",
  }))
}

export function mapDeckDoc(id: string, data: Record<string, unknown>): DeckDoc {
  const rawSlides = Array.isArray(data.slides) ? data.slides : []
  return {
    id,
    title: typeof data.title === "string" ? data.title : "Untitled",
    updatedAt:
      typeof data.updatedAt === "string" ? data.updatedAt : nowIso(),
    slides: rawSlides.map((s, i) => {
      const r = s as Record<string, unknown>
      return {
        id: typeof r.id === "string" ? r.id : `slide_${i}`,
        title: typeof r.title === "string" ? r.title : "",
        body: typeof r.body === "string" ? r.body : "",
      }
    }),
  }
}

export async function createDeckFromTitle(
  db: Firestore,
  uid: string,
  title: string,
): Promise<{ ok: true; deckId: string } | { ok: false; error: string }> {
  const v = validateDeckTitle(title)
  if (!v.ok) return v
  const now = nowIso()
  const ref = await addDoc(decksCollectionRef(db, uid), {
    title: v.title,
    updatedAt: now,
    slides: [{ id: newSlideId(), title: "", body: `# ${v.title}\n\n` }],
    createdAt: serverTimestamp(),
  })
  return { ok: true, deckId: ref.id }
}

export async function updateDeckTitle(
  db: Firestore,
  uid: string,
  deckId: string,
  title: string,
): Promise<{ ok: true } | { ok: false; error: string }> {
  const v = validateDeckTitle(title)
  if (!v.ok) return v
  await updateDoc(deckDocRef(db, uid, deckId), {
    title: v.title,
    updatedAt: nowIso(),
  })
  return { ok: true }
}

export async function replaceSlidesFromMarkdown(
  db: Firestore,
  uid: string,
  deckId: string,
  markdown: string,
  prevItems?: Pick<DeckSlideItem, "id">[],
): Promise<{ ok: true } | { ok: false; error: string }> {
  const v = validateDeckMarkdown(markdown)
  if (!v.ok) return v
  await updateDoc(deckDocRef(db, uid, deckId), {
    slides: markdownToSlideItems(markdown, prevItems),
    updatedAt: nowIso(),
  })
  return { ok: true }
}

export async function deleteDeckById(
  db: Firestore,
  uid: string,
  deckId: string,
): Promise<{ ok: true } | { ok: false; error: string }> {
  try {
    await deleteDoc(deckDocRef(db, uid, deckId))
    return { ok: true }
  } catch (e) {
    return { ok: false, error: e instanceof Error ? e.message : "Delete failed." }
  }
}
