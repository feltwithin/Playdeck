"use client"

import { useEffect, useRef } from "react"
import { ArrowLeft } from "@react-zero-ui/icon-sprite"

import { cn } from "@/design-system"
import type { Audience, Mode } from "@/features/auth/auth-flow"
import { TextButton } from "@/features/auth/components/glass-auth-ui"
import { GlassSignInForm } from "@/features/auth/components/glass-sign-in-form"
import { GlassSignUpForm } from "@/features/auth/components/glass-sign-up-form"

export type { Audience, Mode }

type Props = {
  audience: Audience
  mode: Mode
  onAudienceChange: (audience: Audience) => void
  onModeChange: (mode: Mode) => void
  onBack: () => void
}

/**
 * Sign-in / sign-up inside the landing page's frosted glass panel. Our own
 * forms on Clerk's headless hooks, so every step (codes, password reset)
 * stays in the panel and the URL never changes.
 */
export function LandingAuthPanel({
  audience,
  mode,
  onAudienceChange,
  onModeChange,
  onBack,
}: Props) {
  const backRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    backRef.current?.focus({ preventScroll: true })
  }, [])

  const footer = (
    <p className="text-center text-sm text-[#1c2740]/65">
      {mode === "sign-in"
        ? "Don’t have an account?"
        : "Already have an account?"}{" "}
      <TextButton
        onClick={() => onModeChange(mode === "sign-in" ? "sign-up" : "sign-in")}
      >
        {mode === "sign-in" ? "Create one" : "Sign in"}
      </TextButton>
    </p>
  )

  const Form = mode === "sign-in" ? GlassSignInForm : GlassSignUpForm

  return (
    <div className="flex flex-col gap-6 p-6">
      <div className="flex items-center justify-between gap-3">
        <button
          ref={backRef}
          type="button"
          onClick={onBack}
          aria-label="Back"
          className="inline-flex size-9 items-center justify-center rounded-full border border-white/70 bg-white/60 text-[#1c2740] shadow-[0_1px_2px_rgb(28_39_64/0.08)] transition-colors duration-150 outline-none hover:bg-white/85 focus-visible:ring-4 focus-visible:ring-[#1c2740]/15"
        >
          <ArrowLeft className="size-4" aria-hidden />
        </button>

        <div
          role="group"
          aria-label="Account type"
          className="inline-flex h-9 items-center gap-0.5 rounded-full border border-white/70 bg-white/45 p-0.5"
        >
          {(["teacher", "student"] as const).map((a) => (
            <button
              key={a}
              type="button"
              onClick={() => onAudienceChange(a)}
              aria-pressed={a === audience}
              className={cn(
                "inline-flex h-7 items-center rounded-full px-3.5 text-[0.8125rem] font-semibold transition-colors duration-150 outline-none focus-visible:ring-4 focus-visible:ring-[#1c2740]/15",
                a === audience
                  ? "bg-[#1c2740] text-white"
                  : "text-[#1c2740]/65 hover:text-[#1c2740]"
              )}
            >
              {a === "teacher" ? "Teacher" : "Student"}
            </button>
          ))}
        </div>
      </div>

      {/* Keyed so switching audience or mode starts a fresh flow. */}
      <Form key={`${audience}-${mode}`} audience={audience} footer={footer} />
    </div>
  )
}
