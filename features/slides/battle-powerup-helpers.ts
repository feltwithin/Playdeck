import type { PowerupSelectionDoc } from "@/features/firestore/types"

/** If current user has confirmed 1/4 for their team, return first incorrect option canonical index to hide. */
export function getQuarterStrikeHiddenCanonicalIndex(
  powerupSelections: PowerupSelectionDoc[],
  userId: string,
  myTeamId: string | undefined,
  options: readonly { isCorrect: boolean }[],
): number | null {
  if (!myTeamId) return null
  for (const s of powerupSelections) {
    if (s.teamId !== myTeamId || s.status !== "confirmed") continue
    if (s.powerupType !== "1/4") continue
    if (s.pickerUid !== userId) continue
    const idx = options.findIndex((o) => !o.isCorrect)
    return idx >= 0 ? idx : null
  }
  return null
}
