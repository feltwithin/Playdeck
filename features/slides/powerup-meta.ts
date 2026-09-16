import type { PowerupType } from "@/features/firestore/types"
import { POWERUP_COSTS } from "@/features/firestore/live-session-state"
import type { LucideIcon } from "lucide-react"
import {
  FlaskConical,
  HeartPulse,
  RotateCcw,
  Scissors,
  Shield,
  Swords,
  TrendingUp,
  Zap,
} from "lucide-react"

export type PowerupCatalogEntry = {
  type: PowerupType
  name: string
  desc: string
  /** Short effect line shown in tooltips (B3 powerup clarity). */
  effect: string
  cost: number
  /** Lucide icon component shown on cards. */
  Icon: LucideIcon
  /** Tailwind color token prefix (e.g. "sky") used for card accent. */
  colorToken: "amber" | "sky" | "emerald" | "rose" | "violet" | "orange" | "red" | "pink"
}

/**
 * Shop catalog (names, descriptions, icons, colors). Prices come from
 * `POWERUP_COSTS` in live-session-state so fulfillment and UI agree.
 */
export const POWERUP_CATALOG: readonly PowerupCatalogEntry[] = [
  {
    type: "1/4",
    name: "1/4 Powerup",
    desc: "Eliminate 1 incorrect option.",
    effect: "Hides 1 wrong option",
    cost: POWERUP_COSTS["1/4"],
    Icon: Scissors,
    colorToken: "amber",
  },
  {
    type: "healing_potion",
    name: "Healing Potion",
    desc: "Gift 1 HP to another team.",
    effect: "Gift 1 HP to another team",
    cost: POWERUP_COSTS.healing_potion,
    Icon: FlaskConical,
    colorToken: "emerald",
  },
  {
    type: "shield",
    name: "Shield",
    desc: "Block the next 1 HP of damage.",
    effect: "Blocks 1 damage (applies first)",
    cost: POWERUP_COSTS.shield,
    Icon: Shield,
    colorToken: "sky",
  },
  {
    type: "medkit",
    name: "Medkit",
    desc: "Restore 2 HP instantly.",
    effect: "Restore 2 HP to your team",
    cost: POWERUP_COSTS.medkit,
    Icon: HeartPulse,
    colorToken: "rose",
  },
  {
    type: "double_damage",
    name: "Double Damage",
    desc: "Deal 2 HP instead of 1.",
    effect: "Double damage on hit",
    cost: POWERUP_COSTS.double_damage,
    Icon: Zap,
    colorToken: "orange",
  },
  {
    type: "step_up",
    name: "Step Up",
    desc: "Increase your team's HP by 1.",
    effect: "+1 HP to your team",
    cost: POWERUP_COSTS.step_up,
    Icon: TrendingUp,
    colorToken: "violet",
  },
  {
    type: "deflect",
    name: "Deflect",
    desc: "Bounce damage back to attacker.",
    effect: "Bounce remaining damage back",
    cost: POWERUP_COSTS.deflect,
    Icon: RotateCcw,
    colorToken: "pink",
  },
  {
    type: "critical_hit",
    name: "Critical Hit",
    desc: "Deals 3 HP at 100% team accuracy.",
    effect: "3 damage at 100% accuracy",
    cost: POWERUP_COSTS.critical_hit,
    Icon: Swords,
    colorToken: "red",
  },
] as const

/** HP-related types multiple teammates may each pick once per round; others are one per team. */
export const STACKABLE_POWERUP_TYPES: ReadonlySet<PowerupType> = new Set([
  "healing_potion",
  "step_up",
])

export function isPowerupTypeStackable(t: PowerupType): boolean {
  return STACKABLE_POWERUP_TYPES.has(t)
}

export function formatPowerupLabel(type: string): string {
  return type.replace("_", " ")
}
