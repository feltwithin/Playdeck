import { SignIn } from "@clerk/nextjs"

import { authAppearance } from "@/features/auth/auth-appearance"
import { AuthShell } from "@/features/auth/components/auth-shell"

export const metadata = {
  title: "Sign In — PlayDeck",
  description: "Sign in to manage your decks.",
}

export default function SignInPage() {
  return (
    <AuthShell
      audience="teacher"
      mode="sign-in"
      title="Welcome back"
      subtitle="Sign in to manage your decks."
    >
      <SignIn
        path="/presenter/sign-in"
        fallbackRedirectUrl="/presenter/decks"
        signUpFallbackRedirectUrl="/presenter/decks"
        signUpUrl="/presenter/sign-up"
        appearance={authAppearance}
      />
    </AuthShell>
  )
}
