import { describe, expect, test } from "vitest"

import { mapLiveSessionDoc } from "@/features/live/live-session-mutations"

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
