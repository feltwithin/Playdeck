export type PresenterMsg =
  | { type: "slide"; index: number }
  | { type: "live-session"; sessionId: string; joinCode: string | null }
  | {
      type: "close"
      /** Which role initiated the exit (debug / loop-guard aid). Optional for back-compat. */
      source?: "presenter" | "audience" | "full"
      /** Explicit Exit button vs browser/tab unload. Optional for back-compat. */
      reason?: "exit" | "unload"
    };

export function presenterChannelName(deckId: string): string {
  return `playdeck-presenter-${deckId}`;
}

function isPresenterMsg(value: unknown): value is PresenterMsg {
  if (typeof value !== "object" || value === null) {
    return false;
  }
  const record = value as Record<string, unknown>;
  switch (record.type) {
    case "slide":
      return (
        typeof record.index === "number" &&
        Number.isFinite(record.index) &&
        Number.isInteger(record.index) &&
        record.index >= 0
      );
    case "live-session":
      return (
        typeof record.sessionId === "string" &&
        record.sessionId.length > 0 &&
        (typeof record.joinCode === "string" || record.joinCode === null)
      );
    case "close":
      return true;
    default:
      return false;
  }
}

export interface PresenterChannel {
  post(msg: PresenterMsg): void;
  subscribe(fn: (msg: PresenterMsg) => void): () => void;
  close(): void;
}

export function createPresenterChannel(
  deckId: string,
  channelId?: string,
): PresenterChannel {
  const name = channelId ?? presenterChannelName(deckId);
  const localSubscribers = new Set<(msg: PresenterMsg) => void>();
  const hasWindow = typeof window !== "undefined";

  let bc: BroadcastChannel | null = null;
  if (typeof BroadcastChannel !== "undefined") {
    try {
      bc = new BroadcastChannel(name);
    } catch {
      bc = null;
    }
  }

  const storageHandlers = new Map<
    (msg: PresenterMsg) => void,
    (event: StorageEvent) => void
  >();
  const broadcastHandlers = new Map<
    (msg: PresenterMsg) => void,
    (event: MessageEvent<unknown>) => void
  >();

  let closed = false;

  function post(msg: PresenterMsg): void {
    if (closed) {
      return;
    }
    // Same-tab delivery (BroadcastChannel never loops back to sender,
    // and `storage` events never fire in the tab that wrote them).
    // Isolate fan-out: one throwing subscriber must not abort delivery
    // to remaining subscribers nor block cross-tab propagation below.
    for (const fn of [...localSubscribers]) {
      try {
        fn(msg);
      } catch {
        // Ignore per-subscriber errors — continue fan-out.
      }
    }
    // Delivery strategy: BroadcastChannel is primary. localStorage is a
    // fallback when BroadcastChannel is unavailable (bc == null) or when
    // postMessage throws (e.g. quota exceeded, transient errors). On success
    // we return early without touching localStorage to avoid double-delivery
    // in other tabs (once via each transport).
    if (bc) {
      try {
        bc.postMessage(msg);
        return;
      } catch {
        // postMessage failed — fall through to localStorage fallback below
        // to ensure cross-tab delivery.
      }
    }
    try {
      if (hasWindow && window.localStorage) {
        window.localStorage.setItem(name, JSON.stringify(msg));
      }
    } catch {
      // localStorage unavailable (SSR / private mode) — nothing else to try.
    }
  }

  function subscribe(fn: (msg: PresenterMsg) => void): () => void {
    if (closed) {
      return () => {};
    }
    localSubscribers.add(fn);

    const onBroadcast = (event: MessageEvent<unknown>) => {
      if (isPresenterMsg(event.data)) {
        fn(event.data);
      }
    };
    const onStorage = (event: StorageEvent) => {
      if (event.key !== name || !event.newValue) {
        return;
      }
      try {
        const parsed: unknown = JSON.parse(event.newValue);
        // Accept current direct-msg payloads (`JSON.stringify(msg)`) plus
        // legacy `{ msg, ts }` envelopes from older writers.
        let candidate: unknown = parsed;
        if (
          typeof parsed === "object" &&
          parsed !== null &&
          "msg" in parsed &&
          "ts" in parsed
        ) {
          candidate = (parsed as { msg: unknown }).msg;
        }
        if (isPresenterMsg(candidate)) {
          fn(candidate);
        }
      } catch {
        // Ignore malformed payloads from other writers.
      }
    };

    broadcastHandlers.set(fn, onBroadcast);
    storageHandlers.set(fn, onStorage);
    try {
      bc?.addEventListener("message", onBroadcast);
    } catch {
      // No BroadcastChannel — storage fallback still applies.
    }
    try {
      if (hasWindow) {
        window.addEventListener("storage", onStorage);
      }
    } catch {
      // No window (SSR) — same-tab delivery still applies.
    }

    let unsubscribed = false;
    return () => {
      if (unsubscribed) {
        return;
      }
      unsubscribed = true;
      localSubscribers.delete(fn);
      try {
        bc?.removeEventListener("message", onBroadcast);
      } catch {
        // Already closed — nothing to detach.
      }
      try {
        if (hasWindow) {
          window.removeEventListener("storage", onStorage);
        }
      } catch {
        // No window — nothing to detach.
      }
      broadcastHandlers.delete(fn);
      storageHandlers.delete(fn);
    };
  }

  function close(): void {
    if (closed) {
      return;
    }
    closed = true;
    const broadcastList = [...broadcastHandlers.values()];
    const storageList = [...storageHandlers.values()];
    broadcastHandlers.clear();
    storageHandlers.clear();
    localSubscribers.clear();
    for (const handler of broadcastList) {
      try {
        bc?.removeEventListener("message", handler);
      } catch {
        // Ignore per-listener detach errors during teardown.
      }
    }
    try {
      bc?.close();
    } catch {
      // Already closed — safe to ignore.
    } finally {
      bc = null;
    }
    try {
      if (hasWindow) {
        for (const handler of storageList) {
          try {
            window.removeEventListener("storage", handler);
          } catch {
            // Ignore per-listener detach errors during teardown.
          }
        }
      }
    } catch {
      // No window (SSR) — nothing to detach.
    }
  }

  return { post, subscribe, close };
}

