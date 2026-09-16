export type PresenterMsg =
  | { type: "slide"; index: number }
  | { type: "live-session"; sessionId: string; joinCode: string | null }
  | { type: "close" };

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
    // fallback ONLY when BroadcastChannel is unavailable (bc == null).
    // Writing both would double-deliver in other tabs (once via each
    // transport), so when bc exists we must NOT touch localStorage.
    if (bc) {
      try {
        bc.postMessage(msg);
      } catch {
        // BroadcastChannel unavailable (e.g. Safari private mode).
        // No localStorage fallback here by design (see above) — same-tab
        // subscribers already received the message.
      }
      return;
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
