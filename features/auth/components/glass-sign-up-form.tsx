"use client"

import { useState, type FormEvent, type ReactNode } from "react"
import { useSignUp } from "@clerk/nextjs"

import {
  DESTINATION,
  SSO_CALLBACK_URL,
  globalErrorMessage,
  useFinishNavigate,
  useRedirectIfSignedIn,
  type Audience,
} from "@/features/auth/auth-flow"
import {
  CodeField,
  Divider,
  FormError,
  GlassField,
  PrimaryButton,
  SocialButtons,
  StepHeading,
  StepLinks,
  StepSwap,
  type OAuthProvider,
} from "@/features/auth/components/glass-auth-ui"

type Step = "credentials" | "verify"

const SUBTITLE: Record<Audience, string> = {
  teacher: "Start building interactive decks for your classroom.",
  student: "Join sessions, earn points, and climb the leaderboard.",
}

/** Custom Clerk sign-up, styled for the landing page's glass panel. */
export function GlassSignUpForm({
  audience,
  footer,
}: {
  audience: Audience
  footer: ReactNode
}) {
  const { signUp, errors, fetchStatus } = useSignUp()
  const destination = DESTINATION[audience]
  const navigate = useFinishNavigate(destination)
  const redirecting = useRedirectIfSignedIn(errors.global, destination)

  const [step, setStep] = useState<Step>("credentials")
  const [email, setEmail] = useState("")
  const [busy, setBusy] = useState(false)
  const [oauth, setOauth] = useState<OAuthProvider | null>(null)
  const [localError, setLocalError] = useState<string | null>(null)

  const pending = busy || redirecting || fetchStatus === "fetching"
  const globalError =
    localError ??
    errors.fields.captcha?.message ??
    globalErrorMessage(errors.global)

  const run = async (task: () => Promise<void>) => {
    setBusy(true)
    setLocalError(null)
    try {
      await task()
    } finally {
      setBusy(false)
    }
  }

  /** Moves on from wherever the sign-up now stands. */
  const advance = async () => {
    if (signUp.status === "complete") {
      await signUp.finalize({ navigate })
      return
    }
    if (signUp.unverifiedFields.includes("email_address")) {
      const { error } = await signUp.verifications.sendEmailCode()
      if (!error) setStep("verify")
      return
    }
    setLocalError(
      "Something went wrong creating your account. Please try again."
    )
  }

  const submitCredentials = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const password = String(new FormData(e.currentTarget).get("password") ?? "")
    void run(async () => {
      const { error } = await signUp.password({
        emailAddress: email,
        password,
        unsafeMetadata: { role: audience },
      })
      if (!error) await advance()
    })
  }

  const submitCode = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const code = String(new FormData(e.currentTarget).get("code") ?? "")
    void run(async () => {
      const { error } = await signUp.verifications.verifyEmailCode({ code })
      if (!error) await advance()
    })
  }

  const startOAuth = (strategy: OAuthProvider) => {
    setOauth(strategy)
    setLocalError(null)
    void signUp
      .sso({
        strategy,
        redirectUrl: destination,
        redirectCallbackUrl: `${SSO_CALLBACK_URL}?to=${encodeURIComponent(destination)}`,
        unsafeMetadata: { role: audience },
      })
      .then(({ error }) => {
        if (error) setOauth(null)
      })
  }

  return (
    <StepSwap step={step}>
      {step === "credentials" ? (
        <>
          <StepHeading
            title="Create your account"
            subtitle={SUBTITLE[audience]}
          />
          <SocialButtons onSelect={startOAuth} pending={oauth} />
          <Divider />
          <form onSubmit={submitCredentials} className="flex flex-col gap-4">
            <GlassField
              label="Email"
              type="email"
              name="email"
              autoComplete="email"
              placeholder="you@school.edu"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              error={
                errors.fields.emailAddress?.longMessage ??
                errors.fields.emailAddress?.message
              }
            />
            <GlassField
              label="Password"
              type="password"
              name="password"
              autoComplete="new-password"
              required
              error={
                errors.fields.password?.longMessage ??
                errors.fields.password?.message
              }
            />
            {/* Clerk's bot protection mounts its (usually invisible) widget here. */}
            <div id="clerk-captcha" className="empty:hidden" />
            <FormError>{globalError}</FormError>
            <PrimaryButton pending={pending}>Create account</PrimaryButton>
          </form>
          {footer}
        </>
      ) : (
        <>
          <StepHeading
            title="Check your inbox"
            subtitle={
              <>
                We sent a code to{" "}
                <span className="font-semibold text-[#1c2740]">{email}</span>.
              </>
            }
          />
          <form onSubmit={submitCode} className="flex flex-col gap-4">
            <CodeField error={errors.fields.code?.message} />
            <FormError>{globalError}</FormError>
            <PrimaryButton pending={pending}>Verify and continue</PrimaryButton>
          </form>
          <StepLinks
            onBack={() => {
              setLocalError(null)
              setStep("credentials")
              void signUp.reset()
            }}
            onResend={() =>
              void run(async () => {
                await signUp.verifications.sendEmailCode()
              })
            }
            pending={pending}
          />
        </>
      )}
    </StepSwap>
  )
}
