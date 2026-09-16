"use client"

import { useMemo, useState, useTransition } from "react"

import type {
  PlayerDoc,
  PowerupDoc,
  PowerupSelectionDoc,
  PowerupType,
  TeamDoc,
} from "@/features/firestore/types"
import { getFirebaseDb } from "@/features/firestore/firebase-app"
import {
  claimBattlePowerup,
  clearBattlePowerupClaim,
} from "@/features/firestore/live-session-mutations"
import {
  POWERUP_CATALOG,
  isPowerupTypeStackable,
} from "@/features/slides/powerup-meta"
import { Button, cn } from "@/design-system"
import { Loader2, X } from "lucide-react"

// ---------------------------------------------------------------------------
// Color accent helpers — maps the catalog colorToken to Tailwind utility classes
// so we keep a single place to update if tokens change.
// ---------------------------------------------------------------------------
const COLOR_CLASSES: Record<
  string,
  {
    border: string
    bg: string
    hoverBorder: string
    hoverBg: string
    icon: string
    badge: string
    owned: string
  }
> = {
  amber: {
    border: "border-amber-500/30",
    bg: "bg-amber-500/10",
    hoverBorder: "hover:border-amber-500/30",
    hoverBg: "hover:bg-amber-500/10",
    icon: "bg-amber-500/15 text-amber-500",
    badge: "bg-amber-500/20 text-amber-600 dark:text-amber-400",
    owned: "text-amber-600 dark:text-amber-400",
  },
  sky: {
    border: "border-sky-500/30",
    bg: "bg-sky-500/10",
    hoverBorder: "hover:border-sky-500/30",
    hoverBg: "hover:bg-sky-500/10",
    icon: "bg-sky-500/15 text-sky-500",
    badge: "bg-sky-500/20 text-sky-600 dark:text-sky-400",
    owned: "text-sky-600 dark:text-sky-400",
  },
  emerald: {
    border: "border-emerald-500/30",
    bg: "bg-emerald-500/10",
    hoverBorder: "hover:border-emerald-500/30",
    hoverBg: "hover:bg-emerald-500/10",
    icon: "bg-emerald-500/15 text-emerald-500",
    badge: "bg-emerald-500/20 text-emerald-600 dark:text-emerald-400",
    owned: "text-emerald-600 dark:text-emerald-400",
  },
  rose: {
    border: "border-rose-500/30",
    bg: "bg-rose-500/10",
    hoverBorder: "hover:border-rose-500/30",
    hoverBg: "hover:bg-rose-500/10",
    icon: "bg-rose-500/15 text-rose-500",
    badge: "bg-rose-500/20 text-rose-600 dark:text-rose-400",
    owned: "text-rose-600 dark:text-rose-400",
  },
  violet: {
    border: "border-violet-500/30",
    bg: "bg-violet-500/10",
    hoverBorder: "hover:border-violet-500/30",
    hoverBg: "hover:bg-violet-500/10",
    icon: "bg-violet-500/15 text-violet-500",
    badge: "bg-violet-500/20 text-violet-600 dark:text-violet-400",
    owned: "text-violet-600 dark:text-violet-400",
  },
  orange: {
    border: "border-orange-500/30",
    bg: "bg-orange-500/10",
    hoverBorder: "hover:border-orange-500/30",
    hoverBg: "hover:bg-orange-500/10",
    icon: "bg-orange-500/15 text-orange-500",
    badge: "bg-orange-500/20 text-orange-600 dark:text-orange-400",
    owned: "text-orange-600 dark:text-orange-400",
  },
  pink: {
    border: "border-pink-500/30",
    bg: "bg-pink-500/10",
    hoverBorder: "hover:border-pink-500/30",
    hoverBg: "hover:bg-pink-500/10",
    icon: "bg-pink-500/15 text-pink-500",
    badge: "bg-pink-500/20 text-pink-600 dark:text-pink-400",
    owned: "text-pink-600 dark:text-pink-400",
  },
  red: {
    border: "border-red-500/30",
    bg: "bg-red-500/10",
    hoverBorder: "hover:border-red-500/30",
    hoverBg: "hover:bg-red-500/10",
    icon: "bg-red-500/15 text-red-500",
    badge: "bg-red-500/20 text-red-600 dark:text-red-400",
    owned: "text-red-600 dark:text-red-400",
  },
}

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

/** Current user’s battle power-up claim for this round, if any. */
export function getBattlePowerupSelectionForMember(
  selections: PowerupSelectionDoc[],
  teamId: string,
  pickerUid: string,
): PowerupSelectionDoc | null {
  for (const s of selections) {
    if (s.teamId === teamId && s.pickerUid === pickerUid) {
      return s
    }
  }
  return null
}

