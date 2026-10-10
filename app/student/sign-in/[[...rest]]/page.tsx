import { redirect } from "next/navigation"
import { auth } from "@clerk/nextjs/server"
import { SignIn } from "@clerk/nextjs"

import { authAppearance } from "@/features/auth/auth-appearance"
import { AuthShell } from "@/features/auth/components/auth-shell"

export const metadata = {
  title: "Sign In — PlayDeck",
  description: "Sign in to join a session.",
}

export default async function StudentSignInPage() {
  const { userId } = await auth()
  if (userId) redirect("/student")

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
