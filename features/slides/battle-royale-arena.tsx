import { useMemo, useState } from "react"
import {
  AnimatePresence,
  LazyMotion,
  domAnimation,
  m,
  useReducedMotion,
} from "framer-motion"

import {
  getBattleLockedMap,
  getBattleTargetsMap,
} from "@/features/firestore/live-session-state"
import { isValidBattleTarget } from "@/features/slides/battle-damage"
import type {
  PowerupSelectionDoc,
  TeamDoc,
  TeamPrepDoc,
} from "@/features/firestore/types"
import { formatPowerupLabel } from "@/features/slides/powerup-meta"
import { Button, cn } from "@/design-system"
import { Heart, Swords, Target, Loader2, Lock } from "lucide-react"

export type BattleRoyaleArenaProps = {
  teams: TeamDoc[]
  teamPrep: TeamPrepDoc[]
  powerupSelections: PowerupSelectionDoc[]
  battleReady: boolean
  onStartQuestion: () => void
  /** B1 presenter fallback: fill missing targets with deterministic picks. */
  onAssignRandomTargets?: () => void
}

function powerupLineForTeam(
  selections: PowerupSelectionDoc[],
  teamId: string,
  allTeams: TeamDoc[]
): string | null {
  const parts: string[] = []
  for (const s of selections) {
    if (s.teamId !== teamId) continue
    const label = formatPowerupLabel(s.powerupType)
    const mark = s.status === "confirmed" ? "✓" : "…"
    if (s.powerupType === "healing_potion" && s.healingTargetTeamId) {
      const ht = allTeams.find((x) => x.teamId === s.healingTargetTeamId)
      parts.push(`${mark} ${label}${ht ? ` → ${ht.name}` : ""}`)
    } else {
      parts.push(`${mark} ${label}`)
    }
  }
  return parts.length ? parts.join(" · ") : null
}

function TeamTotem({
  team,
  isRight,
  target,
  powerupLine,
  isLocked,
}: {
  team: TeamDoc
  isRight: boolean
  target: TeamDoc | null
  powerupLine: string | null
  isLocked: boolean
}) {
  const isDown = team.hp <= 0
  const reduceMotion = useReducedMotion()

  return (
    <m.div
      layout={!reduceMotion}
      initial={reduceMotion ? false : { opacity: 0, scale: 0.98 }}
      animate={{
        opacity: 1,
        scale: 1,
        filter: isDown ? "grayscale(1) brightness(0.92)" : "none",
      }}
      transition={reduceMotion ? { duration: 0 } : undefined}
      className={cn(
        "relative flex flex-col gap-3 rounded-2xl border-2 p-5 shadow-sm transition-all duration-300 motion-reduce:animate-none motion-reduce:transition-none",
        "bg-card text-foreground",
        team.color,
        "bg-card text-foreground",
        isRight ? "items-start text-left" : "items-end text-right"
      )}
    >
      {target && !isDown && (
        <div
          className={cn(
            "absolute -top-2.5 rounded-full border border-border bg-muted px-3 py-1 text-xs font-semibold tracking-wide whitespace-nowrap text-foreground uppercase shadow-sm",
            isRight ? "left-3" : "right-3"
          )}
        >
          Targets: {target.name}
        </div>
      )}

      {isLocked && !isDown && (
        <div
          className={cn(
            "absolute -top-2.5 flex items-center gap-1 rounded-full border border-primary/20 bg-primary/10 px-3 py-1 text-xs font-semibold tracking-wide whitespace-nowrap text-primary uppercase shadow-sm",
            isRight ? "right-3" : "left-3"
          )}
        >
          <Lock className="h-3 w-3" />
          Locked In
        </div>
      )}

      <h2 className="text-2xl font-bold tracking-tight text-foreground">
        {team.name}
      </h2>

      {powerupLine ? (
        <p
          className={cn(
            "max-w-full text-xs font-medium text-muted-foreground",
            isRight ? "text-left" : "text-right"
          )}
        >
          {powerupLine}
        </p>
      ) : null}

      <div
        className={cn(
          "flex flex-wrap gap-1.5",
          isRight ? "justify-start" : "justify-end"
        )}
      >
        {Array.from({ length: 20 }).map((_, i) => (
          <m.div
            key={i}
            initial={false}
            animate={{
              scale: i < team.hp ? [1, 1.08, 1] : 0.85,
              opacity: i < team.hp ? 1 : 0.25,
            }}
            transition={{ duration: 0.3, delay: i * 0.02 }}
          >
            <Heart
              aria-hidden="true"
              className={cn(
                "h-5 w-5 sm:h-6 sm:w-6",
                i < team.hp
                  ? "fill-destructive text-destructive"
                  : "text-muted-foreground"
              )}
            />
          </m.div>
        ))}
      </div>

      {isDown && (
        <div className="absolute inset-0 z-10 flex items-center justify-center rounded-2xl bg-background/85 backdrop-blur-sm">
          <span className="rounded-md border-2 border-destructive px-3 py-1.5 text-lg font-bold tracking-wide text-destructive uppercase sm:text-xl">
            Eliminated
          </span>
        </div>
      )}
    </m.div>
  )
}

