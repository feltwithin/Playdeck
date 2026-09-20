import { schema as s } from "jazz-tools"

export default s.defineMigration({
  migrate: {
    decks: {
      markdown: s.add.string({ default: null }),
    },
  },
  fromHash: "2586f4996d27",
  toHash: "c2302aa75441",
  from: {
    decks: s.table({
      ownerId: s.uuid(),
      title: s.string(),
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
      slides: s.json(),
      updatedAt: s.string(),
      createdAt: s.string().optional(),
    }),
  },
})
