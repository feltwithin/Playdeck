function isImageBlob(blob: Blob | null): blob is Blob {
  return !!blob && typeof blob.type === "string" && blob.type.startsWith("image/")
}

/**
 * Collect image blobs from a paste (or drop) event.
 *
 * macOS Finder copies and some browsers surface the file only in
 * `clipboardData.files` while screenshots surface in
 * `clipboardData.items`, so both are checked and deduped.
 */
export function getPastedImageBlobs(
  event: Pick<ClipboardEvent, "clipboardData"> | Pick<DragEvent, "dataTransfer"> | unknown,
): Blob[] {
  const clipboardData =
    event != null &&
    typeof event === "object" &&
    "clipboardData" in event
      ? (event as Partial<ClipboardEvent>).clipboardData ?? null
      : null
  // DragEvent path (drop) carries files on dataTransfer instead.
  const transfer =
    event != null && typeof event === "object" && "dataTransfer" in event
      ? (event as Partial<DragEvent>).dataTransfer ?? null
      : null

  const out: Blob[] = []
  const seen = new Set<Blob>()

  const push = (blob: Blob | null) => {
    if (!isImageBlob(blob)) return
    if (seen.has(blob)) return
    seen.add(blob)
    out.push(blob)
  }

  if (clipboardData) {
    for (const item of Array.from(clipboardData.items ?? [])) {
      if (item.kind === "file" || item.type.startsWith("image/")) {
        push(item.getAsFile())
      }
    }
    for (const file of Array.from(clipboardData.files ?? [])) {
      push(file)
    }
  }

  if (transfer) {
    for (const file of Array.from(transfer.files ?? [])) {
      push(file)
    }
    // Some browsers expose dropped images only via items.
    for (const item of Array.from(transfer.items ?? [])) {
      if (item.kind === "file" || item.type.startsWith("image/")) {
        push(item.getAsFile())
      }
    }
  }

  return out
}

/** Convenience for drop handlers that only have a DragEvent. */
export function getDroppedImageBlobs(event: DragEvent): Blob[] {
  return getPastedImageBlobs(event)
}
