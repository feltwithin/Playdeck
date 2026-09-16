import { describe, expect, it } from "vitest";
import {
  createPresenterChannel,
  presenterChannelName,
  type PresenterMsg,
} from "./presenter-channel";

function uniqueChannelId(): string {
  return `test-${Date.now()}-${Math.random().toString(36).slice(2)}`;
}

describe("presenterChannelName", () => {
  it("formats channel name with deck id", () => {
    expect(presenterChannelName("abc123")).toBe("playdeck-presenter-abc123");
  });
});

describe("createPresenterChannel", () => {
  it("delivers posted slide message to subscriber", () => {
    const channel = createPresenterChannel("deck1", uniqueChannelId());
    const received: PresenterMsg[] = [];
    channel.subscribe((msg) => received.push(msg));
    channel.post({ type: "slide", index: 2 });
    expect(received).toEqual([{ type: "slide", index: 2 }]);
    channel.close();
  });

  it("delivers posted live-session message to subscriber", () => {
    const channel = createPresenterChannel("deck1", uniqueChannelId());
    const received: PresenterMsg[] = [];
    channel.subscribe((msg) => received.push(msg));
    channel.post({ type: "live-session", sessionId: "sess-1", joinCode: "ABCD" });
    expect(received).toEqual([
      { type: "live-session", sessionId: "sess-1", joinCode: "ABCD" },
    ]);
    channel.close();
  });

  it("unsubscribe stops delivery", () => {
    const channel = createPresenterChannel("deck1", uniqueChannelId());
    const received: PresenterMsg[] = [];
    const unsubscribe = channel.subscribe((msg) => received.push(msg));
    unsubscribe();
    channel.post({ type: "slide", index: 1 });
    expect(received).toEqual([]);
    channel.close();
  });

  it("close() does not throw", () => {
    const channel = createPresenterChannel("deck1", uniqueChannelId());
    expect(() => channel.close()).not.toThrow();
  });
});
