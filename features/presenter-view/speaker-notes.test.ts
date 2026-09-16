import { describe, expect, it } from "vitest";
import { extractSpeakerNotes, stripSpeakerNotes } from "./speaker-notes";

describe("speaker-notes", () => {
  it("extracts trailing ::: notes block", () => {
    const body = "Hello\n\n::: notes\nSecret\n:::";
    expect(extractSpeakerNotes(body)).toBe("Secret");
    expect(stripSpeakerNotes(body).trim()).toBe("Hello");
  });
  it("returns null when absent", () => {
    expect(extractSpeakerNotes("Just body")).toBeNull();
  });
  it("last block wins", () => {
    const body = "A\n\n::: notes\nFirst\n:::\n\n::: notes\nSecond\n:::";
    expect(extractSpeakerNotes(body)).toBe("Second");
  });
});
