"use client"

import type { BattleRoundEntryDoc, TeamDoc } from "@/features/firestore/types"
import { Button, cn } from "@/design-system"
import { Heart, Swords } from "lucide-react"
import { DEFAULT_TEAM_HP } from "@/features/firestore/live-session-state"

export type BattleLogProps = {
  teams: TeamDoc[]
  entries: BattleRoundEntryDoc[]
  variant: "presenter" | "audience"
  onNextQuestion?: () => void
  /** B3 per-effect lines (shield blocked N, deflect bounced N, 1/4 hid…). */
  effectLines?: string[]
}

export function BattleLog({ teams, entries, variant, onNextQuestion, effectLines }: BattleLogProps) {
  const leftTeams = teams.filter((_, i) => i % 2 === 0)
  const rightTeams = teams.filter((_, i) => i % 2 === 1)

  return (
    <div className="absolute inset-0 z-50 flex h-full w-full flex-col overflow-hidden bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-slate-900 via-[#0a0a0a] to-black">
      <div
        className="pointer-events-none absolute inset-0 opacity-10"
        style={{
          backgroundImage:
            "linear-gradient(#f00 1px, transparent 1px), linear-gradient(90deg, #f00 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />

      <header className="relative z-10 flex shrink-0 items-center justify-between border-b border-red-500/20 px-6 py-5 md:px-8">
        <div className="flex items-center gap-3">
          <Swords className="h-9 w-9 text-red-500" />
          <h1 className="bg-gradient-to-r from-red-500 to-amber-500 bg-clip-text text-3xl font-black uppercase tracking-[0.18em] text-transparent md:text-4xl">
            Battle Log
          </h1>
        </div>
        <div className="rounded-full border border-amber-500/30 bg-amber-500/10 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-amber-500">
          Round recap
        </div>
      </header>

      <div className="relative z-10 flex min-h-0 flex-1 gap-4 px-4 pb-6 pt-4 md:gap-6 md:px-8">
        <div className="flex w-[min(100%,280px)] shrink-0 flex-col justify-center gap-4 overflow-y-auto md:w-[320px]">
          {leftTeams.map((t) => (
            <div
              key={t.teamId}
              className={cn(
                "rounded-xl border-2 p-4 text-left shadow-lg backdrop-blur",
                t.color,
              )}
            >
              <p className="text-lg font-black text-white">{t.name}</p>
              <p className="flex items-center gap-1 text-xs font-semibold tabular-nums text-white/70">
                <Heart className="h-3.5 w-3.5 fill-red-500 text-red-500" aria-hidden />
                {t.hp ?? DEFAULT_TEAM_HP}
              </p>
            </div>
          ))}
        </div>

        <div className="min-h-0 flex-1 overflow-y-auto rounded-xl border border-red-500/25 bg-black/40 p-4 shadow-inner backdrop-blur-sm md:p-6">
          {effectLines && effectLines.length > 0 ? (
            <ul className="mb-4 space-y-1.5" aria-label="Power-up effects">
              {effectLines.map((line, i) => (
                <li
                  key={`fx-${i}`}
                  className="rounded-md border border-amber-500/25 bg-amber-500/10 px-3 py-1.5 text-xs font-medium text-amber-200"
                >
                  {line}
                </li>
              ))}
            </ul>
          ) : null}
          {entries.length === 0 ? (
            <p className="text-center text-sm text-muted-foreground">
              No combat events this round.
            </p>
          ) : (
            <ul className="space-y-3">
              {entries.map((row, i) => {
                const attackerColor = teams.find(t => t.teamId === row.attackerTeamId)?.color?.split(' ').find(c => c.startsWith('text-')) || "text-amber-500"
                const targetColor = teams.find(t => t.teamId === row.targetTeamId)?.color?.split(' ').find(c => c.startsWith('text-')) || "text-sky-400"

                const outcome = !row.targetTeamId
                  ? "No target selected"
                  : !row.wasCorrect
                    ? `Missed (${row.attackerCorrectPercentage ?? 0}% correct)`
                    : row.damage > 0
                      ? `Hit ${row.targetName} for ${row.damage} HP${row.damageTier && row.damageTier !== "solid" ? ` (${row.damageTier})` : ""}`
                      : "No damage"
                const hpLine =
                  row.targetTeamId && row.wasCorrect && row.damage > 0
                    ? `HP ${row.targetHpBefore} → ${row.targetHpAfter}${
                        row.targetDowned ? " (downed)" : ""
                      }`
                    : null
                return (
                  <li
                    key={`${row.attackerTeamId}-${row.targetTeamId}-${i}`}
                    className="rounded-lg border border-white/10 bg-white/5 shadow-md backdrop-blur-md px-4 py-3 text-left"
                  >
                    <p className="text-sm font-bold text-white">
                      <span className={attackerColor}>{row.attackerName}</span>
                      <span className="mx-2 font-normal text-white">→</span>
                      <span className={targetColor}>{row.targetName}</span>
                    </p>
                    <p className="mt-1 text-sm text-white">{outcome}</p>
                    {hpLine ? (
                      <p className="mt-1 text-xs tabular-nums text-white">
                        {hpLine}
                      </p>
                    ) : null}
                  </li>
                )
              })}
            </ul>
          )}
        </div>

        <div className="flex w-[min(100%,280px)] shrink-0 flex-col justify-center gap-4 overflow-y-auto md:w-[320px]">
          {rightTeams.map((t) => (
            <div
              key={t.teamId}
              className={cn(
                "rounded-xl border-2 p-4 text-right shadow-lg backdrop-blur",
                t.color,
              )}
            >
              <p className="text-lg font-black text-white">{t.name}</p>
              <p className="flex items-center justify-end gap-1 text-xs font-semibold tabular-nums text-white/70">
                <Heart className="h-3.5 w-3.5 fill-red-500 text-red-500" aria-hidden />
                {t.hp ?? DEFAULT_TEAM_HP}
              </p>
            </div>
          ))}
        </div>
      </div>

      {variant === "presenter" && onNextQuestion ? (
        <footer className="relative z-10 flex shrink-0 justify-center border-t border-red-500/20 px-6 py-5">
          <Button
            type="button"
            size="lg"
            className="rounded-none px-10 text-base font-black uppercase tracking-widest"
            onClick={() => onNextQuestion()}
          >
            Next question
          </Button>
        </footer>
      ) : variant === "audience" ? (
        <footer className="relative z-10 flex shrink-0 justify-center border-t border-red-500/20 px-6 py-4">
          <p className="text-center text-sm text-muted-foreground">
            Waiting for the host to continue…
          </p>
        </footer>
      ) : null}
    </div>
  )
}
