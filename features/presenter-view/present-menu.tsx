"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Popover as PopoverPrimitive } from "@base-ui/react/popover"
import { ChevronDown, Play } from "lucide-react"

import { toast } from "@/design-system"

type PresentMenuProps = {
  deckId: string
  presentHref: string
  disabled: boolean
  disabledTitle: string
}

export function PresentMenu({
  deckId,
  presentHref,
  disabled,
  disabledTitle,
}: PresentMenuProps) {
  const router = useRouter()
  const [open, setOpen] = useState(false)

  const handleFullScreen = () => {
    setOpen(false)
    router.push(presentHref)
  }

  const handlePresenterView = () => {
    const channel = `pd-${deckId}-${Date.now().toString(36)}`
    const encodedChannel = encodeURIComponent(channel)
    const presenterUrl = `${presentHref}?role=presenter&channel=${encodedChannel}`
    // MUST run synchronously in the click handler, before the current tab
    // navigates away — otherwise popup blockers kill it.
    const popup = window.open(
      presenterUrl,
      "playdeck-presenter",
      "width=1280,height=860,popup=yes",
    )
    if (popup === null) {
      setOpen(false)
      toast.error("Allow popups to open the presenter view.", {
        description: "Your browser blocked the presenter window.",
        action: {
          label: "Open anyway",
          onClick: () => window.open(presenterUrl, "_blank"),
        },
      })
      return
    }
    setOpen(false)
    window.location.href = `${presentHref}?role=audience&channel=${encodedChannel}`
  }

  if (disabled) {
    return (
      <button
        type="button"
        disabled
        title={disabledTitle}
        className="flex shrink-0 items-center gap-1.5 rounded-full bg-neutral-900/80 px-3 py-1.5 text-[13px] font-medium text-white opacity-50"
      >
        <Play className="h-3.5 w-3.5 fill-current" />
        <span className="hidden sm:inline">Present</span>
      </button>
    )
  }

  return (
    <PopoverPrimitive.Root open={open} onOpenChange={setOpen}>
      <PopoverPrimitive.Trigger
        title="Present"
        className="flex shrink-0 items-center gap-1.5 rounded-full bg-neutral-900 px-3 py-1.5 text-[13px] font-medium text-white hover:bg-neutral-700"
      >
        <Play className="h-3.5 w-3.5 fill-current" />
        <span className="hidden sm:inline">Present</span>
        <span aria-hidden="true" className="h-3.5 w-px bg-white/25" />
        <ChevronDown className="h-3.5 w-3.5" />
      </PopoverPrimitive.Trigger>
      <PopoverPrimitive.Portal>
        <PopoverPrimitive.Positioner side="bottom" align="end" sideOffset={8}>
          <PopoverPrimitive.Popup
            role="menu"
            className="w-64 rounded-xl bg-popover p-1.5 text-popover-foreground shadow-lg ring-1 ring-foreground/10 outline-none"
          >
            <button
              type="button"
              role="menuitem"
              onClick={handleFullScreen}
              className="flex w-full flex-col items-start gap-0.5 rounded-lg px-3 py-2 text-left hover:bg-muted"
            >
              <span className="text-sm font-medium">Full screen</span>
              <span className="text-xs text-muted-foreground">
                Present in full screen
              </span>
            </button>
            <button
              type="button"
              role="menuitem"
              onClick={handlePresenterView}
              className="flex w-full flex-col items-start gap-0.5 rounded-lg px-3 py-2 text-left hover:bg-muted"
            >
              <span className="text-sm font-medium">Presenter view</span>
              <span className="text-xs text-muted-foreground">
                View notes and upcoming slides
              </span>
            </button>
          </PopoverPrimitive.Popup>
        </PopoverPrimitive.Positioner>
      </PopoverPrimitive.Portal>
    </PopoverPrimitive.Root>
  )
}
