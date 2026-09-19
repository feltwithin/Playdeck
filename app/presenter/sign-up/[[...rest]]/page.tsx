import Link from "next/link"
import { SignUp } from "@clerk/nextjs"

export const metadata = {
  title: "Sign Up — PlayDeck",
  description: "Create an account to start building decks.",
}

export default function SignUpPage() {
  return (
    <div className="flex min-h-svh items-center justify-center p-6">
      <div className="w-full max-w-sm space-y-6">
        <div className="space-y-1 text-center">
          <h1 className="font-heading text-2xl font-bold tracking-tight">
            Create your account
          </h1>
          <p className="text-sm text-muted-foreground">
            Start building interactive decks for your classroom.
          </p>
        </div>
        <div className="flex justify-center">
          <SignUp
            path="/presenter/sign-up"
            unsafeMetadata={{ role: "teacher" }}
            fallbackRedirectUrl="/presenter/decks"
            signInFallbackRedirectUrl="/presenter/decks"
            signInUrl="/presenter/sign-in"
          />
        </div>
        <p className="text-center text-sm text-muted-foreground">
          Already have an account?{" "}
          <Link
            href="/presenter/sign-in"
            className="font-medium text-primary underline underline-offset-4 hover:text-primary/80"
          >
            Sign in
          </Link>
        </p>
      </div>
    </div>
  )
}
