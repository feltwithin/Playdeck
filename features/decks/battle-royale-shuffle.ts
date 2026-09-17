import type { RevealSlideModel } from "@/features/decks/slide-timeline"
import type { ParsedSlide } from "@/features/decks/slide-markdown-document"

export const BATTLE_ROYALE_TITLE_LC = "battle royale"

/** True when a slide title is a `# Battle Royale` section marker. */
export function isBattleRoyaleMarker(title: string | null | undefined): boolean {
  return (title ?? "").trim().toLowerCase() === BATTLE_ROYALE_TITLE_LC
}

/** Empty placeholder slides are skipped (not shuffled, don't end the section). */
function isEmptyRevealSlide(slide: RevealSlideModel): boolean {
  return (
    slide.question == null &&
    slide.poll == null &&
    slide.code == null &&
    slide.importedImage == null &&
    slide.interactiveError == null &&
    slide.html.trim() === ""
  )
}

/**
 * Question slide indices for the Battle Royale section starting at
 * `markerIndex`: contiguous `question` slides after the marker, stopping at
 * the first real non-question slide. Empty slides are skipped.
 */
export function getBattleRoyaleQuestionIndices(
  slides: RevealSlideModel[],
  markerIndex: number,
): number[] {
  if (markerIndex < 0 || markerIndex >= slides.length) return []
  if (!isBattleRoyaleMarker(slides[markerIndex]?.title)) return []

  const indices: number[] = []
  for (let j = markerIndex + 1; j < slides.length; j++) {
    const slide = slides[j]
    if (!slide) continue
    if (slide.question) {
      indices.push(j)
      continue
    }
    if (isEmptyRevealSlide(slide)) continue
    break
  }
  return indices
}

/** Fisher-Yates permutation of `[0, count)`. Inject `random` for tests. */
export function shuffledPermutation(
  count: number,
  random: () => number = Math.random,
): number[] {
  const order = Array.from({ length: count }, (_, i) => i)
  for (let i = order.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1))
    const a = order[i]!
    order[i] = order[j]!
    order[j] = a
  }
  return order
}

/**
 * Return a copy of `items` with the elements at `questionIndices` reordered
 * by Fisher-Yates. Guarantees a visible change when `questionIndices >= 2`
 * (retries once, then swaps the first two on a no-op draw).
 */
export function shuffleItemsAtIndices<T>(
  items: readonly T[],
  questionIndices: readonly number[],
  random: () => number = Math.random,
): T[] {
  const next = [...items]
  if (questionIndices.length < 2) return next

  const picked = questionIndices.map((idx) => items[idx] as T)
  let order = shuffledPermutation(picked.length, random)
  const isIdentity = order.every((v, i) => v === i)
  if (isIdentity) {
    order = shuffledPermutation(picked.length, random)
  }
  const stillIdentity = order.every((v, i) => v === i)
  if (stillIdentity) {
    // Deterministic fallback so the user always sees a change.
    const tmp = order[0]!
    order[0] = order[1]!
    order[1] = tmp
  }

  questionIndices.forEach((targetIdx, pos) => {
    next[targetIdx] = picked[order[pos]!] as T
  })
  return next
}

/** Serialize parsed slides back to a `\n---\n` Markdown document. */
export function parsedSlidesToMarkdown(slides: ParsedSlide[]): string {
  if (slides.length === 0) return ""
  return slides
    .map((s) => {
      const t = s.title.trim()
      if (t !== "") {
        const body = s.body.replace(/^\s+/, "")
        return `# ${t}\n\n${body}`
      }
      return s.body.trim()
    })
    .join("\n---\n")
}
