import { redirect } from "next/navigation"
import { auth } from "@clerk/nextjs/server"
import { SignUp } from "@clerk/nextjs"

import { authAppearance } from "@/features/auth/auth-appearance"
import { AuthShell } from "@/features/auth/components/auth-shell"

export const metadata = {
  title: "Sign Up — PlayDeck",
  description: "Create a student account to join sessions.",
}

export default async function StudentSignUpPage() {
  const { userId } = await auth()
  if (userId) redirect("/student")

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
