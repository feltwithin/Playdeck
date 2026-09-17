"use client"

import { useState } from "react"
import { Popover as PopoverPrimitive } from "@base-ui/react/popover"
import { Loader2, Play, Timer } from "lucide-react"

import { Button, Input } from "@/design-system"
import {
  MAX_QUESTION_DURATION_SEC,
  MIN_QUESTION_DURATION_SEC,
  validateQuestionDuration,
} from "@/features/firestore/live-session-state"

export const QUESTION_TIMER_PRESETS_SEC = [5, 10, 15, 30, 60]

type QuestionTimerPickerPanelProps = {
  durationSec: number
  onSelectDuration: (durationSec: number) => void
  onStart: () => void
  disabled?: boolean
  startPending?: boolean
}

export function QuestionTimerPickerPanel({
  durationSec,
  onSelectDuration,
  onStart,
  disabled,
  startPending,
}: QuestionTimerPickerPanelProps) {
  const [draft, setDraft] = useState(() => String(durationSec))
  const draftCheck = validateQuestionDuration(Number(draft))
  const shownSec = draftCheck.ok ? draftCheck.durationSec : durationSec
  const startDisabled = disabled === true || startPending === true || !draftCheck.ok

  const selectPreset = (preset: number) => {
    setDraft(String(preset))
    onSelectDuration(preset)
  }

  const handleCustomChange = (value: string) => {
    setDraft(value)
    if (value.trim() === "") return
    const check = validateQuestionDuration(Number(value))
    if (check.ok) onSelectDuration(check.durationSec)
  }

  return (
    <div className="flex w-56 flex-col gap-3">
      <p className="text-xs text-muted-foreground">
        Pick how long the question stays open.
      </p>
      <div
        role="group"
        aria-label="Timer presets"
        className="grid grid-cols-3 gap-1.5"
      >
        {QUESTION_TIMER_PRESETS_SEC.map((preset) => (
          <Button
            key={preset}
            type="button"
            size="sm"
            variant={shownSec === preset ? "default" : "outline"}
            disabled={disabled}
            aria-pressed={shownSec === preset}
            onClick={() => selectPreset(preset)}
          >
            {preset}s
          </Button>
        ))}
      </div>
      <label className="flex flex-col gap-1 text-xs font-medium">
        Custom seconds ({MIN_QUESTION_DURATION_SEC}–{MAX_QUESTION_DURATION_SEC})
        <Input
          type="number"
          aria-label="Custom seconds"
          inputMode="numeric"
          min={MIN_QUESTION_DURATION_SEC}
          max={MAX_QUESTION_DURATION_SEC}
          step={1}
          value={draft}
          disabled={disabled}
          aria-invalid={draftCheck.ok ? undefined : true}
          onChange={(e) => handleCustomChange(e.target.value)}
        />
      </label>
      {!draftCheck.ok ? (
        <p role="alert" className="text-xs text-destructive">
          Enter {MIN_QUESTION_DURATION_SEC}–{MAX_QUESTION_DURATION_SEC} seconds.
        </p>
      ) : null}
      <Button
        type="button"
        size="sm"
        disabled={startDisabled}
        aria-busy={startPending || undefined}
        onClick={onStart}
      >
        {startPending ? (
          <Loader2 className="mr-1.5 h-3.5 w-3.5 animate-spin" />
        ) : (
          <Play className="mr-1.5 h-3.5 w-3.5" />
        )}
        {startPending ? "Starting…" : `Start ${shownSec}s`}
      </Button>
    </div>
  )
}

type QuestionTimerPopoverProps = QuestionTimerPickerPanelProps & {
  open?: boolean
  onOpenChange?: (open: boolean) => void
}

export function QuestionTimerPopover({
  open,
  onOpenChange,
  durationSec,
  onSelectDuration,
  onStart,
  disabled,
  startPending,
}: QuestionTimerPopoverProps) {
  const triggerDisabled = disabled === true || startPending === true
  return (
    <PopoverPrimitive.Root
      open={open}
      onOpenChange={(next) => onOpenChange?.(next)}
    >
      <PopoverPrimitive.Trigger
        render={
          <Button
            type="button"
            variant="outline"
            size="sm"
            disabled={triggerDisabled}
            aria-label="Timer"
            title="Set the question timer"
            className="ml-1 border-white/20 bg-transparent text-white hover:bg-white/10 hover:text-white"
          />
        }
      >
        <Timer className="mr-1.5 h-3.5 w-3.5" aria-hidden />
        Timer
      </PopoverPrimitive.Trigger>
      <PopoverPrimitive.Portal>
        <PopoverPrimitive.Positioner
          side="bottom"
          align="end"
          sideOffset={8}
          className="z-50"
        >
          <PopoverPrimitive.Popup
            aria-label="Question timer"
            className="rounded-xl bg-popover p-4 text-sm text-popover-foreground shadow-lg ring-1 ring-foreground/10 outline-none"
          >
            <QuestionTimerPickerPanel
              durationSec={durationSec}
              onSelectDuration={onSelectDuration}
              onStart={onStart}
              disabled={disabled}
              startPending={startPending}
            />
          </PopoverPrimitive.Popup>
        </PopoverPrimitive.Positioner>
      </PopoverPrimitive.Portal>
    </PopoverPrimitive.Root>
  )
}
