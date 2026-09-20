import { schema as s } from "jazz-tools"

export default s.defineMigration({
  migrate: {
    decks: {
      slides: s.drop.json({ backwardsDefault: [] }),
    },
  },
  fromHash: "c2302aa75441",
  toHash: "562d9c493c9d",
  from: {
    decks: s.table({
      ownerId: s.uuid(),
      title: s.string(),
      markdown: s.string().optional(),
      slides: s.json(),
      updatedAt: s.string(),
      createdAt: s.string().optional(),
    }),
  },
  to: {
    decks: s.table({
      ownerId: s.uuid(),
      title: s.string(),
      markdown: s.string().optional(),
      updatedAt: s.string(),
      createdAt: s.string().optional(),
    }),
  },
})
