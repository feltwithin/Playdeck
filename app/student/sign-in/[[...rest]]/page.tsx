import { redirect } from "next/navigation"
import { auth } from "@clerk/nextjs/server"
import { SignIn } from "@clerk/nextjs"

import { authAppearance } from "@/features/auth/auth-appearance"
import { AuthShell } from "@/features/auth/components/auth-shell"
import { safeRedirectPath } from "@/features/auth/redirect"

export const metadata = {
  title: "Sign In — PlayDeck",
  description: "Sign in to join a session.",
}

type Props = {
  searchParams: Promise<{ redirect_url?: string }>
}

export default async function StudentSignInPage({ searchParams }: Props) {
  const { userId } = await auth()
  const { redirect_url } = await searchParams
  if (userId) redirect(safeRedirectPath(redirect_url, "/student"))

  return (
    <AuthShell
      audience="student"
      mode="sign-in"
      title="Welcome back"
      subtitle="Sign in to join a session and crush it."
    >
      <SignIn
        path="/student/sign-in"
        fallbackRedirectUrl="/student"
        signUpFallbackRedirectUrl="/student"
        signUpUrl="/student/sign-up"
        appearance={authAppearance}
      />
    </AuthShell>
  )
}
