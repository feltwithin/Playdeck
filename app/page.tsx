"use client"

import Link from "next/link"
import { useUser as useClerkUser } from "@clerk/nextjs"
import { getRoleFromClerkUser } from "@/features/auth/roles"
import { buttonVariants, cn } from "@/design-system"
import { HomeDemo } from "@/features/home/home-demo"
import { HomeSky } from "@/features/home/home-sky"

export default function Page() {
  const { user: clerkUser } = useClerkUser()
  const role = getRoleFromClerkUser(clerkUser)
  // Smart redirect: signed-in teachers go straight to decks;
  // signed-in students go straight to join (else student sign-in).
  const teacherHref =
    role === "teacher" ? "/presenter/decks" : "/presenter/sign-in"
  const studentHref = role === "student" ? "/join" : "/student/sign-in"

  return (
    <div className="home-page relative flex h-svh flex-col overflow-hidden">
      <HomeSky />

      <header className="relative z-10 px-3 pt-3 sm:px-6 sm:pt-5">
        <nav
          aria-label="Main"
          className="mx-auto flex h-14 max-w-6xl items-center justify-between rounded-full border-2 border-border bg-card/85 pr-2 pl-5 backdrop-blur-md sm:h-16 sm:pl-7"
        >
          <span className="text-xl font-extrabold tracking-[-0.04em] sm:text-2xl">
            PlayDeck
          </span>
          <Link
            href="/sign-in"
            className={buttonVariants({ variant: "outline", size: "sm" })}
          >
            Sign in
          </Link>
        </nav>
      </header>

      <main className="relative z-10 mx-auto grid min-h-0 w-full max-w-6xl flex-1 items-center gap-6 px-5 py-5 sm:px-8 md:grid-cols-[1.1fr_1fr] md:gap-12 md:py-8">
        <section className="flex flex-col gap-4 sm:gap-6">
          <h1 className="text-[2.5rem] leading-[1.02] font-extrabold tracking-[-0.045em] text-balance sm:text-6xl lg:text-7xl">
            Make every lesson playable
          </h1>
          <p className="max-w-md text-base leading-relaxed text-pretty text-muted-foreground sm:text-lg">
            Live slides with questions, polls and games, then practice that goes
            home with TakeAway. Now piloting at Elle.
          </p>
          <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:gap-4">
            <Link
              href={studentHref}
              className={cn(
                buttonVariants({ variant: "success", size: "lg" }),
                "sm:min-w-52"
              )}
            >
              I&apos;m a student
            </Link>
            <Link
              href={teacherHref}
              className={cn(
                buttonVariants({ variant: "outline", size: "lg" }),
                "sm:min-w-52"
              )}
            >
              I&apos;m a teacher
            </Link>
          </div>
        </section>

        <HomeDemo className="w-full max-w-md justify-self-center md:justify-self-end max-md:[@media(max-height:760px)]:hidden" />
      </main>
    </div>
  )
}
