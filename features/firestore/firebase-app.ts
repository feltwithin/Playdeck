"use client"

import { initializeApp, getApps, type FirebaseApp } from "firebase/app"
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

export function getFirebaseAuth(): Auth | null {
  const app = getFirebaseApp()
  if (!app) return null
  if (!authCache) authCache = getAuth(app)
  return authCache
}

export function getFirebaseDb(): Firestore | null {
  const app = getFirebaseApp()
  if (!app) return null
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
