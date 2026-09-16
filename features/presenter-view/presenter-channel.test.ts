import { afterEach, describe, expect, it, vi } from "vitest";
import {
  createPresenterChannel,
  presenterChannelName,
  type PresenterChannel,
  type PresenterMsg,
} from "./presenter-channel";

function uniqueChannelId(): string {
  return `test-${Date.now()}-${Math.random().toString(36).slice(2)}`;
}

const openChannels: PresenterChannel[] = [];

function makeChannel(deckId = "deck1", channelId?: string): PresenterChannel {
  const channel = createPresenterChannel(deckId, channelId ?? uniqueChannelId());
  openChannels.push(channel);
  return channel;
}

afterEach(() => {
  while (openChannels.length > 0) {
    const channel = openChannels.pop();
    try {
      channel?.close();
    } catch {
      // Cleanup must never fail the test run.
    }
  }
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
  try {
    window.localStorage?.clear?.();
  } catch {
    // localStorage may be unavailable in this environment (opaque origin).
  }
});

function dispatchStorage(key: string, newValue: string | null): void {
  window.dispatchEvent(new StorageEvent("storage", { key, newValue }));
}

function ensureLocalStorageMock(): {
  setItem: ReturnType<typeof vi.fn>;
  getItem: ReturnType<typeof vi.fn>;
} {
  const existing = (window as unknown as { localStorage?: Storage }).localStorage;
  if (existing?.setItem && vi.isMockFunction(existing.setItem)) {
    return {
      setItem: existing.setItem as ReturnType<typeof vi.fn>,
      getItem: existing.getItem as ReturnType<typeof vi.fn>,
    };
  }
  const store = new Map<string, string>();
  const setItem = vi.fn((key: string, value: string) => {
    store.set(key, value);
  });
  const getItem = vi.fn(
    (key: string): string | null => store.get(key) ?? null,
  );
  const mock = {
    getItem,
    setItem,
    removeItem: vi.fn((key: string) => {
      store.delete(key);
    }),
    clear: vi.fn(() => {
      store.clear();
    }),
    get length() {
      return store.size;
    },
    key: (index: number): string | null =>
      [...store.keys()][index] ?? null,
  };
  Object.defineProperty(window, "localStorage", {
    value: mock,
    configurable: true,
    writable: true,
  });
  return { setItem, getItem };
}

describe("presenterChannelName", () => {
  it("formats channel name with deck id", () => {
    expect(presenterChannelName("abc123")).toBe("playdeck-presenter-abc123");
  });
});

