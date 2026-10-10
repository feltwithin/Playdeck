"use client"

import { useId, useState, type ComponentProps, type ReactNode } from "react"
import { AnimatePresence, motion, useReducedMotion } from "framer-motion"
import { Eye, EyeOff } from "@react-zero-ui/icon-sprite"
import { CustomIcon } from "@react-zero-ui/icon-sprite"

import { cn, Spinner } from "@/design-system"

/**
 * Building blocks for the custom auth forms that sit inside the landing
 * page's frosted glass panel: navy ink on milky white glass.
 */

const focusRing =
  "outline-none focus-visible:ring-4 focus-visible:ring-[#1c2740]/15"

/** Slides between the steps of a flow (credentials → code → …). */
export function StepSwap({
  step,
  children,
}: {
  step: string
  children: ReactNode
}) {
  const reduceMotion = useReducedMotion()
  const shift = reduceMotion ? 0 : 14

  return (
    <div className="relative">
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.div
          key={step}
          initial={{ opacity: 0, x: shift }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -shift }}
          transition={{ duration: 0.2, ease: "easeOut" }}
          className="flex w-full flex-col gap-5"
        >
          {children}
        </motion.div>
      </AnimatePresence>
    </div>
  )
}

/** One-time code input: big, spaced digits with OS autofill. */
export function CodeField({
  error,
  ...props
}: Omit<FieldProps, "label"> & { label?: string }) {
  return (
    <GlassField
      label={props.label ?? "Verification code"}
      name="code"
      inputMode="numeric"
      autoComplete="one-time-code"
      pattern="[0-9]*"
      maxLength={6}
      required
      autoFocus
      error={error}
      className="text-center text-lg font-semibold tracking-[0.5em]"
      {...props}
    />
  )
}

export function StepHeading({
  title,
  subtitle,
}: {
  title: string
  subtitle: ReactNode
}) {
  return (
    <div className="flex flex-col gap-1">
      <h2 className="text-xl font-semibold tracking-[-0.015em]">{title}</h2>
      <p className="text-sm leading-snug text-pretty text-[#1c2740]/65">
        {subtitle}
      </p>
    </div>
  )
}

type FieldProps = ComponentProps<"input"> & {
  label: string
  error?: string | null
  /** Shown at the right of the label row, e.g. "Forgot password?". */
  aside?: ReactNode
}

export function GlassField({
  label,
  error,
  aside,
  className,
  type,
  ...props
}: FieldProps) {
  const id = useId()
  const errorId = `${id}-error`
  const [reveal, setReveal] = useState(false)
  const isPassword = type === "password"

  return (
    <div className="flex flex-col gap-1.5">
      <div className="flex items-baseline justify-between gap-3">
        <label htmlFor={id} className="text-[0.8125rem] font-medium">
          {label}
        </label>
        {aside}
      </div>
      <div className="relative">
        <input
          id={id}
          type={isPassword && reveal ? "text" : type}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? errorId : undefined}
          className={cn(
            "h-11 w-full rounded-xl border border-white/80 bg-white/70 px-3.5 text-[0.9375rem] text-[#1c2740] shadow-[inset_0_1px_2px_rgb(28_39_64/0.06)] transition-[background-color,box-shadow] duration-150 placeholder:text-[#1c2740]/35 hover:bg-white/80 focus:bg-white/90",
            focusRing,
            "focus-visible:ring-[#1c2740]/12",
            isPassword && "pr-11",
            error && "border-[#c0392b]/45",
            className
          )}
          {...props}
        />
        {isPassword && (
          <button
            type="button"
            onClick={() => setReveal((r) => !r)}
            aria-label={reveal ? "Hide password" : "Show password"}
            className={cn(
              "absolute inset-y-0 right-0 flex w-11 items-center justify-center rounded-r-xl text-[#1c2740]/45 transition-colors hover:text-[#1c2740]/80",
              focusRing
            )}
          >
            {reveal ? (
              <EyeOff className="size-4" aria-hidden />
            ) : (
              <Eye className="size-4" aria-hidden />
            )}
          </button>
        )}
      </div>
      {error && (
        <p id={errorId} className="text-[0.8125rem] text-[#b03a2e]">
          {error}
        </p>
      )}
    </div>
  )
}

