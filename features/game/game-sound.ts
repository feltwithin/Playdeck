"use client"

import { useCallback, useEffect, useRef, useSyncExternalStore } from "react"

/**
 * Tiny synthesized sound cues (WebAudio — no audio assets to ship).
 *
 * Browsers only let an AudioContext start after a user gesture; host and
 * players have always clicked something (Open lobby / Join) by the time a
 * cue plays, and `resume()` is retried on each cue.
 */

export type GameCue =
  | "join"
  | "tick"
  | "go"
  | "lock"
  | "reveal"
  | "correct"
  | "wrong"
  | "fanfare"
  | "pick"

type Note = {
  freq: number
  /** Seconds after the cue starts. */
  at: number
  dur: number
  type?: OscillatorType
  gain?: number
  /** Glide to this frequency over the note. */
  to?: number
}

const CUES: Record<GameCue, Note[]> = {
  join: [{ freq: 880, at: 0, dur: 0.08, type: "triangle", gain: 0.08 }],
  tick: [{ freq: 1200, at: 0, dur: 0.05, type: "square", gain: 0.04 }],
  go: [
    { freq: 523, at: 0, dur: 0.1, type: "triangle" },
    { freq: 784, at: 0.1, dur: 0.18, type: "triangle" },
  ],
  lock: [{ freq: 660, at: 0, dur: 0.07, type: "sine", gain: 0.1, to: 990 }],
  reveal: [
    { freq: 392, at: 0, dur: 0.25, type: "triangle", gain: 0.1, to: 523 },
  ],
  correct: [
    { freq: 659, at: 0, dur: 0.1, type: "triangle" },
    { freq: 880, at: 0.09, dur: 0.1, type: "triangle" },
    { freq: 1319, at: 0.18, dur: 0.22, type: "triangle" },
  ],
  wrong: [
    { freq: 233, at: 0, dur: 0.18, type: "sawtooth", gain: 0.06 },
    { freq: 185, at: 0.16, dur: 0.3, type: "sawtooth", gain: 0.06 },
  ],
  pick: [
    { freq: 784, at: 0, dur: 0.12, type: "triangle", gain: 0.2 },
    { freq: 1047, at: 0.14, dur: 0.12, type: "triangle", gain: 0.2 },
    { freq: 784, at: 0.4, dur: 0.12, type: "triangle", gain: 0.2 },
    { freq: 1047, at: 0.54, dur: 0.3, type: "triangle", gain: 0.22 },
  ],
  fanfare: [
    { freq: 523, at: 0, dur: 0.14, type: "triangle" },
    { freq: 659, at: 0.14, dur: 0.14, type: "triangle" },
    { freq: 784, at: 0.28, dur: 0.14, type: "triangle" },
    { freq: 1047, at: 0.42, dur: 0.5, type: "triangle", gain: 0.14 },
  ],
}

let audioContext: AudioContext | null = null

function getAudioContext(): AudioContext | null {
  if (typeof window === "undefined") return null
  if (audioContext) return audioContext
  const Ctor =
    window.AudioContext ??
    (window as unknown as { webkitAudioContext?: typeof AudioContext })
      .webkitAudioContext
  if (!Ctor) return null
  try {
    audioContext = new Ctor()
  } catch {
    return null
  }
  return audioContext
}

function playNotes(notes: readonly Note[]): void {
  const ac = getAudioContext()
  if (!ac) return
  if (ac.state === "suspended") void ac.resume().catch(() => {})
  const start = ac.currentTime + 0.01
  for (const note of notes) {
    const osc = ac.createOscillator()
    const gain = ac.createGain()
    const t0 = start + note.at
    const t1 = t0 + note.dur
    const peak = note.gain ?? 0.12
    osc.type = note.type ?? "sine"
    osc.frequency.setValueAtTime(note.freq, t0)
    if (note.to) osc.frequency.exponentialRampToValueAtTime(note.to, t1)
    // Short attack/release envelope so notes don't click.
    gain.gain.setValueAtTime(0.0001, t0)
    gain.gain.exponentialRampToValueAtTime(peak, t0 + 0.01)
    gain.gain.exponentialRampToValueAtTime(0.0001, t1)
    osc.connect(gain).connect(ac.destination)
    osc.start(t0)
    osc.stop(t1 + 0.02)
  }
}

