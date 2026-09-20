import { schema as s } from "jazz-tools"

export default s.defineMigration({
  createTables: {
    classMembers: true,
    classes: true,
    takeaways: true,
  },
  fromHash: "e4e02408ea72",
  toHash: "2586f4996d27",
  from: {},
  to: {
    classes: s.table({
      ownerId: s.uuid(),
      name: s.string(),
      joinCode: s.string(),
      createdAt: s.string(),
      updatedAt: s.string(),
    }),
    classMembers: s.table({
      classId: s.ref("classes"),
      uid: s.uuid(),
      name: s.string(),
      joinedAt: s.string(),
    }),
    takeaways: s.table({
      classId: s.ref("classes"),
      ownerId: s.uuid(),
      title: s.string(),
      markdown: s.string(),
      createdAt: s.string(),
      updatedAt: s.string(),
    }),
  },
})