export function PrimaryButton({
  pending,
  children,
  className,
  ...props
}: ComponentProps<"button"> & { pending?: boolean }) {
  return (
    <button
      type="submit"
      disabled={pending || props.disabled}
      className={cn(
        "relative inline-flex h-11 w-full cursor-pointer items-center justify-center rounded-xl bg-[#1c2740] text-[0.9375rem] font-semibold text-white transition-[background-color,transform] duration-150 hover:bg-[#1c2740]/90 active:scale-[0.985] disabled:cursor-default disabled:opacity-70",
        focusRing,
        className
      )}
      {...props}
    >
      <span className={cn(pending && "opacity-0")}>{children}</span>
      {pending && (
        <span aria-label="Loading" className="absolute inline-flex">
          <Spinner />
        </span>
      )}
    </button>
  )
}

export function TextButton({ className, ...props }: ComponentProps<"button">) {
  return (
    <button
      type="button"
      className={cn(
        "rounded font-semibold text-[#1c2740] underline-offset-4 hover:underline disabled:opacity-50",
        focusRing,
        className
      )}
      {...props}
    />
  )
}

export function FormError({ children }: { children?: ReactNode }) {
  if (!children) return null
  return (
    <p
      role="alert"
      className="rounded-xl border border-[#b03a2e]/15 bg-[#fdecea]/70 px-3.5 py-2.5 text-[0.8125rem] leading-snug text-[#8f2d23]"
    >
      {children}
    </p>
  )
}

export function Divider() {
  return (
    <div className="flex items-center gap-3 text-xs text-[#1c2740]/45">
      <span className="h-px flex-1 bg-[#1c2740]/10" />
      or
      <span className="h-px flex-1 bg-[#1c2740]/10" />
    </div>
  )
}

export function StepLinks({
  onBack,
  onResend,
  pending,
}: {
  onBack: () => void
  onResend?: () => void
  pending: boolean
}) {
  return (
    <div className="flex items-center justify-between text-sm">
      <TextButton
        onClick={onBack}
        className="font-medium text-[#1c2740]/65 hover:text-[#1c2740]"
      >
        Use a different email
      </TextButton>
      {onResend && (
        <TextButton onClick={onResend} disabled={pending}>
          Resend code
        </TextButton>
      )}
    </div>
  )
}

export type OAuthProvider = "oauth_google" | "oauth_facebook"

export function SocialButtons({
  onSelect,
  pending,
}: {
  onSelect: (provider: OAuthProvider) => void
  pending: OAuthProvider | null
}) {
  return (
    <div className="grid grid-cols-2 gap-2.5">
      {(
        [
          ["oauth_google", "Google", <GoogleIcon key="g" />],
          ["oauth_facebook", "Facebook", <FacebookIcon key="f" />],
        ] as const
      ).map(([provider, name, icon]) => (
        <button
          key={provider}
          type="button"
          onClick={() => onSelect(provider)}
          disabled={pending !== null}
          aria-label={`Continue with ${name}`}
          className={cn(
            "inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-white/80 bg-white/75 text-sm font-semibold text-[#1c2740] shadow-[0_1px_2px_rgb(28_39_64/0.08)] transition-[background-color,transform] duration-150 hover:bg-white/90 active:scale-[0.985] disabled:opacity-60",
            focusRing
          )}
        >
          {pending === provider ? (
            <Spinner />
          ) : (
            icon
          )}
          {name}
        </button>
      ))}
    </div>
  )
}

function GoogleIcon() {
  return <CustomIcon name="google" className="size-[1.05rem]" aria-hidden />
}

function FacebookIcon() {
  return <CustomIcon name="facebook" className="size-[1.05rem]" aria-hidden />
}
