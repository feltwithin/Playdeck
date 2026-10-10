import { SignIn } from "@clerk/nextjs"

import { authCardAppearance } from "@/features/auth/auth-appearance"

type Props = {
  searchParams: Promise<{ role?: string }>
}

/**
 * Generic sign-in fallback (e.g. top-nav modal redirects, Clerk defaults).
 * Supports `?role=teacher|student` so legacy links land in the right flow;
 * role-less sign-ins fall through to `/onboarding` via redirect props.
 */
export default async function SignInPage({ searchParams }: Props) {
  const { role } = await searchParams
  const isTeacher = role === "teacher"

  return (
    <div className="pattern-dots flex min-h-svh items-center justify-center p-4">
      <SignIn
        appearance={authCardAppearance}
        fallbackRedirectUrl={isTeacher ? "/presenter/decks" : "/onboarding"}
        signUpFallbackRedirectUrl={
          isTeacher ? "/presenter/decks" : "/onboarding"
        }
        signUpUrl={isTeacher ? "/presenter/sign-up" : "/student/sign-up"}
      />
    </div>
  )
}
