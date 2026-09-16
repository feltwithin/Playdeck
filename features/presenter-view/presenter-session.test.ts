import { describe, expect, it } from "vitest";
import {
  liveHandoffStorageKey,
  parseLiveHandoff,
  serializeLiveHandoff,
} from "./presenter-channel";

describe("liveHandoffStorageKey", () => {
  it("formats key with deck id", () => {
    expect(liveHandoffStorageKey("deck123")).toBe("playdeck-live-deck123");
  });
});

describe("live handoff serialize/parse", () => {
  it("round-trips sessionId, joinCode, and channel", () => {
    const raw = serializeLiveHandoff("sess-1", "ABCD", "chan-1");
    expect(parseLiveHandoff(raw, "chan-1")).toEqual({
      sessionId: "sess-1",
      joinCode: "ABCD",
      channel: "chan-1",
    });
  });

  it("round-trips null joinCode and absent channel (legacy full flow)", () => {
    const raw = serializeLiveHandoff("sess-2", null);
    expect(parseLiveHandoff(raw)).toEqual({
      sessionId: "sess-2",
      joinCode: null,
    });
    // No channel param accepts stored payloads with or without channel.
    expect(
      parseLiveHandoff(serializeLiveHandoff("s", "C", "chan-x")),
    ).toEqual({ sessionId: "s", joinCode: "C", channel: "chan-x" });
  });

  it("rejects bad JSON and non-object payloads", () => {
    expect(parseLiveHandoff(null)).toBeNull();
    expect(parseLiveHandoff("")).toBeNull();
    expect(parseLiveHandoff("not-json{{{")).toBeNull();
    expect(parseLiveHandoff("42")).toBeNull();
    expect(parseLiveHandoff("null")).toBeNull();
    expect(parseLiveHandoff('"str"')).toBeNull();
  });

  it("rejects missing/empty sessionId and invalid joinCode/channel", () => {
    expect(parseLiveHandoff(JSON.stringify({}))).toBeNull();
    expect(
      parseLiveHandoff(JSON.stringify({ sessionId: "", joinCode: null })),
    ).toBeNull();
    expect(
      parseLiveHandoff(JSON.stringify({ sessionId: 42, joinCode: null })),
    ).toBeNull();
    expect(
      parseLiveHandoff(JSON.stringify({ sessionId: "s", joinCode: 42 })),
    ).toBeNull();
    expect(
      parseLiveHandoff(JSON.stringify({ sessionId: "s", joinCode: null, channel: 7 })),
    ).toBeNull();
  });

  it("rejects mismatched channel but accepts matching channel", () => {
    const raw = serializeLiveHandoff("sess-1", "ABCD", "chan-1");
    expect(parseLiveHandoff(raw, "chan-2")).toBeNull();
    // Stored payload without channel does not match an expected channel.
    expect(parseLiveHandoff(serializeLiveHandoff("s", "C"), "chan-1")).toBeNull();
    expect(parseLiveHandoff(raw, "chan-1")).not.toBeNull();
  });
});
