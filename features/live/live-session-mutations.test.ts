import type { OptimisticLocalStore } from "convex/browser"
import { getFunctionName } from "convex/server"
import { describe, expect, test } from "vitest"

import { api } from "@/convex/_generated/api"
import type { Id } from "@/convex/_generated/dataModel"
import {
  gradeTypedQuestionResponse,
  mapLiveSessionDoc,
  optimisticPollVote,
  optimisticSlideIndex,
  optimisticStartQuestion,
  optimisticStopQuestion,
  optimisticSubmitAnswer,
} from "@/features/live/live-session-mutations"
import {
  INPUT_CORRECT_INDEX,
  INPUT_INCORRECT_INDEX,
} from "@/features/decks/parse-slide-question"

describe("mapLiveSessionDoc", () => {
  test("treats empty joinCode as unset (null)", () => {
    const doc = mapLiveSessionDoc("sess-1", {
      deckId: "deck-1",
      deckTitle: "EA1",
      markdown: "# Hi",
      activeSlideIndex: 0,
      status: "live",
      isLobbyVisible: true,
      presenterId: "acct-1",
      closedPollKeys: [],
      joinCode: "",
      openQuestionKey: "",
      createdAt: "2026-01-01T00:00:00.000Z",
      updatedAt: "2026-01-01T00:00:00.000Z",
    })
    expect(doc.joinCode).toBeNull()
    expect(doc.openQuestionKey).toBeNull()
    expect(doc.deckId).toBe("deck-1")
  })

  test("keeps non-empty joinCode", () => {
    const doc = mapLiveSessionDoc("sess-1", {
      deckId: "deck-1",
      deckTitle: "EA1",
      markdown: "# Hi",
      activeSlideIndex: 0,
      status: "live",
      isLobbyVisible: true,
      presenterId: "acct-1",
      closedPollKeys: [],
      joinCode: "482917",
      createdAt: "2026-01-01T00:00:00.000Z",
      updatedAt: "2026-01-01T00:00:00.000Z",
    })
    expect(doc.joinCode).toBe("482917")
  })
})

describe("gradeTypedQuestionResponse", () => {
  const input = { fields: [{ answers: [{ kind: "expression" as const, latex: "2x" }] }] }

  test("equivalent expression maps to the Correct option", async () => {
    const graded = await gradeTypedQuestionResponse(input, [
      { kind: "expression", latex: "x+x" },
    ])
    expect(graded.optionIndex).toBe(INPUT_CORRECT_INDEX)
    expect(graded.answerLatex).toContain("x+x")
  })

  test("wrong expression maps to the Incorrect option", async () => {
    const graded = await gradeTypedQuestionResponse(input, [
      { kind: "expression", latex: "3x" },
    ])
    expect(graded.optionIndex).toBe(INPUT_INCORRECT_INDEX)
  })
})

/** In-memory stand-in for Convex's optimistic local store. */
function fakeStore(): OptimisticLocalStore & {
  peek: (name: string, args?: unknown) => unknown
} {
  const values = new Map<string, { name: string; args: unknown; value: unknown }>()
  const key = (query: unknown, args: unknown) =>
    `${getFunctionName(query as never)}:${JSON.stringify(args)}`
  return {
    getQuery: (query: unknown, args?: unknown) =>
      values.get(key(query, args ?? {}))?.value,
    setQuery: (query: unknown, args: unknown, value: unknown) => {
      values.set(key(query, args), {
        name: getFunctionName(query as never),
        args,
        value,
      })
    },
    getAllQueries: (query: unknown) =>
      [...values.values()]
        .filter((entry) => entry.name === getFunctionName(query as never))
        .map(({ args, value }) => ({ args, value })),
    peek: (name: string, args: unknown = { sessionId: SESSION }) =>
      values.get(`${name}:${JSON.stringify(args)}`)?.value,
  } as never
}

const SESSION = "sess-1" as Id<"liveSessions">

