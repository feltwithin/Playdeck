import Link from "next/link"
import { SignIn } from "@clerk/nextjs"

export const metadata = {
  title: "Sign In — PlayDeck",
  description: "Sign in to manage your decks.",
}

export default function SignInPage() {
  return (
    <div className="flex min-h-svh items-center justify-center p-6">
      <div className="w-full max-w-sm space-y-6">
        <div className="space-y-1 text-center">
          <h1 className="font-heading text-2xl font-bold tracking-tight">
            Welcome back
          </h1>
          <p className="text-sm text-muted-foreground">
            Sign in to manage your decks.
          </p>
        </div>
        <div className="flex justify-center">
          <SignIn
            path="/presenter/sign-in"
            fallbackRedirectUrl="/presenter/decks"
            signUpFallbackRedirectUrl="/presenter/decks"
            signUpUrl="/presenter/sign-up"
          />
        </div>
        <p className="text-center text-sm text-muted-foreground">
          Don&apos;t have an account?{" "}
          <Link
            href="/presenter/sign-up"
            className="font-medium text-primary underline underline-offset-4 hover:text-primary/80"
          >
            Create one
          </Link>
        </p>
      </div>
    </div>
  )
}
