import { parseImportedSlideBody } from "@/features/decks/parse-slide-import"
import { deriveSlideLabel } from "@/features/decks/slide-label"
import type { DeckSlideView } from "@/features/decks/deck-types"
import {
  computePollKey,
  tryParsePollFromSlideBody,
} from "@/features/decks/parse-slide-poll"
import { parseQuestionSlideBody } from "@/features/decks/parse-slide-question"
import { tryParseCodeFromSlideBody } from "@/features/decks/parse-slide-code"
import { slideMarkdownToSafeHtml } from "@/features/decks/render-slide-markdown"
import {
  extractSpeakerNotes,
  stripSpeakerNotes,
} from "@/features/presenter-view/speaker-notes"
import type { RevealSlideModel } from "@/features/decks/slide-timeline"

export type ParsedSlide = { title: string; body: string }

const HEADING_LINE_RE = /^#{1,2}\s+(.+)$/

/**
 * Split deck Markdown on `\n---\n`. First `#` / `##` line in each chunk is the slide title.
 * Do not put a standalone `---` on its own line inside fenced code blocks (MVP limitation).
 * Treats missing `md` like empty string (e.g. Jazz field not synced yet).
 */
export function parseMarkdownDocumentToSlides(
  md?: string | null
): ParsedSlide[] {
  const normalized = (md ?? "").replace(/\r\n/g, "\n")
  if (normalized.trim() === "") return []

  const clean = normalized.replace(/^---\n?/, "")
  const chunks = clean.split("\n---\n")
  return chunks.map((chunk) => parseChunk(chunk))
}

function parseChunk(chunk: string): ParsedSlide {
  const trimmed = chunk.trim()
  if (trimmed === "") return { title: "", body: "" }

  const lines = trimmed.split("\n")
  let firstNonEmpty = -1
  let firstLine = ""
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i]!.trim()
    if (line !== "") {
      firstNonEmpty = i
      firstLine = line
      break
    }
  }
  if (firstNonEmpty === -1) return { title: "", body: "" }

  const m = firstLine.match(HEADING_LINE_RE)
  if (!m) {
    return { title: "", body: trimmed }
  }

  const title = m[1]!.trim()
  const rest = lines.slice(firstNonEmpty + 1).join("\n")
  return { title, body: rest.replace(/^\n+/, "") }
}

/** Serialize slide rows to a single Markdown document with `---` slide breaks. */
export function slidesToMarkdownDocument(slides: DeckSlideView[]): string {
  if (slides.length === 0) return ""
  return slides.map((s) => slideRowToChunk(s)).join("\n---\n")
}

function slideRowToChunk(slide: DeckSlideView): string {
  const t = slide.title.trim()
  if (t !== "") {
    const body = slide.body.replace(/^\s+/, "")
    return `# ${t}\n\n${body}`
  }
  return slide.body.trim()
}

/** True when `md` parses to the same slide title/body pairs as `slides` (ignores ids and timestamps). */
export function markdownMatchesSlides(
  md: string,
  slides: DeckSlideView[]
): boolean {
  const parsed = parseMarkdownDocumentToSlides(md)
  if (parsed.length !== slides.length) return false
  for (let i = 0; i < parsed.length; i++) {
    const p = parsed[i]!
    const v = slides[i]!
    if (p.title !== v.title.trim()) return false
    if (p.body !== v.body) return false
  }
  return true
}

/**
 * Presenter: while live, use frozen `LiveSession.markdown` so `pollKey` matches stored
 * `poll_votes`; otherwise use the current deck serialized to markdown.
 */
export function presenterRevealSlidesFromSources(args: {
  liveMarkdown: string | null | undefined
  deckViews: DeckSlideView[]
}): RevealSlideModel[] {
  const { liveMarkdown, deckViews } = args
  const md =
    typeof liveMarkdown === "string" && liveMarkdown.trim() !== ""
      ? liveMarkdown
      : slidesToMarkdownDocument(deckViews)
  return deckSlidesToRevealModels(parseMarkdownDocumentToSlides(md))
}

/** Same mapping as Present mode: HTML from body Markdown; poll slides use `poll` and empty `html`. */
export function deckSlidesToRevealModels(
  slides: ParsedSlide[]
): RevealSlideModel[] {
  return slides.map((s) => revealModelForSlide(s.title, s.body))
}

// Per-slide cache for the expensive marked + KaTeX + DOMPurify pipeline.
// Typing edits one slide at a time, so cache hits keep every other slide
// referentially stable — memoized thumbnails below skip re-rendering them.
// Pure function of (title, body); safe to share across editor/preview/live.
const REVEAL_MODEL_CACHE_MAX = 300
const revealModelCache = new Map<string, RevealSlideModel>()