describe("createPresenterChannel", () => {
  it("delivers posted slide message to subscriber", () => {
    const channel = makeChannel();
    const received: PresenterMsg[] = [];
    channel.subscribe((msg) => received.push(msg));
    channel.post({ type: "slide", index: 2 });
    expect(received).toEqual([{ type: "slide", index: 2 }]);
  });

  it("delivers posted live-session message to subscriber", () => {
    const channel = makeChannel();
    const received: PresenterMsg[] = [];
    channel.subscribe((msg) => received.push(msg));
    channel.post({ type: "live-session", sessionId: "sess-1", joinCode: "ABCD" });
    expect(received).toEqual([
      { type: "live-session", sessionId: "sess-1", joinCode: "ABCD" },
    ]);
  });

  it("delivers posted close message with source/reason to subscriber", () => {
    const channel = makeChannel();
    const received: PresenterMsg[] = [];
    channel.subscribe((msg) => received.push(msg));
    channel.post({ type: "close", source: "presenter", reason: "exit" });
    expect(received).toEqual([
      { type: "close", source: "presenter", reason: "exit" },
    ]);
  });

  it("accepts legacy close message without source/reason via storage fallback", () => {
    const channelId = uniqueChannelId();
    const channel = makeChannel("deck1", channelId);
    const received: PresenterMsg[] = [];
    channel.subscribe((msg) => received.push(msg));
    dispatchStorage(channelId, JSON.stringify({ type: "close" }));
    dispatchStorage(
      channelId,
      JSON.stringify({ type: "close", source: "audience", reason: "unload" }),
    );
    expect(received).toEqual([
      { type: "close" },
      { type: "close", source: "audience", reason: "unload" },
    ]);
  });

  it("unsubscribe stops delivery", () => {
    const channel = makeChannel();
    const received: PresenterMsg[] = [];
    const unsubscribe = channel.subscribe((msg) => received.push(msg));
    unsubscribe();
    channel.post({ type: "slide", index: 1 });
    expect(received).toEqual([]);
  });

  it("unsubscribe is idempotent (double unsubscribe safe)", () => {
    const channel = makeChannel();
    const received: PresenterMsg[] = [];
    const unsubscribe = channel.subscribe((msg) => received.push(msg));
    unsubscribe();
    expect(() => unsubscribe()).not.toThrow();
    channel.post({ type: "slide", index: 1 });
    expect(received).toEqual([]);
  });

  it("close() does not throw", () => {
    const channel = makeChannel();
    expect(() => channel.close()).not.toThrow();
  });

  it("close() is idempotent (double close safe)", () => {
    const channel = makeChannel();
    expect(() => {
      channel.close();
      channel.close();
    }).not.toThrow();
  });

  it("post() after close() no-ops (no delivery, no throw)", () => {
    const channel = makeChannel();
    const received: PresenterMsg[] = [];
    channel.subscribe((msg) => received.push(msg));
    channel.close();
    expect(() => channel.post({ type: "slide", index: 3 })).not.toThrow();
    expect(received).toEqual([]);
  });

  it("subscribe() after close() returns noop unsubscribe and never delivers", () => {
    const channel = makeChannel();
    channel.close();
    const received: PresenterMsg[] = [];
    let unsubscribe: () => void;
    expect(() => {
      unsubscribe = channel.subscribe((msg) => received.push(msg));
    }).not.toThrow();
    expect(() => unsubscribe!()).not.toThrow();
    channel.post({ type: "slide", index: 0 });
    expect(received).toEqual([]);
  });

  it("isolates fan-out: one throwing subscriber does not block others", () => {
    const channel = makeChannel();
    const received: PresenterMsg[] = [];
    channel.subscribe(() => {
      throw new Error("boom");
    });
    channel.subscribe((msg) => received.push(msg));
    expect(() => channel.post({ type: "slide", index: 4 })).not.toThrow();
    expect(received).toEqual([{ type: "slide", index: 4 }]);
  });

  it("ignores malformed storage payloads (bad JSON)", () => {
    const channelId = uniqueChannelId();
    const channel = makeChannel("deck1", channelId);
    const received: PresenterMsg[] = [];
    channel.subscribe((msg) => received.push(msg));
    expect(() =>
      dispatchStorage(channelId, "not-json{{{"),
    ).not.toThrow();
    expect(received).toEqual([]);
  });

  it("ignores storage payloads that fail validation", () => {
    const channelId = uniqueChannelId();
    const channel = makeChannel("deck1", channelId);
    const received: PresenterMsg[] = [];
    channel.subscribe((msg) => received.push(msg));
    const invalidPayloads: unknown[] = [
      { type: "slide", index: -1 },
      { type: "slide", index: 1.5 },
      { type: "slide", index: Number.POSITIVE_INFINITY },
      { type: "slide" },
      { type: "live-session", sessionId: "", joinCode: null },
      { type: "live-session", joinCode: null },
      { type: "nope" },
      null,
      42,
    ];
    for (const payload of invalidPayloads) {
      dispatchStorage(channelId, JSON.stringify(payload));
    }
    expect(received).toEqual([]);
  });

  it("accepts legacy { msg, ts } storage envelopes", () => {
    const channelId = uniqueChannelId();
    const channel = makeChannel("deck1", channelId);
    const received: PresenterMsg[] = [];
    channel.subscribe((msg) => received.push(msg));
    dispatchStorage(
      channelId,
      JSON.stringify({ msg: { type: "slide", index: 7 }, ts: Date.now() }),
    );
    expect(received).toEqual([{ type: "slide", index: 7 }]);
  });

  it("ignores invalid BroadcastChannel messages without crashing", async () => {
    const channelId = uniqueChannelId();
    const channel = makeChannel("deck1", channelId);
    const received: PresenterMsg[] = [];
    channel.subscribe((msg) => received.push(msg));
    const raw = new BroadcastChannel(channelId);
    try {
      raw.postMessage({ type: "slide", index: Number.NaN });
      raw.postMessage({ type: "slide", index: -1 });
      raw.postMessage({ type: "live-session", sessionId: "", joinCode: null });
      raw.postMessage({ garbage: true });
      await new Promise((resolve) => setTimeout(resolve, 50));
      expect(received).toEqual([]);
    } finally {
      raw.close();
    }
  });

  it("does not write localStorage when BroadcastChannel is available", () => {
    const { setItem } = ensureLocalStorageMock();
    const channel = makeChannel();
    channel.subscribe(() => {});
    channel.post({ type: "slide", index: 1 });
    expect(setItem).not.toHaveBeenCalled();
  });

  it("writes localStorage fallback only when BroadcastChannel is unavailable", () => {
    vi.stubGlobal("BroadcastChannel", undefined);
    const { setItem } = ensureLocalStorageMock();
    const channelId = uniqueChannelId();
    const channel = makeChannel("deck1", channelId);
    channel.subscribe(() => {});
    const msg: PresenterMsg = { type: "slide", index: 5 };
    channel.post(msg);
    expect(setItem).toHaveBeenCalledTimes(1);
    expect(setItem).toHaveBeenCalledWith(channelId, JSON.stringify(msg));
  });

  it("writes localStorage fallback when BroadcastChannel postMessage throws", () => {
    const { setItem } = ensureLocalStorageMock();
    const channelId = uniqueChannelId();
    const channel = makeChannel("deck1", channelId);
    const received: PresenterMsg[] = [];
    channel.subscribe((msg) => received.push(msg));
    const postMessageSpy = vi
      .spyOn(BroadcastChannel.prototype, "postMessage")
      .mockImplementation(() => {
        throw new Error("quota exceeded");
      });
    try {
      const msg: PresenterMsg = { type: "slide", index: 6 };
      expect(() => channel.post(msg)).not.toThrow();
      expect(received).toEqual([msg]);
      expect(setItem).toHaveBeenCalledTimes(1);
      expect(setItem).toHaveBeenCalledWith(channelId, JSON.stringify(msg));
    } finally {
      postMessageSpy.mockRestore();
    }
  });
});
