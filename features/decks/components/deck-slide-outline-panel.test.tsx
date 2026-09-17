import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { DeckSlideOutlinePanel } from "@/features/decks/components/deck-slide-outline-panel"
import { deckSlidesToRevealModels } from "@/features/decks/slide-markdown-document"
import { parseMarkdownDocumentToSlides } from "@/features/decks/slide-markdown-document"

const QUESTION_BODY = `? Prompt?\n\n1. A {correct}\n2. B\n`

function modelsFromMarkdown(md: string) {
  return deckSlidesToRevealModels(parseMarkdownDocumentToSlides(md))
}

describe("DeckSlideOutlinePanel battle shuffle", () => {
  it("shows a shuffle button on the Battle Royale row with the question count", () => {
    const slides = modelsFromMarkdown(
      `# Battle Royale\n\n---\n\n# Question\n\n${QUESTION_BODY}---\n\n# Question\n\n${QUESTION_BODY}`,
    )
    render(
      <DeckSlideOutlinePanel slides={slides} activeIndex={0} onSelect={() => {}} onShuffleBattleRoyale={() => {}} />,
    )
    expect(
      screen.getByRole("button", { name: /shuffle 2 battle questions/i }),
    ).toBeInTheDocument()
  })

  it("calls onShuffleBattleRoyale with the marker index without selecting", () => {
    const slides = modelsFromMarkdown(
      `# Battle Royale\n\n---\n\n# Question\n\n${QUESTION_BODY}---\n\n# Question\n\n${QUESTION_BODY}`,
    )
    const onSelect = vi.fn()
    const onShuffle = vi.fn()
    render(
      <DeckSlideOutlinePanel
        slides={slides}
        activeIndex={0}
        onSelect={onSelect}
        onShuffleBattleRoyale={onShuffle}
      />,
    )
    fireEvent.click(screen.getByRole("button", { name: /shuffle 2 battle questions/i }))
    expect(onShuffle).toHaveBeenCalledWith(0)
    expect(onSelect).not.toHaveBeenCalled()
  })

  it("disables shuffle when fewer than two questions follow the marker", () => {
    const slides = modelsFromMarkdown(`# Battle Royale\n\n---\n\n# Outro\n\ndone\n`)
    render(
      <DeckSlideOutlinePanel slides={slides} activeIndex={0} onSelect={() => {}} onShuffleBattleRoyale={() => {}} />,
    )
    expect(
      screen.getByRole("button", { name: /not enough battle questions/i }),
    ).toBeDisabled()
  })

  it("shows no shuffle button on non-battle rows", () => {
    const slides = modelsFromMarkdown(`# Intro\n\nhello\n---\n\n# Question\n\n${QUESTION_BODY}`)
    render(
      <DeckSlideOutlinePanel slides={slides} activeIndex={0} onSelect={() => {}} onShuffleBattleRoyale={() => {}} />,
    )
    expect(screen.queryByRole("button", { name: /shuffle.*battle/i })).toBeNull()
  })
})
