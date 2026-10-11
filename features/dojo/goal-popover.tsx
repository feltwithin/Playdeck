"use client"

import { Popover } from "@base-ui/react/popover"
import { Check, Minus, Pencil, Plus, Sparkles } from "@react-zero-ui/icon-sprite"
import { useMutation } from "convex/react"
import { useEffect, useRef, useState, type ReactNode } from "react"

import { api } from "@/convex/_generated/api"
import { MAX_CUSTOM_GOAL_XP, MIN_CUSTOM_GOAL_XP } from "@/convex/dojo/engine/xp"

const PRESETS = [
  { xp: 50, label: "Casual" },
  { xp: 100, label: "Regular" },
  { xp: 150, label: "Serious" },
  { xp: 250, label: "Intense" },
] as const
const STEP = 10
/** Long enough to see the tick before the popover closes. */
const CLOSE_AFTER_MS = 650

/** null is Auto. */
type Choice = number | null

const OPTION =
  "relative rounded-2xl text-left outline-none transition-[background-color,box-shadow,transform] duration-150 ease-(--ease-out) focus-visible:ring-4 focus-visible:ring-[#4a7fd4]/30 active:scale-[0.98] disabled:opacity-60"
const OPTION_IDLE = "bg-white/45 ring-1 ring-[#1c2740]/10 hover:bg-white/70"
const OPTION_ON =
  "bg-white/90 shadow-[0_6px_20px_-8px_rgba(60,100,200,0.55)] ring-2 ring-[#4a7fd4]"

function SelectedTick() {
  return (
    <span className="absolute top-2 right-2 flex size-5 items-center justify-center rounded-full bg-linear-to-br from-[#8db4ee] to-[#4a7fd4] text-white">
      <Check className="size-3 stroke-[3]" aria-hidden />
    </span>
  )
}

/**
 * The XP ring as a button that opens the daily goal picker: Auto (sized from
 * fading topics and exams), four presets, or any goal from 10 to 500 XP.
 * A choice saves at once and holds every day until changed.
 */
