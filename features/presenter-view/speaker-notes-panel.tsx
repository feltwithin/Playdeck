"use client";

import { useState } from "react";

const MIN_FONT_SIZE = 14;
const MAX_FONT_SIZE = 28;
const DEFAULT_FONT_SIZE = 18;
const FONT_STEP = 2;

export function SpeakerNotesPanel({ notes }: { notes: string | null }) {
  const [fontSize, setFontSize] = useState(DEFAULT_FONT_SIZE);

  const trimmed = notes?.trim() ?? "";

  return (
    <div className="flex h-full flex-col gap-3">
      <div className="flex items-center justify-between gap-2">
        <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
          Speaker notes
        </p>
        <div
          role="group"
          className="flex items-center gap-1"
          aria-label="Notes font size"
        >
          <button
            type="button"
            aria-label="Decrease notes font size"
            disabled={fontSize <= MIN_FONT_SIZE}
            onClick={() =>
              setFontSize((s) => Math.max(MIN_FONT_SIZE, s - FONT_STEP))
            }
            className="rounded-md border border-border px-2 py-1 text-sm leading-none hover:bg-muted disabled:opacity-40"
          >
            −
          </button>
          <button
            type="button"
            aria-label="Reset notes font size"
            title="Reset font size"
            onClick={() => setFontSize(DEFAULT_FONT_SIZE)}
            className="rounded-md border border-border px-2 py-1 text-sm leading-none hover:bg-muted"
          >
            A
          </button>
          <button
            type="button"
            aria-label="Increase notes font size"
            disabled={fontSize >= MAX_FONT_SIZE}
            onClick={() =>
              setFontSize((s) => Math.min(MAX_FONT_SIZE, s + FONT_STEP))
            }
            className="rounded-md border border-border px-2 py-1 text-sm leading-none hover:bg-muted disabled:opacity-40"
          >
            +
          </button>
        </div>
      </div>

      {trimmed === "" ? (
        <div className="rounded-lg border border-dashed border-border p-4 text-sm text-muted-foreground">
          <p className="font-medium text-foreground">No speaker notes</p>
          <p className="mt-1">
            Add <code className="rounded bg-muted px-1">::: notes</code> in the
            editor:
          </p>
          <pre className="mt-2 overflow-x-auto rounded bg-muted p-2 text-xs">
            {"::: notes\nYour talking points here\n:::"}
          </pre>
        </div>
      ) : (
        <p
          className="whitespace-pre-wrap leading-relaxed"
          style={{ fontSize: `${fontSize}px` }}
        >
          {trimmed}
        </p>
      )}

      <p className="mt-auto text-xs text-muted-foreground">
        <span aria-hidden="true">✎ </span>Edit in deck
      </p>
    </div>
  );
}
