"use client"

import { useState, type FormEvent, type ReactNode } from "react"
import { useSignIn } from "@clerk/nextjs"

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
  TextButton,
  type OAuthProvider,
} from "@/features/auth/components/glass-auth-ui"

type Step = "credentials" | "second-factor" | "reset"
type SecondFactor = "email_code" | "phone_code" | "totp"

const SUBTITLE: Record<Audience, string> = {
  teacher: "Sign in to manage your decks.",
  student: "Sign in to join a session and crush it.",
}

/** Custom Clerk sign-in, styled for the landing page's glass panel. */
export function GlassSignInForm({
  audience,
  footer,
}: {
  audience: Audience
  footer: ReactNode
}) {
  const { signIn, errors, fetchStatus } = useSignIn()
  const destination = DESTINATION[audience]
  const navigate = useFinishNavigate(destination)
  const redirecting = useRedirectIfSignedIn(errors.global, destination)

  const [step, setStep] = useState<Step>("credentials")
  const [email, setEmail] = useState("")
  const [factor, setFactor] = useState<SecondFactor>("email_code")
  const [busy, setBusy] = useState(false)
  const [oauth, setOauth] = useState<OAuthProvider | null>(null)
  const [localError, setLocalError] = useState<string | null>(null)

  const pending = busy || redirecting || fetchStatus === "fetching"
  const globalError = localError ?? globalErrorMessage(errors.global)

  /** Moves on from wherever the sign-in now stands. */
  const advance = async () => {
    if (signIn.status === "complete") {
      await signIn.finalize({ navigate })
      return
    }
    if (
      signIn.status === "needs_second_factor" ||
      signIn.status === "needs_client_trust"
    ) {
      const strategies = signIn.supportedSecondFactors.map((f) => f.strategy)
      const next: SecondFactor = strategies.includes("totp")
        ? "totp"
        : strategies.includes("email_code")
          ? "email_code"
          : "phone_code"
      setFactor(next)
      if (next === "email_code") await signIn.mfa.sendEmailCode()
      if (next === "phone_code") await signIn.mfa.sendPhoneCode()
      setStep("second-factor")
      return
    }
    setLocalError("Something went wrong signing you in. Please try again.")
  }

  const run = async (task: () => Promise<void>) => {
    setBusy(true)
    setLocalError(null)
    try {
      await task()
    } finally {
      setBusy(false)
    }
  }

  const submitCredentials = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const form = new FormData(e.currentTarget)
    const password = String(form.get("password") ?? "")
    void run(async () => {
      const { error } = await signIn.password({ emailAddress: email, password })
      if (!error) await advance()
    })
  }

  const submitSecondFactor = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const code = String(new FormData(e.currentTarget).get("code") ?? "")
    void run(async () => {
      const { error } =
        factor === "totp"
          ? await signIn.mfa.verifyTOTP({ code })
          : factor === "email_code"
            ? await signIn.mfa.verifyEmailCode({ code })
            : await signIn.mfa.verifyPhoneCode({ code })
      if (!error) await advance()
    })
  }

  const startReset = () => {
    if (!email.trim()) {
      setLocalError("Enter your email above, then tap “Forgot password?”.")
      return
    }
    void run(async () => {
      const created = await signIn.create({ identifier: email.trim() })
      if (created.error) return
      const { error } = await signIn.resetPasswordEmailCode.sendCode()
      if (!error) setStep("reset")
    })
  }

  const submitReset = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const form = new FormData(e.currentTarget)
    const code = String(form.get("code") ?? "")
    const password = String(form.get("password") ?? "")
    void run(async () => {
      const verified = await signIn.resetPasswordEmailCode.verifyCode({ code })
      if (verified.error) return
      const { error } = await signIn.resetPasswordEmailCode.submitPassword({
        password,
      })
      if (!error) await advance()
    })
  }

  const startOAuth = (strategy: OAuthProvider) => {
    setOauth(strategy)
    setLocalError(null)
    void signIn
      .sso({
        strategy,
        redirectUrl: destination,
        redirectCallbackUrl: `${SSO_CALLBACK_URL}?to=${encodeURIComponent(destination)}`,
      })
      .then(({ error }) => {
        if (error) setOauth(null)
      })
  }

  const backToCredentials = () => {
    setLocalError(null)
    setStep("credentials")
    void signIn.reset()
  }

  return (
    <StepSwap step={step}>
      {step === "credentials" && (
        <>
          <StepHeading title="Welcome back" subtitle={SUBTITLE[audience]} />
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
                errors.fields.identifier?.longMessage ??
                errors.fields.identifier?.message
              }
            />
            <GlassField
              label="Password"
              type="password"
              name="password"
              autoComplete="current-password"
              required
              error={
                errors.fields.password?.longMessage ??
                errors.fields.password?.message
              }
              aside={
                <TextButton
                  onClick={startReset}
                  disabled={pending}
                  className="text-[0.8125rem] font-medium text-[#1c2740]/65 hover:text-[#1c2740]"
                >
                  Forgot password?
                </TextButton>
              }
            />
            <FormError>{globalError}</FormError>
            <PrimaryButton pending={pending}>Continue</PrimaryButton>
          </form>
          {footer}
        </>
      )}

      {step === "second-factor" && (
        <>
          <StepHeading
            title={
              factor === "totp" ? "Two-step verification" : "Check your inbox"
            }
            subtitle={
              factor === "totp" ? (
                "Enter the 6-digit code from your authenticator app."
              ) : factor === "email_code" ? (
                <>
                  We sent a code to{" "}
                  <span className="font-semibold text-[#1c2740]">{email}</span>.
                </>
              ) : (
                "We texted a code to your phone."
              )
            }
          />
          <form onSubmit={submitSecondFactor} className="flex flex-col gap-4">
            <CodeField error={errors.fields.code?.message} />
            <FormError>{globalError}</FormError>
            <PrimaryButton pending={pending}>Verify</PrimaryButton>
          </form>
          <StepLinks
            onBack={backToCredentials}
            onResend={
              factor === "totp"
                ? undefined
                : () =>
                    void run(async () => {
                      if (factor === "email_code")
                        await signIn.mfa.sendEmailCode()
                      else await signIn.mfa.sendPhoneCode()
                    })
            }
            pending={pending}
          />
        </>
      )}

      {step === "reset" && (
        <>
          <StepHeading
            title="Reset your password"
            subtitle={
              <>
                Enter the code we sent to{" "}
                <span className="font-semibold text-[#1c2740]">{email}</span>{" "}
                and choose a new password.
              </>
            }
          />
          <form onSubmit={submitReset} className="flex flex-col gap-4">
            <CodeField error={errors.fields.code?.message} />
            <GlassField
              label="New password"
              type="password"
              name="password"
              autoComplete="new-password"
              required
              error={
                errors.fields.password?.longMessage ??
                errors.fields.password?.message
              }
            />
            <FormError>{globalError}</FormError>
            <PrimaryButton pending={pending}>Reset and sign in</PrimaryButton>
          </form>
          <StepLinks
            onBack={backToCredentials}
            onResend={() =>
              void run(async () => {
                await signIn.resetPasswordEmailCode.sendCode()
              })
            }
            pending={pending}
          />
        </>
      )}
    </StepSwap>
  )
}
