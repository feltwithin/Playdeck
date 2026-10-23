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
  folderId: string | null
  sectionId: string | null
  position: number | null
  createdAt: string
  updatedAt: string
}

export type TakeawaySection = { id: string; title: string }

export type TakeawayFolder = {
  id: string
  classId: string
  name: string
  position: number
  sections: TakeawaySection[]
  createdAt: string
  updatedAt: string
}

/** List row: a takeaway without its lesson markdown. */
export type TakeawaySummary = Omit<TakeawayDoc, "markdown">
