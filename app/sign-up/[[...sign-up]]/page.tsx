import { SignUp } from "@clerk/nextjs"

import { authCardAppearance } from "@/features/auth/auth-appearance"

type Props = {
  searchParams: Promise<{ role?: string }>
}

/**
 * Generic sign-up fallback. Tags the new account when `?role=` is present
 * (teacher vs student separate flows); otherwise leaves role unset so
 * `/onboarding` can collect it post-sign-up.
 */
export default async function SignUpPage({ searchParams }: Props) {
  const { role } = await searchParams
  const normalizedRole = role === "teacher" || role === "student" ? role : null

  return (
    <div className="pattern-dots flex min-h-svh items-center justify-center p-4">
      <SignUp
        appearance={authCardAppearance}
        unsafeMetadata={normalizedRole ? { role: normalizedRole } : undefined}
        fallbackRedirectUrl={
          normalizedRole === "teacher" ? "/presenter/decks" : "/onboarding"
        }
        signInFallbackRedirectUrl={
          normalizedRole === "teacher" ? "/presenter/decks" : "/onboarding"
        }
        signInUrl={
          normalizedRole === "teacher"
            ? "/presenter/sign-in"
            : "/student/sign-in"
        }
      />
    </div>
  )
}
