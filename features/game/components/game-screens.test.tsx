import { act, fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import type { QuestionBlock } from "@/features/decks/parse-slide-question"
import {
  buildGameLeaderboard,
  previousGameLeaderboard,
} from "@/features/game/game-leaderboard"
import type { PlayerDoc } from "@/features/live/types"

import {
  GameLeaderboardScreen,
  GamePodiumScreen,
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

function renderQuestion(
  props: Partial<Parameters<typeof GameQuestionScreen>[0]> = {}
) {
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
    expect(
      screen.getByRole("button", { name: /Green square/ })
    ).toHaveAttribute("aria-pressed", "true")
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
    render(
      <GameRevealScreen
        {...base}
        me={{ selectedIndex: 1, points: 1100, streak: 2 }}
      />
    )
    expect(screen.getByRole("status")).toHaveTextContent("Correct")
    expect(screen.getByText("+1100")).toBeInTheDocument()
    expect(screen.getByText(/Answer streak 2/)).toBeInTheDocument()
    expect(screen.getByLabelText("Correct answer")).toBeInTheDocument()
    expect(screen.getByText("Two pairs make four.")).toBeInTheDocument()
  })

  it("distinguishes a wrong answer from no answer", () => {
    const { rerender } = render(
      <GameRevealScreen
        {...base}
        me={{ selectedIndex: 0, points: 0, streak: 0 }}
      />
    )
    expect(screen.getByRole("status")).toHaveTextContent("Incorrect")
    rerender(
      <GameRevealScreen
        {...base}
        me={{ selectedIndex: null, points: 0, streak: 0 }}
      />
    )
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
    render(
      <GameLeaderboardScreen rows={buildGameLeaderboard(players)} meUid="p6" />
    )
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

describe("timed sequences", () => {
  function p(
    uid: string,
    playPoints: number,
    lastQuestionPoints: number
  ): PlayerDoc {
    return {
      id: uid,
      uid,
      name: uid,
      playPoints,
      streak: 0,
      lastQuestionPoints,
      prevRank: null,
    }
  }

  it("shows the old standings, then reorders to the new ones", () => {
    vi.useFakeTimers()
    try {
      // Bo overtakes Ada on the last question.
      const players = [p("Ada", 1200, 200), p("Bo", 1500, 1000)]
      render(
        <GameLeaderboardScreen
          rows={buildGameLeaderboard(players)}
          previousRows={previousGameLeaderboard(players)}
        />
      )
      const names = () =>
        screen
          .getAllByRole("listitem")
          .map((li) => li.textContent?.match(/Ada|Bo/)?.[0])
      expect(names()).toEqual(["Ada", "Bo"])
      act(() => {
        vi.advanceTimersByTime(1000)
      })
      expect(names()).toEqual(["Bo", "Ada"])
    } finally {
      vi.useRealTimers()
    }
  })

  it("reveals the podium 3rd → 2nd → 1st, then the viewer's summary", () => {
    vi.useFakeTimers()
    try {
      const rows = buildGameLeaderboard([
        p("Gold", 3000, 0),
        p("Silver", 2000, 0),
        p("Bronze", 1000, 0),
        p("Me", 500, 0),
      ])
      const onStep = vi.fn()
      render(<GamePodiumScreen rows={rows} meUid="Me" onStep={onStep} />)
      const hidden = (name: string) =>
        screen.getByText(name).closest("li")?.getAttribute("aria-hidden") ===
        "true"
      expect([hidden("Bronze"), hidden("Silver"), hidden("Gold")]).toEqual([
        true,
        true,
        true,
      ])

      act(() => {
        vi.advanceTimersByTime(700)
      })
      expect([hidden("Bronze"), hidden("Silver"), hidden("Gold")]).toEqual([
        false,
        true,
        true,
      ])

      // Each step's timer is scheduled after the previous step renders.
      act(() => {
        vi.advanceTimersByTime(1300)
      })
      expect([hidden("Silver"), hidden("Gold")]).toEqual([false, true])
      act(() => {
        vi.advanceTimersByTime(1600)
      })
      expect(hidden("Gold")).toBe(false)
      expect(screen.queryByRole("status")).toBeNull()

      act(() => {
        vi.advanceTimersByTime(900)
      })
      expect(onStep.mock.calls.map(([step]) => step)).toEqual([1, 2, 3, 4])
      expect(screen.getByRole("status")).toHaveTextContent(
        "You finished 4th with 500 points."
      )
    } finally {
      vi.useRealTimers()
    }
  })
})
