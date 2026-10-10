"use client"

import Link from "next/link"
import { useUser as useClerkUser } from "@clerk/nextjs"
import { getRoleFromClerkUser } from "@/features/auth/roles"
import { buttonVariants, cn } from "@/design-system"
import { SkyBackground } from "@/design-system/components/sky-background"

export default function Page() {
  const { user: clerkUser } = useClerkUser()
  const role = getRoleFromClerkUser(clerkUser)
  // Smart redirect: signed-in teachers go straight to decks;
  // signed-in students go straight to join (else student sign-in).
  const teacherHref =
    role === "teacher" ? "/presenter/decks" : "/presenter/sign-in"
  const studentHref = role === "student" ? "/join" : "/student/sign-in"

  return (
    <div className="flex min-h-svh flex-col items-center justify-center gap-5 px-6 py-16">
      <SkyBackground />
      <header className="flex max-w-lg flex-col items-center gap-3 text-center">
        <h1
          className={cn(
            "font-display text-[2.125rem] leading-none font-medium tracking-[-0.02em] text-white [text-shadow:0_1px_18px_rgb(60_80_140/0.35)] sm:text-4xl"
          )}
        >
          PlayDeck
        </h1>
        <p className="text-[0.9375rem] leading-relaxed text-balance text-white/90 [text-shadow:0_1px_12px_rgb(60_80_140/0.35)]">
          Better Engagement. Better Learning. Now piloting at Elle.
        </p>
      </header>

      {/* Frosted glass panel. Dark ink on a fairly opaque frost so the copy
          stays readable whether a blue patch or a bright cloud sits behind. */}
      <div className="mt-3 grid w-full max-w-[34rem] overflow-hidden rounded-3xl border border-white/60 bg-white/55 text-[#1c2740] shadow-[inset_0_1px_0_rgb(255_255_255/0.7),0_12px_48px_-8px_rgb(40_60_120/0.28)] backdrop-blur-2xl backdrop-saturate-150 sm:grid-cols-2">
        <RoleOption
          title="As a teacher"
          description="Present and engage in real time."
          href={teacherHref}
          cta="Get started"
          primary
        />
        <RoleOption
          title="As a student"
          description="Join a session to learn and crush it."
          href={studentHref}
          cta="Join now"
          className="border-t border-[#1c2740]/10 sm:border-t-0 sm:border-l"
        />
      </div>
    </div>
  )
}

function RoleOption({
  title,
  description,
  href,
  cta,
  primary = false,
  className,
}: {
  title: string
  description: string
  href: string
  cta: string
  primary?: boolean
  className?: string
}) {
  return (
    <div className={cn("flex flex-col gap-5 p-6", className)}>
      <div className="flex flex-col gap-1">
        <h2 className="text-base font-semibold tracking-[-0.01em]">{title}</h2>
        <p className="text-sm leading-snug text-[#1c2740]/65">{description}</p>
      </div>
      <Link
        href={href}
        className={cn(
          buttonVariants({ size: "default" }),
          "mt-auto h-11 w-full text-[0.9375rem]",
          primary
            ? "bg-[#1c2740] text-white"
            : "bg-white/75 text-[#1c2740] shadow-[0_1px_2px_rgb(28_39_64/0.08)] [--btn-tint:rgb(255_255_255/0.6)]"
        )}
      >
        {cta}
      </Link>
    </div>
  )
}
