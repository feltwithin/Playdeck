import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import type { QuestionBlock } from "@/features/decks/parse-slide-question"
import { buildGameLeaderboard } from "@/features/game/game-leaderboard"
import type { PlayerDoc } from "@/features/live/types"

import {
  GameLeaderboardScreen,
  GameQuestionScreen,
  GameRevealScreen,
} from "./game-screens"

const question: QuestionBlock = {
  type: "question",
  questionKey: "q1",
  prompt: "What is 2 + 2?",
  options: [
    { text: "3", isCorrect: false },
    { text: "4", isCorrect: true },
    { text: "5", isCorrect: false },
    { text: "22", isCorrect: false },
  ],
  correctOptionIndex: 1,
  explanation: "Two pairs make four.",
}

function renderQuestion(props: Partial<Parameters<typeof GameQuestionScreen>[0]> = {}) {
  const onAnswer = vi.fn()
  render(
    <GameQuestionScreen
      question={question}
      number={1}
      total={3}
      secondsLeft={12}
      durationSec={20}
      selectedIndex={null}
      onAnswer={onAnswer}
      {...props}
    />
  )
  return { onAnswer }
}

describe("GameQuestionScreen", () => {
  it("answers by clicking a tile", () => {
    const { onAnswer } = renderQuestion()
    fireEvent.click(screen.getByRole("button", { name: /Yellow circle/ }))
    expect(onAnswer).toHaveBeenCalledWith(2)
  })

  it("answers with number keys", () => {
    const { onAnswer } = renderQuestion()
    fireEvent.keyDown(window, { key: "2" })
    expect(onAnswer).toHaveBeenCalledWith(1)
    fireEvent.keyDown(window, { key: "9" })
    expect(onAnswer).toHaveBeenCalledTimes(1)
  })

  it("locks every tile once an answer is in", () => {
    const { onAnswer } = renderQuestion({ selectedIndex: 3 })
    for (const button of screen.getAllByRole("button")) {
      expect(button).toBeDisabled()
    }
    expect(screen.getByRole("button", { name: /Green square/ })).toHaveAttribute(
      "aria-pressed",
      "true"
    )
    fireEvent.keyDown(window, { key: "1" })
    expect(onAnswer).not.toHaveBeenCalled()
    expect(screen.getByText(/Answer locked in/)).toBeInTheDocument()
  })

  it("stops accepting answers at zero", () => {
    const { onAnswer } = renderQuestion({ secondsLeft: 0 })
    fireEvent.keyDown(window, { key: "1" })
    expect(onAnswer).not.toHaveBeenCalled()
    expect(screen.getByText("Time's up!")).toBeInTheDocument()
  })

  it("renders read-only tiles and answer progress on the host stage", () => {
    renderQuestion({ onAnswer: undefined, answeredCount: 3, playerCount: 7 })
    expect(screen.queryAllByRole("button")).toHaveLength(0)
    expect(screen.getByText("3/7 answered")).toBeInTheDocument()
  })
})

describe("GameRevealScreen", () => {
  const base = {
    question,
    number: 1,
    total: 3,
    counts: [1, 5, 0, 2],
    answeredCount: 8,
  }

  it("celebrates a correct answer with points and streak", () => {
    render(<GameRevealScreen {...base} me={{ selectedIndex: 1, points: 1100, streak: 2 }} />)
    expect(screen.getByRole("status")).toHaveTextContent("Correct")
    expect(screen.getByText("+1100")).toBeInTheDocument()
    expect(screen.getByText(/Answer streak 2/)).toBeInTheDocument()
    expect(screen.getByLabelText("Correct answer")).toBeInTheDocument()
    expect(screen.getByText("Two pairs make four.")).toBeInTheDocument()
  })

  it("distinguishes a wrong answer from no answer", () => {
    const { rerender } = render(
      <GameRevealScreen {...base} me={{ selectedIndex: 0, points: 0, streak: 0 }} />
    )
    expect(screen.getByRole("status")).toHaveTextContent("Incorrect")
    rerender(<GameRevealScreen {...base} me={{ selectedIndex: null, points: 0, streak: 0 }} />)
    expect(screen.getByRole("status")).toHaveTextContent("Time's up")
  })
})

describe("GameLeaderboardScreen", () => {
  const players: PlayerDoc[] = Array.from({ length: 8 }, (_, i) => ({
    id: `p${i}`,
    uid: `p${i}`,
    name: `Player ${i}`,
    playPoints: 1000 - i * 100,
    streak: 0,
    lastQuestionPoints: null,
    prevRank: null,
  }))

  it("shows the top five plus the viewer's own row and gap", () => {
    render(<GameLeaderboardScreen rows={buildGameLeaderboard(players)} meUid="p6" />)
    const items = screen.getAllByRole("listitem")
    // 5 top rows, then "me" (the ⋯ separator is hidden from assistive tech).
    expect(items).toHaveLength(6)
    expect(items[5]).toHaveAttribute("aria-current", "true")
    expect(items[5]).toHaveTextContent("Player 6")
    expect(screen.getByRole("status")).toHaveTextContent(
      "You're 7th — 100 points behind Player 5"
    )
  })
})
