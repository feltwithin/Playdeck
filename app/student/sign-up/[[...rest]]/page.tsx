import Link from "next/link"
import { redirect } from "next/navigation"
import { auth } from "@clerk/nextjs/server"
import { SignUp } from "@clerk/nextjs"

export const metadata = {
  title: "Sign Up — PlayDeck",
  description: "Create a student account to join sessions.",
}

export default async function StudentSignUpPage() {
  const { userId } = await auth()
  if (userId) redirect("/join")

  return (
    <div className="flex min-h-svh items-center justify-center p-6">
      <div className="w-full max-w-sm space-y-6">
        <div className="space-y-1 text-center">
          <h1 className="font-heading text-2xl font-bold tracking-tight">
            Create your account
          </h1>
          <p className="text-sm text-muted-foreground">
            Join sessions, earn points, and climb the leaderboard.
          </p>
        </div>
        <div className="flex justify-center">
          <SignUp
            path="/student/sign-up"
            unsafeMetadata={{ role: "student" }}
            fallbackRedirectUrl="/join"
            signInFallbackRedirectUrl="/join"
            signInUrl="/student/sign-in"
          />
        </div>
        <p className="text-center text-sm text-muted-foreground">
          Already have an account?{" "}
          <Link
            href="/student/sign-in"
            className="font-medium text-primary underline underline-offset-4 hover:text-primary/80"
          >
            Sign in
          </Link>
        </p>
        <p className="text-center text-sm text-muted-foreground">
          Are you a teacher?{" "}
          <Link
            href="/presenter/sign-up"
            className="font-medium text-primary underline underline-offset-4 hover:text-primary/80"
          >
            Create a teacher account
          </Link>
        </p>
      </div>
    </div>
  )
}
