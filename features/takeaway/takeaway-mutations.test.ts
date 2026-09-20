import { describe, expect, test, vi } from "vitest"
import type { Db } from "jazz-tools"

import {
  createClassFromName,
  createTakeawayFromTitle,
  joinClass,
  resolveClassCode,
} from "@/features/takeaway/takeaway-mutations"
import {
  classById,
  memberByClassUid,
  takeawaysByClass,
} from "@/features/live/refs"
import { setupSharedJazzServer } from "@/features/live/test-jazz-server"

let db: Db

vi.setConfig({ testTimeout: 60000, hookTimeout: 120000 })

setupSharedJazzServer({
  setDb: (v) => {
    db = v
  },
  setSID: () => {},
})

const TEACHER = crypto.randomUUID()
const STUDENT = crypto.randomUUID()

describe("TakeAway class mutations", () => {
  test("createClassFromName mints a unique 6-digit code", async () => {
    const created = await createClassFromName(db, TEACHER, "Period 3")
    expect(created.ok).toBe(true)
    if (!created.ok) return

    expect(created.code).toMatch(/^\d{6}$/)
    const row = await db.one(classById(created.classId))
    expect(row).toMatchObject({
      ownerId: TEACHER,
      name: "Period 3",
      joinCode: created.code,
    })

    const resolved = await resolveClassCode(db, created.code)
    expect(resolved).toEqual({ ok: true, classId: created.classId })
  })

  test("joinClass is idempotent and creates a membership row", async () => {
    const created = await createClassFromName(db, TEACHER, "Lab")
    expect(created.ok).toBe(true)
    if (!created.ok) return

    const first = await joinClass(db, created.classId, STUDENT, "Alex")
    expect(first.ok).toBe(true)

    const second = await joinClass(db, created.classId, STUDENT, "Alexandra")
    expect(second.ok).toBe(true)

    const member = await db.one(memberByClassUid(created.classId, STUDENT))
    expect(member).toMatchObject({
      uid: STUDENT,
      name: "Alexandra",
      classId: created.classId,
    })
  })

  test("teacher can create a takeaway in their class", async () => {
    const created = await createClassFromName(db, TEACHER, "Homework")
    expect(created.ok).toBe(true)
    if (!created.ok) return

    const take = await createTakeawayFromTitle(
      db,
      TEACHER,
      created.classId,
      "Week 1 review"
    )
    expect(take.ok).toBe(true)
    if (!take.ok) return

    const rows = await db.all(takeawaysByClass(created.classId))
    expect(rows.some((r) => r.id === take.takeawayId)).toBe(true)
  })
})