/**
 * Returns true if a teammate (same team, different account) has already claimed this
 * powerup type this round AND the type is not stackable.
 */
function isTypeTakenByTeammate(
  selections: PowerupSelectionDoc[],
  myTeamId: string,
  myUid: string,
  powerupType: PowerupType,
): boolean {
  if (isPowerupTypeStackable(powerupType)) return false
  for (const s of selections) {
    if (s.teamId !== myTeamId) continue
    if (s.pickerUid === myUid) continue
    if (s.powerupType === powerupType) return true
  }
  return false
}

// ---------------------------------------------------------------------------
// Component
// ---------------------------------------------------------------------------

export type BattlePowerupRoundPanelProps = {
  sessionId: string
  uid: string
  teams: TeamDoc[]
  myTeam: TeamDoc
  myTeamPowerups: PowerupDoc[]
  selections: PowerupSelectionDoc[]
  players: PlayerDoc[]
  /** When false, the option grid is hidden; status, errors, and clear remain visible. */
  showChooser?: boolean
}

export function BattlePowerupRoundPanel({
  sessionId,
  uid,
  teams,
  myTeam,
  myTeamPowerups,
  selections,
  players,
  showChooser = true,
}: BattlePowerupRoundPanelProps) {
  const [err, setErr] = useState<string | null>(null)
  const [pending, start] = useTransition()
  const [healTargetId, setHealTargetId] = useState<string>("")

  /** Unused powerups owned by current user, grouped by type. */
  const ownedByType = useMemo(() => {
    const m = new Map<string, number>()
    for (const pu of myTeamPowerups) {
      if (pu.ownerUid !== uid || pu.isUsed) continue
      m.set(pu.type, (m.get(pu.type) ?? 0) + 1)
    }
    return m
  }, [myTeamPowerups, uid])

  const mySelection = getBattlePowerupSelectionForMember(selections, myTeam.teamId, uid)

  const resolvePlayerName = (pickerUid: string): string => {
    const p = players.find((x) => x.uid === pickerUid)
    return p?.name ?? "Teammate"
  }

  const claim = (type: PowerupType) => {
    setErr(null)
    start(async () => {
      const db = getFirebaseDb()
      if (!db) {
        setErr("Not connected.")
        return
      }
      const res = await claimBattlePowerup(db, sessionId, uid, {
        powerupType: type,
        healingTargetTeamId:
          type === "healing_potion" ? healTargetId || undefined : undefined,
      })
      if (!res.ok) setErr(res.error)
    })
  }

  const clear = () => {
    setErr(null)
    start(async () => {
      const db = getFirebaseDb()
      if (!db) return
      const res = await clearBattlePowerupClaim(db, sessionId, uid)
      if (!res.ok) setErr(res.error)
    })
  }

  const healOptions = teams.filter(
    (t) => t.teamId !== myTeam.teamId && t.hp > 0 && t.status !== "downed",
  )

  // Find the catalog entry for the active selection
  const activeEntry = mySelection
    ? POWERUP_CATALOG.find((e) => e.type === mySelection.powerupType)
    : null
  const activeColors = activeEntry ? (COLOR_CLASSES[activeEntry.colorToken] ?? COLOR_CLASSES.amber) : null

  return (
    <div className="space-y-4">
      {/* Error */}
      {err ? (
        <p
          className="rounded-lg border border-destructive/30 bg-destructive/10 px-3 py-2 text-sm text-destructive"
          role="alert"
        >
          {err}
        </p>
      ) : null}

      {/* Active selection */}
      {mySelection && activeEntry && activeColors ? (
        <div
          className={cn(
            "flex items-center gap-3 rounded-2xl border-2 bg-card px-4 py-3 shadow-sm",
            activeColors.border,
            activeColors.bg,
          )}
        >
          <span
            className={cn(
              "flex h-10 w-10 shrink-0 items-center justify-center rounded-xl",
              activeColors.icon,
            )}
          >
            <activeEntry.Icon className="h-5 w-5" aria-hidden />
          </span>
          <div className="min-w-0 flex-1">
            <p className="text-sm font-bold text-foreground">{activeEntry.name}</p>
            <p className="text-xs text-muted-foreground">
              Chosen by {resolvePlayerName(mySelection.pickerUid)}
              {mySelection.powerupType === "healing_potion" && mySelection.healingTargetTeamId
                ? ` · Heal ${teams.find((t) => t.teamId === mySelection.healingTargetTeamId)?.name ?? "?"}`
                : ""}
            </p>
          </div>
          <span className={cn("rounded-full px-2.5 py-0.5 text-xs font-bold", activeColors.badge)}>
            Selected
          </span>
        </div>
      ) : (
        <p className="text-sm text-muted-foreground">
          No power-up selected for this round yet.
        </p>
      )}

      {/* Power-up grid — desktop-first: fewer, wider cards */}
      {showChooser ? (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {POWERUP_CATALOG.map((entry) => {
            const owned = ownedByType.get(entry.type) ?? 0
            const blockedByTeammate = isTypeTakenByTeammate(selections, myTeam.teamId, uid, entry.type)
            const needsHealTarget = entry.type === "healing_potion"
            const canPick = owned > 0 && !blockedByTeammate
            const disabled = pending || !canPick || (needsHealTarget && !healTargetId)

            const colors = COLOR_CLASSES[entry.colorToken] ?? COLOR_CLASSES.amber
            const isSelected = mySelection?.powerupType === entry.type

            return (
              <div key={entry.type} className="flex flex-col gap-2">
                <button
                  type="button"
                  disabled={disabled}
                  onClick={() => claim(entry.type)}
                  title={entry.effect}
                  className={cn(
                    "relative flex min-h-38 flex-col items-start gap-2 rounded-2xl border-2 bg-card p-5 text-left shadow-sm transition-all duration-200",
                    isSelected
                      ? cn("shadow-md", colors.border, colors.bg)
                      : canPick && !disabled
                        ? cn(
                            "border-border hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-lg active:scale-[0.99]",
                            colors.hoverBorder,
                            colors.hoverBg,
                          )
                        : "cursor-not-allowed border-border/40 bg-muted/10 opacity-60",
                  )}
                >
                  {/* Icon */}
                  <span
                    className={cn(
                      "flex h-10 w-10 items-center justify-center rounded-xl",
                      owned > 0 ? colors.icon : "bg-muted/40 text-muted-foreground",
                    )}
                  >
                    <entry.Icon className="h-5 w-5" aria-hidden />
                  </span>

                  {/* Name */}
                  <span className="text-sm font-bold leading-tight">{entry.name}</span>

                  {/* Desc */}
                  <span className="line-clamp-2 text-[11px] leading-snug text-muted-foreground">
                    {entry.desc}
                  </span>
                  <span className="text-[11px] font-medium leading-snug text-muted-foreground/80">
                    {entry.effect}
                  </span>

                  {/* Owned badge */}
                  <span
                    className={cn(
                      "mt-auto rounded-full px-2 py-0.5 text-[10px] font-bold",
                      owned > 0 ? colors.badge : "bg-muted/40 text-muted-foreground",
                    )}
                  >
                    {owned > 0 ? `${owned} in inventory` : "None in inventory"}
                  </span>

                  {/* "Taken" overlay */}
                  {blockedByTeammate ? (
                    <span className="absolute inset-0 flex items-center justify-center rounded-2xl bg-background/80 px-4 text-center text-xs font-bold leading-relaxed text-amber-600 backdrop-blur-sm dark:bg-background/90 dark:text-amber-400">
                      Already taken by a teammate<br />this round
                    </span>
                  ) : null}
                </button>

                {/* Heal target selector (only for healing_potion) */}
                {needsHealTarget && owned > 0 ? (
                  <select
                    className="w-full rounded-xl border border-input bg-background px-2.5 py-2 text-xs text-foreground"
                    value={healTargetId}
                    onChange={(e) => setHealTargetId(e.target.value)}
                    aria-label="Team to receive healing"
                  >
                    <option value="">Choose a team to heal</option>
                    {healOptions.map((t) => (
                      <option key={t.teamId} value={t.teamId}>
                        {t.name}
                      </option>
                    ))}
                  </select>
                ) : null}
              </div>
            )
          })}
        </div>
      ) : null}

      {/* Clear selection */}
      {mySelection?.status === "confirmed" && mySelection.pickerUid === uid ? (
        <Button
          type="button"
          variant="outline"
          size="sm"
          className="w-full rounded-xl sm:w-auto"
          disabled={pending}
          onClick={clear}
        >
          <X className="mr-1.5 h-4 w-4" />
          Clear selection
        </Button>
      ) : null}

      {/* Loading */}
      {pending ? (
        <p className="flex items-center justify-center gap-2 text-xs text-muted-foreground sm:justify-start">
          <Loader2 className="h-4 w-4 animate-spin" />
          Updating…
        </p>
      ) : null}
    </div>
  )
}
