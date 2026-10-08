export type ClassDoc = {
  id: string
  ownerId: string
  name: string
  joinCode: string
  createdAt: string
  updatedAt: string
}

export type ClassMemberDoc = {
  id: string
  classId: string
  uid: string
  name: string
  joinedAt: string
}

export type TakeawayDoc = {
  id: string
  classId: string
  ownerId: string
  title: string
  markdown: string
  createdAt: string
  updatedAt: string
}

/** List row: a takeaway without its lesson markdown. */
export type TakeawaySummary = Omit<TakeawayDoc, "markdown">
