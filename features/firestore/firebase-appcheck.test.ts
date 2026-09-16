import { beforeEach, describe, expect, it, vi } from "vitest"

import { initializeAppCheck, ReCaptchaV3Provider } from "firebase/app-check"

vi.mock("firebase/app-check", () => ({
  initializeAppCheck: vi.fn(),
  ReCaptchaV3Provider: vi.fn(),
}))

const initializeAppCheckMock = vi.mocked(initializeAppCheck)
const ReCaptchaV3ProviderMock = vi.mocked(ReCaptchaV3Provider)

const FAKE_APP = { name: "[DEFAULT]", options: {} } as never
const SENTINEL = { app: FAKE_APP } as never

async function loadFreshModule() {
  vi.resetModules()
  return import("@/features/firestore/firebase-app")
}

function stubFirebaseEnv() {
  vi.stubEnv("NEXT_PUBLIC_FIREBASE_API_KEY", "test-api-key")
  vi.stubEnv("NEXT_PUBLIC_FIREBASE_PROJECT_ID", "test-project")
  vi.stubEnv("NEXT_PUBLIC_FIREBASE_APP_ID", "test-app-id")
}

beforeEach(() => {
  vi.clearAllMocks()
  vi.unstubAllEnvs()
  delete (globalThis as Record<string, unknown>)
    .FIREBASE_APPCHECK_DEBUG_TOKEN
  vi.spyOn(console, "warn").mockImplementation(() => {})
  initializeAppCheckMock.mockReturnValue(SENTINEL)
})

describe("getFirebaseAppCheck", () => {
  it("returns null with a warning when no site key is configured", async () => {
    stubFirebaseEnv()
    const mod = await loadFreshModule()
    expect(mod.getFirebaseAppCheck()).toBeNull()
    expect(initializeAppCheckMock).not.toHaveBeenCalled()
    expect(console.warn).toHaveBeenCalled()
  })

  it("initializes once with ReCaptchaV3Provider and caches the instance", async () => {
    stubFirebaseEnv()
    vi.stubEnv("NEXT_PUBLIC_FIREBASE_APPCHECK_SITE_KEY", "test-site-key")
    const mod = await loadFreshModule()
    const first = mod.getFirebaseAppCheck()
    const second = mod.getFirebaseAppCheck()
    expect(first).toBe(SENTINEL)
    expect(second).toBe(SENTINEL)
    expect(initializeAppCheckMock).toHaveBeenCalledTimes(1)
    expect(ReCaptchaV3ProviderMock).toHaveBeenCalledWith("test-site-key")
    expect(initializeAppCheckMock).toHaveBeenCalledWith(
      expect.anything(),
      expect.objectContaining({ isTokenAutoRefreshEnabled: true }),
    )
  })

  it("assigns an explicit debug token before initializing", async () => {
    stubFirebaseEnv()
    vi.stubEnv("NEXT_PUBLIC_FIREBASE_APPCHECK_SITE_KEY", "test-site-key")
    vi.stubEnv("NEXT_PUBLIC_FIREBASE_APPCHECK_DEBUG_TOKEN", "debug-token-123")
    const mod = await loadFreshModule()
    mod.getFirebaseAppCheck()
    expect(
      (globalThis as Record<string, unknown>).FIREBASE_APPCHECK_DEBUG_TOKEN,
    ).toBe("debug-token-123")
    expect(initializeAppCheckMock).toHaveBeenCalledTimes(1)
  })

  it("auto-enables the localhost debug token outside production", async () => {
    stubFirebaseEnv()
    const mod = await loadFreshModule()
    mod.getFirebaseAppCheck()
    // jsdom runs on localhost, so dev minting is armed even though init
    // still bails out without a site key.
    expect(
      (globalThis as Record<string, unknown>).FIREBASE_APPCHECK_DEBUG_TOKEN,
    ).toBe(true)
  })
})