/** Presenter-only: target selection before the shared MCQ overlay takes over. */
export function BattleRoyaleArena({
  teams,
  teamPrep,
  powerupSelections,
  battleReady,
  onStartQuestion,
  onAssignRandomTargets,
}: BattleRoyaleArenaProps) {
  const teamsList = useMemo(() => teams, [teams])
  const reduceMotion = useReducedMotion()
  // Guard against double-taps while startQuestion commits: success unmounts
  // this view (target_selection -> question_active); the timeout only resets
  // the button if the launch failed (callers toast the error).
  const [starting, setStarting] = useState(false)

  if (!battleReady) {
    return (
      <div
        role="status"
        aria-live="polite"
        className="absolute inset-0 z-50 flex h-full w-full flex-col items-center justify-center gap-4 bg-background"
      >
        <Loader2
          className="h-10 w-10 animate-spin text-muted-foreground motion-reduce:animate-none"
          aria-hidden
        />
        <p className="text-sm text-muted-foreground">Loading battle state…</p>
      </div>
    )
  }

  const targets = getBattleTargetsMap(teamPrep)
  const lockedTeams = getBattleLockedMap(teamPrep)

  // B1: alive teams with no valid target (missing, self, or downed/unknown).
  // startQuestion auto-fills these in-tx; the button below does the same now.
  // Validity uses the shared isValidBattleTarget predicate (same rule).
  const aliveSet = new Set(teams.filter((t) => t.hp > 0).map((t) => t.teamId))
  const missingTargetCount = teams.filter((t) => {
    if (t.hp <= 0) return false
    return !isValidBattleTarget({ targetTeamId: targets[t.teamId], teamId: t.teamId, aliveTeamIds: aliveSet })
  }).length

  const leftTeams = teamsList.filter((_, i) => i % 2 === 0)
  const rightTeams = teamsList.filter((_, i) => i % 2 === 1)

  const totemPowerup = (t: TeamDoc) =>
    powerupLineForTeam(powerupSelections, t.teamId, teamsList)

  return (
    // Phase 3: LazyMotion splits framer-motion features out of the initial
    // bundle; animations load with the battle arena, not the join page.
    <LazyMotion features={domAnimation}>
      <div className="absolute inset-0 z-50 flex h-full w-full flex-col overflow-hidden bg-background">
        <header className="relative z-10 flex shrink-0 items-center justify-between gap-4 border-b border-border px-6 py-5 md:px-8">
          <div className="flex min-w-0 items-center gap-3">
            <Swords
              className="h-8 w-8 shrink-0 text-muted-foreground"
              aria-hidden
            />
            <div className="min-w-0">
              <p className="text-[11px] font-semibold tracking-[0.2em] text-muted-foreground uppercase">
                Mode
              </p>
              <h1 className="truncate text-2xl font-bold tracking-tight text-foreground md:text-3xl">
                Battle Royale
              </h1>
            </div>
          </div>
          <div className="shrink-0 rounded-full border border-border bg-muted px-4 py-1.5 text-xs font-semibold tracking-widest text-muted-foreground uppercase">
            Locking targets
          </div>
        </header>

        <div className="relative flex min-h-0 flex-1 gap-4 overflow-hidden px-4 pt-4 pb-6 md:px-8 md:pb-8">
          <div className="relative z-10 hidden w-[min(100%,280px)] shrink-0 flex-col justify-center gap-4 overflow-y-auto md:flex md:w-[320px] lg:w-[350px]">
            {leftTeams.map((t) => {
              const targetId = targets[t.teamId]
              const targetTeam = targetId
                ? teamsList.find((x) => x.teamId === targetId)
                : null
              return (
                <TeamTotem
                  key={t.teamId}
                  team={t}
                  isRight={false}
                  target={targetTeam ?? null}
                  powerupLine={totemPowerup(t)}
                  isLocked={!!lockedTeams[t.teamId]}
                />
              )
            })}
          </div>

          <div className="relative flex min-h-0 flex-1 flex-col items-center justify-center overflow-y-auto p-4 md:p-6">
            <AnimatePresence mode="wait">
              <m.div
                key="target_selection"
                initial={reduceMotion ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={
                  reduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.98 }
                }
                transition={reduceMotion ? { duration: 0 } : undefined}
                className="flex max-w-xl flex-col items-center gap-5 text-center md:gap-6"
              >
                <Target
                  className="h-14 w-14 text-muted-foreground md:h-16 md:w-16"
                  aria-hidden
                />
                <h2 className="text-3xl font-bold tracking-tight text-balance text-foreground md:text-4xl">
                  Select your targets
                </h2>
                <p className="text-base leading-relaxed text-pretty text-muted-foreground md:text-lg">
                  Team leaders, assign your attack targets on your devices now.
                </p>
                {missingTargetCount > 0 ? (
                  <p className="text-sm text-muted-foreground" role="status">
                    {missingTargetCount} {missingTargetCount === 1 ? "team needs" : "teams need"} a
                    target — missing picks are auto-filled when the round starts.
                  </p>
                ) : null}

                <div className="mt-2 flex flex-wrap items-center justify-center gap-3">
                  {onAssignRandomTargets ? (
                    <Button
                      type="button"
                      variant="outline"
                      size="lg"
                      className="rounded-none px-8 text-base font-semibold tracking-wide uppercase"
                      onClick={() => onAssignRandomTargets()}
                    >
                      Random target
                    </Button>
                  ) : null}
                  <Button
                    type="button"
                    onClick={() => {
                      if (starting) return
                      setStarting(true)
                      try {
                        onStartQuestion()
                      } finally {
                        window.setTimeout(() => setStarting(false), 5000)
                      }
                    }}
                    disabled={starting}
                    size="lg"
                    className="rounded-none px-8 text-base font-semibold tracking-wide uppercase"
                  >
                    {starting ? "Launching…" : "Initiate attack"}
                  </Button>
                </div>
              </m.div>
            </AnimatePresence>
          </div>

          <div className="relative z-10 hidden w-[min(100%,280px)] shrink-0 flex-col justify-center gap-4 overflow-y-auto md:flex md:w-[320px] lg:w-[350px]">
            {rightTeams.map((t) => {
              const targetId = targets[t.teamId]
              const targetTeam = targetId
                ? teamsList.find((x) => x.teamId === targetId)
                : null
              return (
                <TeamTotem
                  key={t.teamId}
                  team={t}
                  isRight={true}
                  target={targetTeam ?? null}
                  powerupLine={totemPowerup(t)}
                  isLocked={!!lockedTeams[t.teamId]}
                />
              )
            })}
          </div>
        </div>

        {/* Narrow viewports: stack team columns below prompt */}
        <div className="flex max-h-[40vh] min-h-0 shrink-0 flex-col gap-3 overflow-y-auto border-t border-border px-4 py-4 md:hidden">
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {teamsList.map((t) => {
              const targetId = targets[t.teamId]
              const targetTeam = targetId
                ? teamsList.find((x) => x.teamId === targetId)
                : null
              const isRight = teamsList.indexOf(t) % 2 === 1
              return (
                <TeamTotem
                  key={t.teamId}
                  team={t}
                  isRight={isRight}
                  target={targetTeam ?? null}
                  powerupLine={totemPowerup(t)}
                  isLocked={!!lockedTeams[t.teamId]}
                />
              )
            })}
          </div>
        </div>
      </div>
    </LazyMotion>
  )
}
