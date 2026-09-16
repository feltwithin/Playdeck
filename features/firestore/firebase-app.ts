"use client"

import { initializeApp, getApps, type FirebaseApp } from "firebase/app"
import {
  initializeAppCheck,
  ReCaptchaV3Provider,
  type AppCheck,
} from "firebase/app-check"
import { getAuth, type Auth } from "firebase/auth"
import {
  getFirestore,
  initializeFirestore,
  persistentLocalCache,
  type Firestore,
} from "firebase/firestore"

function getApiKey(): string | undefined {
  return process.env.NEXT_PUBLIC_FIREBASE_API_KEY?.trim() || undefined
}

function getAuthDomain(): string | undefined {
  return process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN?.trim() || undefined
}

function getProjectId(): string | undefined {
  return process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID?.trim() || undefined
}

function getStorageBucket(): string | undefined {
  return process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET?.trim() || undefined
}

function getMessagingSenderId(): string | undefined {
  return process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID?.trim() || undefined
}

function getAppId(): string | undefined {
  return process.env.NEXT_PUBLIC_FIREBASE_APP_ID?.trim() || undefined
}

export function isFirebaseConfigured(): boolean {
  return Boolean(getApiKey() && getProjectId() && getAppId())
}

function getAppCheckSiteKey(): string | undefined {
  return process.env.NEXT_PUBLIC_FIREBASE_APPCHECK_SITE_KEY?.trim() || undefined
}

function getAppCheckDebugToken(): string | undefined {
  return (
    process.env.NEXT_PUBLIC_FIREBASE_APPCHECK_DEBUG_TOKEN?.trim() || undefined
  )
}

function isLocalDevHost(): boolean {
  if (typeof window === "undefined") return false
  const host = window.location.hostname
  return host === "localhost" || host === "127.0.0.1" || host === "[::1]"
}

export function isAppCheckConfigured(): boolean {
  return (
    isFirebaseConfigured() &&
    Boolean(getAppCheckSiteKey() || getAppCheckDebugToken())
  )
}

let appCache: FirebaseApp | null = null

export function getFirebaseApp(): FirebaseApp | null {
  if (!isFirebaseConfigured()) return null
  if (appCache) return appCache
  if (getApps().length > 0) {
    appCache = getApps()[0]!
    return appCache
  }
  // NOTE: Next.js statically inlines `process.env.NEXT_PUBLIC_*` at build
  // time, so each key must be accessed as a static member expression below
  // (dynamic `process.env[name]` is NOT inlined and is always undefined in
  // the browser bundle).
  appCache = initializeApp({
    apiKey: getApiKey()!,
    authDomain: getAuthDomain(),
    projectId: getProjectId()!,
    storageBucket: getStorageBucket(),
    messagingSenderId: getMessagingSenderId(),
    appId: getAppId()!,
  })
  return appCache
}

let authCache: Auth | null = null
let dbCache: Firestore | null = null
let appCheckCache: AppCheck | null = null
let appCheckInitStarted = false

/**
 * Initializes Firebase App Check (reCAPTCHA v3) once per page load.
 * Must run before the first Auth/Firestore request so every request
 * carries attestation; callers in this module invoke it first.
 * Safe to call on the server (no-op) and when unconfigured (warns once).
 */
export function getFirebaseAppCheck(): AppCheck | null {
  if (typeof window === "undefined") return null
  const app = getFirebaseApp()
  if (!app) return null
  if (appCheckCache) return appCheckCache
  if (appCheckInitStarted) return null
  appCheckInitStarted = true
  // The debug token must be assigned before initializeAppCheck runs.
  const explicitDebugToken = getAppCheckDebugToken()
  if (explicitDebugToken) {
    ;(
      globalThis as unknown as Record<string, unknown>
    ).FIREBASE_APPCHECK_DEBUG_TOKEN =
      explicitDebugToken === "true" ? true : explicitDebugToken
  } else if (process.env.NODE_ENV !== "production" && isLocalDevHost()) {
    // Local dev cannot pass reCAPTCHA: auto-mint a debug token and log it
    // for one-time registration in the Firebase console.
    ;(
      globalThis as unknown as Record<string, unknown>
    ).FIREBASE_APPCHECK_DEBUG_TOKEN = true
  }
  const siteKey = getAppCheckSiteKey()
  if (!siteKey) {
    // Fail open so the app keeps working while enforcement is off; do NOT
    // enforce App Check in the console until this key is deployed.
    console.warn(
      "[AppCheck] NEXT_PUBLIC_FIREBASE_APPCHECK_SITE_KEY is not set; " +
        "requests go out unattested.",
    )
    return null
  }
  try {
    appCheckCache = initializeAppCheck(app, {
      provider: new ReCaptchaV3Provider(siteKey),
      isTokenAutoRefreshEnabled: true,
    })
  } catch (e) {
    console.warn(
      "[AppCheck] initialization failed; requests go out unattested.",
      e,
    )
    return null
  }
  return appCheckCache
}

export function getFirebaseAuth(): Auth | null {
  const app = getFirebaseApp()
  if (!app) return null
  getFirebaseAppCheck()
  if (!authCache) authCache = getAuth(app)
  return authCache
}

export function getFirebaseDb(): Firestore | null {
  const app = getFirebaseApp()
  if (!app) return null
  getFirebaseAppCheck()
  if (!dbCache) {
    try {
      // Persistent cache keeps rejoin/resubscribe reads local; long-polling
      // autodetect keeps realtime working on networks that block WebSockets
      // (common on school/club WiFi). Falls back to defaults if init races.
      dbCache = initializeFirestore(app, {
        localCache: persistentLocalCache({}),
        experimentalAutoDetectLongPolling: true,
      })
    } catch {
      dbCache = getFirestore(app)
    }
  }
  return dbCache
}
