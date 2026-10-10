/**
 * Publish diff: compiled course vs what is currently published. Rows match on
 * their stable key; an unchanged `contentHash` means no write.
 */

import type { CompiledCourse } from "./compile-course"

export type PublishedRow = { key: string; contentHash: string; retired: boolean }
export type PublishedKp = PublishedRow & { prerequisiteKeys: string[] }
export type PublishedItem = PublishedRow & { answerHash: string }

export type PublishedSnapshot = {
  topics: PublishedRow[]
  kps: PublishedKp[]
  lessons: PublishedRow[]
  items: PublishedItem[]
}

export type EntityDiff = {
  added: string[]
  /** Content changed, or a retired row came back. */
  changed: string[]
  retired: string[]
  unchanged: number
}

export type PublishDiff = {
  topics: EntityDiff
  kps: EntityDiff
  lessons: EntityDiff
  items: EntityDiff
  /** Live items whose answer key changes. Publish blocks these when students have attempts. */
  answerKeyChanges: string[]
  /** Live KPs whose prerequisite set changes (existing progress is kept). */
  prerequisiteChanges: string[]
  isEmpty: boolean
}

export const EMPTY_SNAPSHOT: PublishedSnapshot = { topics: [], kps: [], lessons: [], items: [] }

function diffRows(next: { key: string; contentHash: string }[], prev: PublishedRow[]): EntityDiff {
  const byKey = new Map(prev.map((r) => [r.key, r]))
  const nextKeys = new Set(next.map((r) => r.key))
  const diff: EntityDiff = { added: [], changed: [], retired: [], unchanged: 0 }
  for (const row of next) {
    const old = byKey.get(row.key)
    if (!old) diff.added.push(row.key)
    else if (old.retired || old.contentHash !== row.contentHash) diff.changed.push(row.key)
    else diff.unchanged++
  }
  for (const old of prev) {
    if (!old.retired && !nextKeys.has(old.key)) diff.retired.push(old.key)
  }
  return diff
}

export function diffCourse(course: CompiledCourse, published: PublishedSnapshot): PublishDiff {
  const topics = diffRows(course.topics, published.topics)
  const kps = diffRows(course.kps, published.kps)
  const lessons = diffRows(course.lessons, published.lessons)
  const items = diffRows(course.items, published.items)

  const liveItems = new Map(published.items.filter((i) => !i.retired).map((i) => [i.key, i]))
  const answerKeyChanges = course.items
    .filter((it) => {
      const old = liveItems.get(it.key)
      return old != null && old.answerHash !== it.answerHash
    })
    .map((it) => it.key)

  const liveKps = new Map(published.kps.filter((k) => !k.retired).map((k) => [k.key, k]))
  const prerequisiteChanges = course.kps
    .filter((kp) => {
      const old = liveKps.get(kp.key)
      if (!old) return false
      const a = [...old.prerequisiteKeys].sort().join(",")
      const b = [...kp.prerequisiteKeys].sort().join(",")
      return a !== b
    })
    .map((kp) => kp.key)

  const isEmpty = [topics, kps, lessons, items].every(
    (d) => d.added.length === 0 && d.changed.length === 0 && d.retired.length === 0
  )
  return { topics, kps, lessons, items, answerKeyChanges, prerequisiteChanges, isEmpty }
}
