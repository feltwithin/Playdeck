import { schema as s } from "jazz-tools";

export default s.defineMigration({
  migrate: {
    "questionSubmissions": {
      "submittedAtMs": s.add.float({ default: null }),
    },
  },
  fromHash: "18865c3e1fa3",
  toHash: "e4e02408ea72",
  from: {
    liveSessions: s.table({
      presenterId: s.uuid(),
      deckId: s.uuid(),
      deckTitle: s.string(),
      markdown: s.string(),
      activeSlideIndex: s.int(),
      status: s.enum("live", "ended"),
      isLobbyVisible: s.boolean(),
      closedPollKeys: s.array(s.string()),
      openQuestionKey: s.string().optional(),
      joinCode: s.string().optional(),
      createdAt: s.string(),
      updatedAt: s.string(),
    }),
    questionSubmissions: s.table({
      sessionId: s.ref("liveSessions"),
      uid: s.uuid(),
      questionKey: s.string(),
      optionIndex: s.int(),
    }),
  },
  to: {
    liveSessions: s.table({
      presenterId: s.uuid(),
      deckId: s.uuid(),
      deckTitle: s.string(),
      markdown: s.string(),
      activeSlideIndex: s.int(),
      status: s.enum("live", "ended"),
      isLobbyVisible: s.boolean(),
      closedPollKeys: s.array(s.string()),
      openQuestionKey: s.string().optional(),
      joinCode: s.string().optional(),
      createdAt: s.string(),
      updatedAt: s.string(),
    }),
    questionSubmissions: s.table({
      sessionId: s.ref("liveSessions"),
      uid: s.uuid(),
      questionKey: s.string(),
      optionIndex: s.int(),
      submittedAtMs: s.float().optional(),
    }),
  },
});
