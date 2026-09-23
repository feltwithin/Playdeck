"use client"

import { Volume2, VolumeX } from "lucide-react"

import { buttonVariants, cn } from "@/design-system"

export function SoundToggle({
  enabled,
  onToggle,
  className,
}: {
  enabled: boolean
  onToggle: () => void
  className?: string
}) {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-pressed={enabled}
      title={enabled ? "Mute sounds" : "Turn sounds on"}
      className={cn(
        buttonVariants({ variant: "ghost", size: "icon" }),
        className
      )}
    >
      {enabled ? (
        <Volume2 className="size-4" aria-hidden="true" />
      ) : (
        <VolumeX className="size-4" aria-hidden="true" />
      )}
      <span className="sr-only">Sound</span>
    </button>
  )
}