// --- Task 2.3: live-session handoff persistence ---------------------------
// The presenter popup owns the Firestore live session. The (sessionId,
// joinCode, channel) triple is persisted to localStorage under
// `playdeck-live-${deckId}` on every successful Go Live and broadcast over
// the presenter channel for audience attach.
// Refresh behavior is role-split (see use-live-controls):
// - Audience refresh re-attaches from this key (never ends the session) and
//   never writes/deletes it on unload.
// - Presenter/full refresh ends the session: the key is left in place by
//   pagehide so a single-window reload can orphan-cleanup it on remount (or
//   a surviving peer finishes teardown via the `close{reason:"unload"}`
//   receipt, which clears the key). Reload lands in clean not-live state.
// Cleared by explicit End Live / Exit and by the close-receipt / orphan
// cleanup paths above.

export type LiveHandoff = {
  sessionId: string;
  joinCode: string | null;
  channel?: string;
};

export const liveHandoffStorageKey = (deckId: string): string =>
  `playdeck-live-${deckId}`;

export function serializeLiveHandoff(
  sessionId: string,
  joinCode: string | null,
  channel?: string,
): string {
  const payload: LiveHandoff =
    channel === undefined
      ? { sessionId, joinCode }
      : { sessionId, joinCode, channel };
  return JSON.stringify(payload);
}

/**
 * Safe-parse a stored handoff payload.
 *
 * Channel matching rule (avoids cross-channel leakage):
 * - if `expectedChannel` is a non-empty string, the stored `channel` must
 *   equal it exactly;
 * - if `expectedChannel` is undefined/empty (legacy full flow without a
 *   channel param), any stored payload with a valid sessionId is accepted.
 */
export function parseLiveHandoff(
  raw: string | null,
  expectedChannel?: string,
): LiveHandoff | null {
  if (!raw) return null;
  try {
    const parsed: unknown = JSON.parse(raw);
    if (typeof parsed !== "object" || parsed === null) return null;
    const record = parsed as Record<string, unknown>;
    if (typeof record.sessionId !== "string" || record.sessionId.length === 0) {
      return null;
    }
    let joinCode: string | null;
    if (record.joinCode === null || record.joinCode === undefined) {
      joinCode = null;
    } else if (typeof record.joinCode === "string") {
      joinCode = record.joinCode;
    } else {
      return null;
    }
    let channel: string | undefined;
    if (record.channel === undefined) {
      channel = undefined;
    } else if (typeof record.channel === "string") {
      channel = record.channel;
    } else {
      return null;
    }
    const hasExpected =
      typeof expectedChannel === "string" && expectedChannel.trim() !== "";
    if (hasExpected && channel !== expectedChannel) return null;
    return channel === undefined
      ? { sessionId: record.sessionId as string, joinCode }
      : { sessionId: record.sessionId as string, joinCode, channel };
  } catch {
    return null;
  }
}
