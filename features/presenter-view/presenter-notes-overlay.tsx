"use client"

import { X } from "@react-zero-ui/icon-sprite"

type PresenterNotesOverlayProps = {
  notes: string | null
  slideLabel: string
  onClose: () => void
}

export function PresenterNotesOverlay({
  notes,
  slideLabel,
  onClose,
}: PresenterNotesOverlayProps) {
  const trimmed = notes?.trim() ?? ""

  return (
    <div
      role="dialog"
      aria-label="Speaker notes"
      className="absolute top-4 right-4 bottom-4 z-30 flex w-80 max-w-[calc(100%-2rem)] flex-col rounded-2xl border border-border bg-card shadow-lift"
    >
      <div className="flex shrink-0 items-center justify-between gap-2 border-b border-border px-4 py-2.5">
        <p className="truncate text-sm">
          <span className="font-display font-bold">Notes</span>{" "}
          <span className="text-muted-foreground">{slideLabel}</span>
        </p>
        <button
          type="button"
          aria-label="Hide notes"
          title="Hide notes (N)"
          onClick={onClose}
          className="rounded-full p-1.5 text-muted-foreground hover:bg-muted hover:text-foreground"
        >
          <X className="h-4 w-4" aria-hidden />
        </button>
      </div>
      <div className="min-h-0 flex-1 overflow-auto p-4">
        {trimmed === "" ? (
          <div className="rounded-xl border-2 border-dashed border-border p-4 text-sm text-muted-foreground">
            <p className="font-medium text-foreground">No speaker notes</p>
            <p className="mt-1">
              Add <code className="rounded bg-muted px-1">::: notes</code> in
              the editor:
            </p>
            <pre className="mt-2 overflow-x-auto rounded bg-muted p-2 text-xs">
              {"::: notes\nYour talking points here\n:::"}
            </pre>
          </div>
        ) : (
          <p className="text-[15px] leading-relaxed whitespace-pre-wrap">
            {trimmed}
          </p>
        )}
      </div>
    </div>
  )
}