export function clearRevealModelCache(): void {
  revealModelCache.clear()
}

function revealModelForSlide(title: string, body: string): RevealSlideModel {
  const key = `${title}\0${body}`
  const hit = revealModelCache.get(key)
  if (hit !== undefined) {
    revealModelCache.delete(key)
    revealModelCache.set(key, hit)
    return hit
  }
  const model = buildRevealModel(title, body)
  revealModelCache.set(key, model)
  if (revealModelCache.size > REVEAL_MODEL_CACHE_MAX) {
    const oldest = revealModelCache.keys().next()
    if (!oldest.done) revealModelCache.delete(oldest.value)
  }
  return model
}

/**
 * Defers the marked + KaTeX + DOMPurify pipeline (the hottest synchronous
 * cost in the editor) until a slide is actually rendered. The outline
 * virtualizer, preview `SlideBody`, and presenter only read `html` for
 * on-screen slides, so long decks no longer pay for every slide up front.
 * `html` stays enumerable, so spreads/serialization still see a string.
 */
function withLazyHtml(
  model: RevealSlideModel,
  markdown: string
): RevealSlideModel {
  let html: string | undefined
  Object.defineProperty(model, "html", {
    enumerable: true,
    configurable: true,
    get() {
      html ??= slideMarkdownToSafeHtml(markdown)
      return html
    },
  })
  return model
}

function buildRevealModel(title: string, body: string): RevealSlideModel {
  // Strip presenter-only `::: notes` before all other parsing so
  // pollKey/questionKey stay stable and notes never reach audience HTML.
  const notes = extractSpeakerNotes(body)
  const stripped = stripSpeakerNotes(body)
  const imported = parseImportedSlideBody(stripped)
  if (imported.kind === "invalid-import") {
    return {
      title,
      html: "",
      label: deriveSlideLabel({ title, body: stripped, image: true }),
      importedImage: null,
      poll: null,
      question: null,
      code: null,
      interactiveError: imported.block,
      notes,
    }
  }

  if (imported.kind === "imported-image") {
    return {
      title,
      html: "",
      label: deriveSlideLabel({ title, body: stripped, image: true }),
      importedImage: imported.block,
      poll: null,
      question: null,
      code: null,
      interactiveError: null,
      notes,
    }
  }

  const question = parseQuestionSlideBody({
    slideTitle: title,
    body: stripped,
  })

  if (question.kind === "invalid-question") {
    return {
      title,
      html: "",
      label: deriveSlideLabel({ title, body: stripped }),
      importedImage: null,
      poll: null,
      question: null,
      code: null,
      interactiveError: question.block,
      notes,
    }
  }

  if (question.kind === "question") {
    return {
      title,
      html: "",
      label: deriveSlideLabel({
        title,
        body: stripped,
        prompt: question.block.prompt,
      }),
      importedImage: null,
      poll: null,
      question: question.block,
      code: null,
      interactiveError: null,
      notes,
    }
  }

  const rawCode = tryParseCodeFromSlideBody(stripped)
  if (rawCode) {
    return {
      title,
      html: "",
      label: deriveSlideLabel({
        title,
        body: stripped,
        code: true,
        codeLanguage: rawCode.language,
      }),
      importedImage: null,
      poll: null,
      question: null,
      code: rawCode,
      interactiveError: null,
      notes,
    }
  }

  const raw = tryParsePollFromSlideBody(stripped)
  if (!raw) {
    const t = title.trim()
    const md = t !== "" ? `# ${t}\n\n${stripped}` : stripped
    return withLazyHtml(
      {
        title,
        html: "",
        label: deriveSlideLabel({ title, body: stripped }),
        importedImage: null,
        poll: null,
        question: null,
        code: null,
        interactiveError: null,
        notes,
      },
      md
    )
  }
  const mergedTitle = raw.title?.trim() || title.trim() || undefined
  const poll = {
    type: "poll" as const,
    prompt: raw.prompt,
    options: raw.options,
    pollKey: computePollKey({
      title: mergedTitle ?? "",
      prompt: raw.prompt,
      options: raw.options,
    }),
    ...(mergedTitle ? { title: mergedTitle } : {}),
  }
  return {
    title,
    html: "",
    label: deriveSlideLabel({
      title: mergedTitle ?? title,
      body: stripped,
      prompt: raw.prompt,
    }),
    importedImage: null,
    poll,
    question: null,
    code: null,
    interactiveError: null,
    notes,
  }
}
