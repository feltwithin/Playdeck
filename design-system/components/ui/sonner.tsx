"use client"

import { Toaster as Sonner, type ToasterProps } from "sonner"

/**
 * Frosted glass toasts: navy text on milky glass, with a small coloured dot
 * for the tone instead of a full coloured fill.
 */
function Toaster({ ...props }: ToasterProps) {
  return (
    <Sonner
      data-slot="toaster"
      theme="light"
      gap={10}
      icons={{
        success: <ToneDot className="bg-[#22a86a]" />,
        error: <ToneDot className="bg-[#dc4646]" />,
        warning: <ToneDot className="bg-[#e0892f]" />,
        info: <ToneDot className="bg-[#4a7fd4]" />,
      }}
      toastOptions={{
        unstyled: true,
        classNames: {
          toast:
            "glass-panel flex w-full items-center gap-3 rounded-2xl px-4 py-3 text-[0.875rem] font-sans",
          icon: "flex size-4 shrink-0 items-center justify-center",
          content: "flex min-w-0 flex-1 flex-col gap-0.5",
          title: "font-semibold leading-snug text-[#1c2740]",
          description: "leading-snug text-[#1c2740]/65",
          actionButton:
            "shrink-0 rounded-full bg-[#1c2740] px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-[#1c2740]/90",
          cancelButton:
            "shrink-0 rounded-full bg-[#1c2740]/8 px-3 py-1.5 text-xs font-semibold text-[#1c2740]/70",
        },
      }}
      {...props}
    />
  )
}

function ToneDot({ className }: { className: string }) {
  return (
    <span
      aria-hidden
      className={`size-2.5 rounded-full shadow-[0_0_0_3px_rgb(255_255_255/0.7)] ${className}`}
    />
  )
}

export { Toaster }
export { toast } from "sonner"
