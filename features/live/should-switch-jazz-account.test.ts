import { describe, expect, it } from "vitest"

import {
  shouldAutoLoginOrRegisterJazz,
  shouldPersistClerkLinkSkip,
  shouldSwitchJazzAccount,
} from "@/features/live/should-switch-jazz-account"

function accountAuthError(code: string) {
  return Object.assign(new Error(code), {
    name: "AccountAuthError",
    code,
  })
}

describe("shouldSwitchJazzAccount", () => {
  it("switches only when Clerk is already linked to a different Jazz account", () => {
    expect(shouldSwitchJazzAccount(accountAuthError("linked_account_mismatch"))).toBe(
      true,
    )
  })

  it("keeps the local Jazz account on JWKS / network / generic link failures", () => {
    expect(shouldSwitchJazzAccount(accountAuthError("account_request_failed"))).toBe(
      false,
    )
    expect(shouldSwitchJazzAccount(accountAuthError("invalid_link_response"))).toBe(
      false,
    )
    expect(shouldSwitchJazzAccount(new Error("fetch failed"))).toBe(false)
    expect(shouldSwitchJazzAccount("not an error")).toBe(false)
    expect(shouldSwitchJazzAccount(null)).toBe(false)
  })
})

describe("shouldPersistClerkLinkSkip", () => {
  it("persists skip for JWKS / network failures so remount does not retry linkJWT", () => {
    expect(shouldPersistClerkLinkSkip(accountAuthError("account_request_failed"))).toBe(
      true,
    )
    expect(shouldPersistClerkLinkSkip(accountAuthError("invalid_link_response"))).toBe(
      true,
    )
    expect(shouldPersistClerkLinkSkip(new Error("fetch failed"))).toBe(true)
  })

  it("persists skip for linked_account_mismatch (no auto loginOrRegisterJWT)", () => {
    expect(
      shouldPersistClerkLinkSkip(accountAuthError("linked_account_mismatch")),
    ).toBe(true)
  })

  it("persists skip for link timeouts so a hung waitForSync does not retry", () => {
    expect(
      shouldPersistClerkLinkSkip(
        Object.assign(new Error("Clerk link timed out"), { code: "link_timeout" }),
      ),
    ).toBe(true)
  })
})

describe("shouldAutoLoginOrRegisterJazz", () => {
  it("never auto-switches with a Clerk JWT sub (would orphan local decks)", () => {
    expect(
      shouldAutoLoginOrRegisterJazz(accountAuthError("linked_account_mismatch")),
    ).toBe(false)
    expect(
      shouldAutoLoginOrRegisterJazz(accountAuthError("account_request_failed")),
    ).toBe(false)
  })
})
