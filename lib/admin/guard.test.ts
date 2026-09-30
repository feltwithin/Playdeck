import { describe, expect, it } from "vitest"

import { isAdminAllowed } from "./guard"

const ok = {
  enabled: "true",
  secretKey: "sk_test_abc",
  adminUserIds: "user_other, user_me",
  userId: "user_me",
  actor: undefined,
}

describe("isAdminAllowed", () => {
  it("allows a listed admin on the dev instance", () => {
    expect(isAdminAllowed(ok)).toBe(true)
  })

  it("rejects when the tools are not enabled", () => {
    expect(isAdminAllowed({ ...ok, enabled: undefined })).toBe(false)
    expect(isAdminAllowed({ ...ok, enabled: "1" })).toBe(false)
  })

  it("rejects a production Clerk key", () => {
    expect(isAdminAllowed({ ...ok, secretKey: "sk_live_abc" })).toBe(false)
    expect(isAdminAllowed({ ...ok, secretKey: undefined })).toBe(false)
  })

  it("rejects users not in the allow-list", () => {
    expect(isAdminAllowed({ ...ok, userId: "user_student" })).toBe(false)
    expect(isAdminAllowed({ ...ok, userId: null })).toBe(false)
    expect(isAdminAllowed({ ...ok, adminUserIds: undefined })).toBe(false)
    expect(isAdminAllowed({ ...ok, adminUserIds: "" })).toBe(false)
  })

  it("rejects an impersonated session", () => {
    expect(isAdminAllowed({ ...ok, actor: { sub: "user_me" } })).toBe(false)
  })
})