describe("optimistic question updates", () => {
  test("start shows a new question as open with its deadline", () => {
    const store = fakeStore()
    store.setQuery(
      api.questions.listStates,
      { sessionId: SESSION } as never,
      [] as never
    )
    store.setQuery(
      api.liveSessions.getState,
      { sessionId: SESSION } as never,
      { _id: SESSION, openQuestionKey: undefined } as never
    )
    optimisticStartQuestion(store, {
      sessionId: SESSION,
      questionKey: "q1",
      durationSec: 30,
      correctOptionIndex: 2,
    })
    const rows = store.peek("questions:listStates") as {
      questionKey: string
      status: string
      deadlineMs?: number
      openedAtMs?: number
    }[]
    expect(rows).toHaveLength(1)
    expect(rows[0]?.status).toBe("open")
    expect(rows[0]!.deadlineMs! - rows[0]!.openedAtMs!).toBe(30_000)
    expect(
      (store.peek("liveSessions:getState") as { openQuestionKey?: string })
        .openQuestionKey
    ).toBe("q1")
  })

  test("stop reveals the open question and clears the session's key", () => {
    const store = fakeStore()
    store.setQuery(
      api.questions.listStates,
      { sessionId: SESSION } as never,
      [{ _id: "s1", questionKey: "q1", status: "open" }] as never
    )
    store.setQuery(
      api.liveSessions.getState,
      { sessionId: SESSION } as never,
      { _id: SESSION, openQuestionKey: "q1" } as never
    )
    optimisticStopQuestion(store, { sessionId: SESSION, questionKey: "q1" })
    const rows = store.peek("questions:listStates") as { status: string }[]
    expect(rows[0]?.status).toBe("revealed")
    expect(
      (store.peek("liveSessions:getState") as { openQuestionKey?: string })
        .openQuestionKey
    ).toBeUndefined()
  })

  test("does nothing when the states query isn't loaded", () => {
    const store = fakeStore()
    optimisticStartQuestion(store, { sessionId: SESSION, questionKey: "q1" })
    expect(store.peek("questions:listStates")).toBeUndefined()
  })
})

describe("optimistic student updates", () => {
  const POLL_ARGS = { sessionId: SESSION, pollKey: "p1" }
  const SUB_ARGS = { sessionId: SESSION, mine: true }

  test("a vote is added, then changed in place", () => {
    const store = fakeStore()
    const other = { uid: "u2", pollKey: "p1", optionIndex: 0 }
    store.setQuery(api.polls.listVotes, POLL_ARGS as never, [other] as never)
    // A different poll's tally is left alone.
    store.setQuery(
      api.polls.listVotes,
      { sessionId: SESSION, pollKey: "p2" } as never,
      [] as never
    )
    const vote = { ...POLL_ARGS, optionIndex: 2, optionCount: 3 }
    optimisticPollVote(store, vote, "u1")
    expect(store.peek("polls:listVotes", POLL_ARGS)).toMatchObject([
      other,
      { uid: "u1", pollKey: "p1", optionIndex: 2 },
    ])
    expect(
      store.peek("polls:listVotes", { sessionId: SESSION, pollKey: "p2" })
    ).toEqual([])

    optimisticPollVote(store, { ...vote, optionIndex: 1 }, "u1")
    const rows = store.peek("polls:listVotes", POLL_ARGS) as {
      uid: string
      optionIndex: number
    }[]
    expect(rows).toHaveLength(2)
    expect(rows[1]).toMatchObject({ uid: "u1", optionIndex: 1 })
  })

  test("an answer shows as submitted once, keeping a typed answer's LaTeX", () => {
    const store = fakeStore()
    store.setQuery(api.questions.listSubmissions, SUB_ARGS as never, [] as never)
    const answer = {
      sessionId: SESSION,
      questionKey: "q1",
      optionIndex: 0,
      optionCount: 2,
      answerLatex: "\\frac{1}{2}",
    }
    optimisticSubmitAnswer(store, answer, "u1")
    optimisticSubmitAnswer(store, { ...answer, optionIndex: 1 }, "u1")
    expect(store.peek("questions:listSubmissions", SUB_ARGS)).toMatchObject([
      { uid: "u1", questionKey: "q1", optionIndex: 0, answerLatex: "\\frac{1}{2}" },
    ])
  })

  test("a slide change moves the session, clamped like the server", () => {
    const store = fakeStore()
    store.setQuery(
      api.liveSessions.getState,
      { sessionId: SESSION } as never,
      { _id: SESSION, activeSlideIndex: 0 } as never
    )
    optimisticSlideIndex(store, { sessionId: SESSION, index: 9, slideCount: 4 })
    expect(
      (store.peek("liveSessions:getState") as { activeSlideIndex: number })
        .activeSlideIndex
    ).toBe(3)
  })
})