export function GoalPopover({
  day,
  goalXp,
  savedGoalXp,
  suggestedGoalXp,
  label,
  children,
}: {
  day: string
  goalXp: number
  savedGoalXp: number | null
  suggestedGoalXp: number
  /** The trigger's accessible name. */
  label: string
  children: ReactNode
}) {
  const setDailyGoal = useMutation(api.dojo.student.today.setDailyGoal)
  const [open, setOpen] = useState(false)
  // What the student just picked, shown before the server's answer arrives.
  const [picked, setPicked] = useState<{ choice: Choice } | null>(null)
  const [saved, setSaved] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [custom, setCustom] = useState(goalXp)
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => () => {
    if (closeTimer.current) clearTimeout(closeTimer.current)
  }, [])

  const current: Choice = picked ? picked.choice : savedGoalXp
  const isPreset = PRESETS.some((p) => p.xp === current)
  const customOn = current !== null && !isPreset

  function onOpenChange(next: boolean) {
    setOpen(next)
    if (next) {
      setPicked(null)
      setSaved(false)
      setError(null)
      setCustom(savedGoalXp ?? goalXp)
    }
  }

  async function choose(choice: Choice) {
    if (closeTimer.current) clearTimeout(closeTimer.current)
    setPicked({ choice })
    setSaved(false)
    setError(null)
    try {
      await setDailyGoal({ day, goalXp: choice, suggestedGoalXp })
      setSaved(true)
      closeTimer.current = setTimeout(() => setOpen(false), CLOSE_AFTER_MS)
    } catch {
      setPicked(null)
      setError("Couldn't save your goal. Try again.")
    }
  }

  const stepCustom = (by: number) =>
    setCustom((n) =>
      Math.min(MAX_CUSTOM_GOAL_XP, Math.max(MIN_CUSTOM_GOAL_XP, Math.round((n + by) / STEP) * STEP))
    )

  return (
    <Popover.Root open={open} onOpenChange={onOpenChange}>
      <Popover.Trigger
        aria-label={label}
        className="group flex flex-col items-center gap-3 rounded-3xl outline-none transition-transform duration-150 ease-(--ease-out) focus-visible:ring-4 focus-visible:ring-[#4a7fd4]/30 active:scale-[0.98]"
      >
        {children}
        <span
          aria-hidden="true"
          className="flex items-center gap-1.5 rounded-full bg-white/60 px-3 py-1.5 text-xs font-semibold tracking-[0.06em] text-[#2c55a0] uppercase ring-1 ring-white transition-colors duration-150 group-hover:bg-white/85 group-data-[popup-open]:bg-white/85"
        >
          <Pencil className="size-3.5" aria-hidden />
          Daily goal
        </span>
      </Popover.Trigger>
      <Popover.Portal>
        <Popover.Positioner side="bottom" align="center" sideOffset={10} collisionPadding={16} className="z-50">
          <Popover.Popup
            className="w-[min(20rem,calc(100vw-2rem))] origin-(--transform-origin) rounded-3xl border border-white/80 bg-white/75 p-4 text-[#1c2740] shadow-[0_24px_60px_-12px_rgba(40,60,120,0.45),inset_0_1px_0_rgba(255,255,255,0.9)] backdrop-blur-2xl backdrop-saturate-150 outline-none transition-[transform,opacity] duration-200 ease-(--ease-out) data-[ending-style]:scale-95 data-[ending-style]:opacity-0 data-[starting-style]:scale-95 data-[starting-style]:opacity-0 motion-reduce:transition-none"
          >
            <Popover.Arrow className="data-[side=bottom]:-top-2 data-[side=top]:-bottom-2 data-[side=top]:rotate-180">
              <svg width="20" height="10" viewBox="0 0 20 10" aria-hidden="true">
                <path d="M0 10 L10 0 L20 10" fill="rgb(255 255 255 / 0.85)" stroke="rgb(255 255 255 / 0.95)" />
              </svg>
            </Popover.Arrow>

            <div className="flex items-start justify-between gap-3 px-1">
              <div>
                <Popover.Title className="font-display text-xl font-medium tracking-[-0.02em]">
                  Daily goal
                </Popover.Title>
                <Popover.Description className="text-sm text-[#1c2740]/60">
                  1 XP for each correct answer
                </Popover.Description>
              </div>
              <span
                role="status"
                className={`mt-1 inline-flex items-center gap-1 text-sm font-semibold text-[#22a86a] transition-opacity duration-200 ${
                  saved ? "opacity-100" : "opacity-0"
                }`}
              >
                {saved ? (
                  <>
                    <Check className="size-4" aria-hidden />
                    Saved
                  </>
                ) : null}
              </span>
            </div>

            <button
              type="button"
              aria-pressed={current === null}
              onClick={() => choose(null)}
              className={`${OPTION} ${current === null ? OPTION_ON : OPTION_IDLE} mt-4 flex w-full items-center gap-3 p-3 pr-9`}
            >
              <span
                aria-hidden="true"
                className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-linear-to-br from-[#8db4ee] to-[#4a7fd4] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.5)]"
              >
                <Sparkles className="size-5" aria-hidden />
              </span>
              <span className="min-w-0">
                <span className="block font-semibold">
                  Auto <span className="font-normal text-[#1c2740]/55">· {suggestedGoalXp} XP today</span>
                </span>
                <span className="block text-sm text-[#1c2740]/60">Sized from fading topics and exams</span>
              </span>
              {current === null ? <SelectedTick /> : null}
            </button>

            <div role="group" aria-label="Goal presets" className="mt-2 grid grid-cols-2 gap-2">
              {PRESETS.map((p) => {
                const on = current === p.xp
                return (
                  <button
                    key={p.xp}
                    type="button"
                    aria-pressed={on}
                    onClick={() => choose(p.xp)}
                    className={`${OPTION} ${on ? OPTION_ON : OPTION_IDLE} px-3.5 py-3`}
                  >
                    <span className="block font-display text-[1.75rem] leading-none tracking-[-0.02em] tabular-nums">
                      {p.xp}
                      <span className="ml-1 text-sm font-semibold tracking-normal text-[#1c2740]/50">XP</span>
                    </span>
                    <span className="mt-1.5 block text-xs font-semibold tracking-[0.06em] text-[#1c2740]/55 uppercase">
                      {p.label}
                    </span>
                    {on ? <SelectedTick /> : null}
                  </button>
                )
              })}
            </div>

            <div
              className={`mt-2 flex items-center gap-2 rounded-2xl p-2 pl-3.5 ${
                customOn ? "bg-white/90 ring-2 ring-[#4a7fd4]" : "bg-white/45 ring-1 ring-[#1c2740]/10"
              }`}
            >
              <span className="mr-auto text-xs font-semibold tracking-[0.06em] text-[#1c2740]/55 uppercase">
                Custom
              </span>
              <button
                type="button"
                aria-label={`${STEP} XP less`}
                disabled={custom <= MIN_CUSTOM_GOAL_XP}
                onClick={() => stepCustom(-STEP)}
                className="flex size-8 items-center justify-center rounded-full bg-white/80 text-lg font-semibold ring-1 ring-[#1c2740]/10 outline-none transition-transform duration-150 ease-(--ease-out) focus-visible:ring-4 focus-visible:ring-[#4a7fd4]/30 active:scale-[0.94] disabled:opacity-40"
              >
                <Minus className="size-4" aria-hidden />
              </button>
              <output aria-live="polite" className="w-10 text-center font-display text-xl tabular-nums">
                {custom}
              </output>
              <button
                type="button"
                aria-label={`${STEP} XP more`}
                disabled={custom >= MAX_CUSTOM_GOAL_XP}
                onClick={() => stepCustom(STEP)}
                className="flex size-8 items-center justify-center rounded-full bg-white/80 text-lg font-semibold ring-1 ring-[#1c2740]/10 outline-none transition-transform duration-150 ease-(--ease-out) focus-visible:ring-4 focus-visible:ring-[#4a7fd4]/30 active:scale-[0.94] disabled:opacity-40"
              >
                <Plus className="size-4" aria-hidden />
              </button>
              <button
                type="button"
                disabled={custom === current}
                onClick={() => choose(custom)}
                className="ml-1 h-8 rounded-full bg-[#1c2740] px-3.5 text-sm font-semibold text-white outline-none transition-transform duration-150 ease-(--ease-out) focus-visible:ring-4 focus-visible:ring-[#4a7fd4]/30 active:scale-[0.96] disabled:opacity-35"
              >
                Set
              </button>
            </div>

            {error ? (
              <p role="alert" className="mt-3 px-1 text-sm text-[#b4372f]">
                {error}
              </p>
            ) : null}
          </Popover.Popup>
        </Popover.Positioner>
      </Popover.Portal>
    </Popover.Root>
  )
}
