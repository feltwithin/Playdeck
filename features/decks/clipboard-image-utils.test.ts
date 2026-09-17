import { describe, expect, it } from "vitest"

import { getPastedImageBlobs } from "@/features/decks/clipboard-image-utils"

function fileItem(file: File): DataTransferItem {
  return {
    kind: "file",
    type: file.type,
    getAsFile: () => file,
  } as DataTransferItem
}

function textItem(type: string): DataTransferItem {
  return {
    kind: "string",
    type,
    getAsFile: () => null,
  } as DataTransferItem
}

describe("getPastedImageBlobs", () => {
  it("returns image files from clipboard items", () => {
    const file = new File(["bytes"], "shot.png", { type: "image/png" })
    const event = {
      clipboardData: {
        items: [fileItem(file), textItem("text/plain")],
        files: [] as unknown as FileList,
      },
    } as unknown as ClipboardEvent

    expect(getPastedImageBlobs(event)).toEqual([file])
  })

  it("falls back to clipboard files when items carry no image (Finder copy)", () => {
    const file = new File(["bytes"], "photo.jpg", { type: "image/jpeg" })
    const event = {
      clipboardData: {
        items: [textItem("text/plain")],
        files: [file] as unknown as FileList,
      },
    } as unknown as ClipboardEvent

    expect(getPastedImageBlobs(event)).toEqual([file])
  })

  it("dedupes the same file present in both items and files", () => {
    const file = new File(["bytes"], "dup.png", { type: "image/png" })
    const event = {
      clipboardData: {
        items: [fileItem(file)],
        files: [file] as unknown as FileList,
      },
    } as unknown as ClipboardEvent

    expect(getPastedImageBlobs(event)).toEqual([file])
  })

  it("ignores non-image files", () => {
    const pdf = new File(["bytes"], "doc.pdf", { type: "application/pdf" })
    const event = {
      clipboardData: {
        items: [fileItem(pdf)],
        files: [pdf] as unknown as FileList,
      },
    } as unknown as ClipboardEvent

    expect(getPastedImageBlobs(event)).toEqual([])
  })

  it("returns empty when clipboard is missing", () => {
    expect(getPastedImageBlobs({} as ClipboardEvent)).toEqual([])
  })
})