/** Play a cue regardless of the mute preference (e.g. "you were picked"). */
export function playCueNow(cue: GameCue): void {
  playNotes(CUES[cue])
}

/** Start the AudioContext; call inside a user gesture so later cues can play. */
export function unlockAudio(): void {
  const ac = getAudioContext()
  if (ac && ac.state === "suspended") void ac.resume().catch(() => {})
}

// --- Mute preference (per device, per role) --------------------------------

type SoundRole = "host" | "player"

const storageKey = (role: SoundRole) => `playdeck:game-sound:${role}`
/** Host screen plays sound by default; 30 laptops beeping at once does not. */
const DEFAULT_ENABLED: Record<SoundRole, boolean> = {
  host: true,
  player: false,
}

const listeners = new Set<() => void>()
const enabledCache: Partial<Record<SoundRole, boolean>> = {}

function readEnabled(role: SoundRole): boolean {
  const cached = enabledCache[role]
  if (cached != null) return cached
  let enabled = DEFAULT_ENABLED[role]
  try {
    const raw = window.localStorage?.getItem(storageKey(role))
    if (raw === "on") enabled = true
    if (raw === "off") enabled = false
  } catch {
    // Storage blocked — keep the default.
  }
  enabledCache[role] = enabled
  return enabled
}

function writeEnabled(role: SoundRole, enabled: boolean): void {
  enabledCache[role] = enabled
  try {
    window.localStorage?.setItem(storageKey(role), enabled ? "on" : "off")
  } catch {
    // Best-effort persistence only.
  }
  for (const listener of listeners) listener()
}

function subscribe(listener: () => void): () => void {
  listeners.add(listener)
  return () => listeners.delete(listener)
}

export function useGameSound(role: SoundRole) {
  const enabled = useSyncExternalStore(
    subscribe,
    () => readEnabled(role),
    () => false
  )
  const play = useCallback(
    (cue: GameCue) => {
      if (readEnabled(role)) playNotes(CUES[cue])
    },
    [role]
  )
  const toggle = useCallback(() => {
    const next = !readEnabled(role)
    writeEnabled(role, next)
    // The toggle click is itself a user gesture: unlock + confirm audibly.
    if (next) playNotes(CUES.lock)
  }, [role])
  return { enabled, toggle, play }
}

/** Shared timing cues: 3-2-1 ticks, "go" when answers open, last-5s ticks. */
export function useTimerCues(
  play: (cue: GameCue) => void,
  phase: string,
  countdownLeft: number | null,
  questionLeft: number | null
): void {
  useCueOnChange(phase, play, (next) => (next === "question" ? "go" : null))
  useCueOnChange(countdownLeft, play, (next) =>
    next != null && next > 0 ? "tick" : null
  )
  useCueOnChange(questionLeft, play, (next) =>
    next != null && next > 0 && next <= 5 ? "tick" : null
  )
}

/**
 * Play the cue `cueFor` picks whenever `value` changes — never
 * on first mount, so a refresh mid-game doesn't replay stale cues.
 */
export function useCueOnChange<T>(
  value: T,
  play: (cue: GameCue) => void,
  cueFor: (next: T, prev: T) => GameCue | null
): void {
  const prevRef = useRef(value)
  const latestRef = useRef({ play, cueFor })
  useEffect(() => {
    latestRef.current = { play, cueFor }
  })
  useEffect(() => {
    const prev = prevRef.current
    prevRef.current = value
    if (Object.is(prev, value)) return
    const cue = latestRef.current.cueFor(value, prev)
    if (cue) latestRef.current.play(cue)
  }, [value])
}
