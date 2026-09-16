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
      return typeof record.index === "number";
    case "live-session":
      return (
        typeof record.sessionId === "string" &&
        (typeof record.joinCode === "string" || record.joinCode === null)
      );
    case "close":
      return true;
    default:
      return false;
  }
}

export function createPresenterChannel(deckId: string, channelId?: string): {
  post(msg: PresenterMsg): void;
  subscribe(fn: (msg: PresenterMsg) => void): () => void;
  close(): void;
} {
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
    (event: MessageEvent) => void
  >();

  function post(msg: PresenterMsg): void {
    // Same-tab delivery (BroadcastChannel never loops back to sender,
    // and `storage` events never fire in the tab that wrote them).
    for (const fn of localSubscribers) {
      fn(msg);
    }
    try {
      bc?.postMessage(msg);
    } catch {
      // BroadcastChannel unavailable (e.g. Safari private mode) — fallback below covers it.
    }
    try {
      if (hasWindow && window.localStorage) {
        window.localStorage.setItem(
          name,
          JSON.stringify({ msg, ts: Date.now() }),
        );
      }
    } catch {
      // localStorage unavailable (SSR / private mode) — BroadcastChannel covers it.
    }
  }

  function subscribe(fn: (msg: PresenterMsg) => void): () => void {
    localSubscribers.add(fn);

    const onBroadcast = (event: MessageEvent) => {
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
        const candidate =
          typeof parsed === "object" &&
          parsed !== null &&
          "msg" in parsed &&
          "ts" in parsed
            ? (parsed as { msg: unknown }).msg
            : parsed;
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
