import { describe, expect, it } from "vitest"

import { canAccessPresenter, getRoleFromMetadata } from "@/features/auth/roles"

describe("roles", () => {
  it("prefers publicMetadata over unsafeMetadata", () => {
    expect(
      getRoleFromMetadata({
        publicMetadata: { role: "teacher" },
        unsafeMetadata: { role: "student" },
      })
    ).toBe("teacher")
  })

  it("falls back to unsafeMetadata", () => {
    expect(getRoleFromMetadata({ unsafeMetadata: { role: "student" } })).toBe(
      "student"
    )
  })

  it("returns null for missing or invalid roles", () => {
    expect(getRoleFromMetadata(null)).toBeNull()
    expect(getRoleFromMetadata({})).toBeNull()
    expect(
      getRoleFromMetadata({ unsafeMetadata: { role: "admin" } })
    ).toBeNull()
  })

  it("only teachers can access presenter", () => {
    expect(canAccessPresenter("teacher")).toBe(true)
    expect(canAccessPresenter("student")).toBe(false)
    expect(canAccessPresenter(null)).toBe(false)
    expect(canAccessPresenter(undefined)).toBe(false)
  })
})
