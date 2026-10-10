import type { ReactNode } from "react"
import Link from "next/link"

import { cn } from "@/design-system"

type Audience = "teacher" | "student"
type Mode = "sign-in" | "sign-up"

type Props = {
  audience: Audience
  mode: Mode
  title: string
  subtitle: string
  children: ReactNode
  footer?: ReactNode
}

const BASE: Record<Audience, string> = {
  teacher: "/presenter",
  student: "/student",
}

/**
 * Shared frame for the teacher and student sign-in and sign-up pages: the
 * warm dotted page, a teacher/student pill switch, the heading, then the
 * Clerk card and a link to the other mode.
 */
export function AuthShell({
  audience,
  mode,
  title,
  subtitle,
  children,
  footer,
}: Props) {
  const other: Mode = mode === "sign-in" ? "sign-up" : "sign-in"

  return (
    <div className="pattern-dots flex min-h-svh flex-col px-4 py-6 sm:px-6">
      <Link
        href="/"
        className="self-start rounded-lg font-display text-lg font-bold tracking-tight outline-none focus-visible:ring-4 focus-visible:ring-ring/35"
      >
        PlayDeck
      </Link>

      <main className="mx-auto flex w-full max-w-sm flex-1 flex-col justify-center gap-6 py-10">
        <nav
          aria-label="Account type"
          className="inline-flex h-11 items-center gap-1 self-center rounded-full border-2 border-border bg-card p-1 shadow-chunky-sm"
        >
          {(["teacher", "student"] as const).map((a) => (
            <Link
              key={a}
              href={`${BASE[a]}/${mode}`}
              aria-current={a === audience ? "page" : undefined}
              className={cn(
                "inline-flex h-8 items-center justify-center rounded-full px-4 text-sm font-bold transition-colors duration-150 outline-none focus-visible:ring-4 focus-visible:ring-ring/35",
                a === audience
                  ? "bg-foreground text-background"
                  : "text-muted-foreground hover:bg-muted hover:text-foreground"
              )}
            >
              {a === "teacher" ? "Teacher" : "Student"}
            </Link>
          ))}
        </nav>

        <div className="space-y-1.5 text-center">
          <h1 className="font-display text-3xl font-bold tracking-tight text-balance">
            {title}
          </h1>
          <p className="text-[0.9375rem] text-balance text-muted-foreground">
            {subtitle}
          </p>
        </div>

        <div className="flex justify-center">{children}</div>

        <div className="space-y-2 text-center text-sm text-muted-foreground">
          <p>
            {mode === "sign-in"
              ? "Don’t have an account?"
              : "Already have an account?"}{" "}
            <Link
              href={`${BASE[audience]}/${other}`}
              className="font-bold text-brand underline-offset-4 hover:underline"
            >
              {mode === "sign-in" ? "Create one" : "Sign in"}
            </Link>
          </p>
          {footer}
        </div>
      </main>
    </div>
  )
}
