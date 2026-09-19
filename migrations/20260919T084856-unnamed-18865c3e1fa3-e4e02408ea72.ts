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
  "questionSubmissions": s.table({
    "sessionId": s.ref("liveSessions"),
    "uid": s.uuid(),
    "questionKey": s.string(),
    "optionIndex": s.int(),
  })
},
  to: {
  "questionSubmissions": s.table({
    "sessionId": s.ref("liveSessions"),
    "uid": s.uuid(),
    "questionKey": s.string(),
    "optionIndex": s.int(),
    "submittedAtMs": s.float().optional(),
  })
},
});
