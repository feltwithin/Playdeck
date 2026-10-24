/// <reference types="vite/client" />
// @vitest-environment edge-runtime
import { convexTest } from "convex-test"
import { describe, expect, test } from "vitest"

import { api } from "./_generated/api"
import schema from "./schema"

const modules = import.meta.glob("./**/*.ts")

const QUESTION_KEY = "question_abc"

const DECK = `# Intro

Welcome.

---

# Check

? What is $2+2$?

1. 3
2. 4 {correct}

**Explain:** Count it out.

::: notes
Teacher-only hint.
:::

---

# Later

? Not shown yet?

1. Yes {correct}
2. No
`

async function setup() {
  const t = convexTest(schema, modules)
  const asPresenter = t.withIdentity({ subject: "presenter" })
  const asA = t.withIdentity({ subject: "student-a" })
  const asB = t.withIdentity({ subject: "student-b" })
  const { deckId } = await asPresenter.mutation(api.decks.create, {
    title: "Arithmetic",
  })
  const { sessionId } = await asPresenter.mutation(api.liveSessions.goLive, {
    deckId,
    deckTitle: "Arithmetic",
    markdown: DECK,
    slideCount: 3,
    activeSlideIndex: 1,
  })
  await asA.mutation(api.players.join, { sessionId, name: "Ada" })
  const save = (slideIndex = 1, questionKey = QUESTION_KEY) =>
    asA.mutation(api.savedTakeaways.saveQuestion, {
      sessionId,
      slideIndex,
      questionKey,
    })
  return { t, asPresenter, asA, asB, sessionId, save }
}

describe("saved takeaways", () => {
  test("saves the slide verbatim from the frozen deck, notes stripped", async () => {
    const { asA, save } = await setup()
    const { savedTakeawayId } = await save()
    const list = await asA.query(api.savedTakeaways.listMine, {})
    expect(list).toEqual([
      expect.objectContaining({ deckTitle: "Arithmetic", questionCount: 1 }),
    ])
    const saved = await asA.query(api.savedTakeaways.getMine, {
      savedTakeawayId,
    })
    expect(saved?.questions).toHaveLength(1)
    expect(saved?.questions[0]?.title).toBe("Check")
    expect(saved?.questions[0]?.body).toContain("**Explain:** Count it out.")
    expect(saved?.questions[0]?.body).not.toContain("Teacher-only")
  })

  test("saving twice keeps one copy; unsave removes the empty TakeAway", async () => {
    const { asA, sessionId, save } = await setup()
    await save()
    await save()
    await expect(
      asA.query(api.savedTakeaways.savedKeysForSession, { sessionId })
    ).resolves.toEqual([QUESTION_KEY])
    await asA.mutation(api.savedTakeaways.unsaveQuestion, {
      sessionId,
      questionKey: QUESTION_KEY,
    })
    await expect(asA.query(api.savedTakeaways.listMine, {})).resolves.toEqual(
      []
    )
  })

  test("an open question cannot be saved until it ends", async () => {
    const { asPresenter, sessionId, save } = await setup()
    await asPresenter.mutation(api.questions.start, {
      sessionId,
      questionKey: QUESTION_KEY,
      correctOptionIndex: 1,
    })
    await expect(save()).rejects.toThrow("Save this question after it ends.")
    await asPresenter.mutation(api.questions.stop, {
      sessionId,
      questionKey: QUESTION_KEY,
    })
    await expect(save()).resolves.toBeTruthy()
  })

  test("slides past the presenter cannot be saved", async () => {
    const { save } = await setup()
    await expect(save(2, "later")).rejects.toThrow(
      "That slide isn't available yet."
    )
  })

  test("only players can save, and each student sees only their own", async () => {
    const { asA, asB, sessionId, save } = await setup()
    await expect(
      asB.mutation(api.savedTakeaways.saveQuestion, {
        sessionId,
        slideIndex: 1,
        questionKey: QUESTION_KEY,
      })
    ).rejects.toThrow("Join the session to save questions.")
    const { savedTakeawayId } = await save()
    await expect(
      asB.query(api.savedTakeaways.getMine, { savedTakeawayId })
    ).resolves.toBeNull()
    await expect(asB.query(api.savedTakeaways.listMine, {})).resolves.toEqual(
      []
    )
    await expect(
      asA.query(api.savedTakeaways.getMine, { savedTakeawayId })
    ).resolves.not.toBeNull()
  })
})
