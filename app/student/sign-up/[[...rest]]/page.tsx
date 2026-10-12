import { redirect } from "next/navigation"
import { auth } from "@clerk/nextjs/server"
import { SignUp } from "@clerk/nextjs"

import { authAppearance } from "@/features/auth/auth-appearance"
import { AuthShell } from "@/features/auth/components/auth-shell"
import { safeRedirectPath } from "@/features/auth/redirect"

export const metadata = {
  title: "Sign Up — PlayDeck",
  description: "Create a student account to join sessions.",
}

type Props = {
  searchParams: Promise<{ redirect_url?: string }>
}

export default async function StudentSignUpPage({ searchParams }: Props) {
  const { userId } = await auth()
  const { redirect_url } = await searchParams
  if (userId) redirect(safeRedirectPath(redirect_url, "/student"))

  return (
    <AuthShell
      audience="student"
      mode="sign-up"
      title="Create your account"
      subtitle="Join sessions, earn points, and climb the leaderboard."
    >
      <SignUp
        path="/student/sign-up"
        unsafeMetadata={{ role: "student" }}
        fallbackRedirectUrl="/student"
        signInFallbackRedirectUrl="/student"
        signInUrl="/student/sign-in"
        appearance={authAppearance}
      />
    </AuthShell>
  )
}
