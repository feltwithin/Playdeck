import { SignUp } from "@clerk/nextjs"

import { authAppearance } from "@/features/auth/auth-appearance"
import { AuthShell } from "@/features/auth/components/auth-shell"

export const metadata = {
  title: "Sign Up — PlayDeck",
  description: "Create an account to start building decks.",
}

export default function SignUpPage() {
  return (
    <AuthShell
      audience="teacher"
      mode="sign-up"
      title="Create your account"
      subtitle="Start building interactive decks for your classroom."
    >
      <SignUp
        path="/presenter/sign-up"
        unsafeMetadata={{ role: "teacher" }}
        fallbackRedirectUrl="/presenter/decks"
        signInFallbackRedirectUrl="/presenter/decks"
        signInUrl="/presenter/sign-in"
        appearance={authAppearance}
      />
    </AuthShell>
  )
}
