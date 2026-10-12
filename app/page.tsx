"use client"

import { useEffect, useLayoutEffect, useRef, useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { AnimatePresence, motion, useReducedMotion } from "framer-motion"
import { useUser as useClerkUser } from "@clerk/nextjs"
import { DESTINATION } from "@/features/auth/auth-flow"
import {
  LandingAuthPanel,
  type Audience,
  type Mode,
} from "@/features/auth/components/landing-auth-panel"
import { buttonVariants, cn } from "@/design-system"
import { SkyBackground } from "@/design-system/components/sky-background"

type View =
  | { kind: "roles"; returnFocus?: Audience }
  | { kind: "auth"; audience: Audience; mode: Mode }

// Widths of the glass panel: two role columns vs. the single auth form.
const ROLES_WIDTH = 544
const AUTH_WIDTH = 416

const MORPH = { type: "spring", duration: 0.5, bounce: 0.12 } as const

export default function Page() {
  const { isSignedIn } = useClerkUser()
  const router = useRouter()
  const [view, setView] = useState<View>({ kind: "roles" })
  const reduceMotion = useReducedMotion()
  const { ref: contentRef, height } = useMeasuredHeight()

  // Already signed in (Clerk finished loading after the cards rendered):
  // skip the form and go straight to that role's home.
  const openAuth = (audience: Audience) => {
    if (isSignedIn) router.push(DESTINATION[audience])
    else setView({ kind: "auth", audience, mode: "sign-in" })
  }
  const back = () => setView(backToRoles)

  useEffect(() => {
    if (view.kind !== "auth") return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && !e.defaultPrevented) setView(backToRoles)
    }
    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [view.kind])

  const showTagline = view.kind === "roles"

  // No blur: filters inside the backdrop-blur panel repaint every frame.
  const fade = reduceMotion
    ? { initial: { opacity: 0 }, animate: { opacity: 1 }, exit: { opacity: 0 } }
    : {
        initial: { opacity: 0, scale: 0.98 },
        animate: { opacity: 1, scale: 1 },
        exit: { opacity: 0, scale: 0.98 },
      }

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
        {/* Fades out and collapses (cancelling the header's gap-3) in the auth
            view, so the title and panel glide up as one. */}
        <motion.p
          initial={false}
          animate={{
            opacity: showTagline ? 1 : 0,
            height: showTagline ? "auto" : 0,
            marginTop: showTagline ? 0 : -12,
          }}
          transition={reduceMotion ? { duration: 0 } : MORPH}
          aria-hidden={!showTagline}
          className="overflow-hidden text-[0.9375rem] leading-relaxed text-balance text-white/90 [text-shadow:0_1px_12px_rgb(60_80_140/0.35)]"
        >
          Better Engagement. Better Learning. Now piloting at Elle.
        </motion.p>
      </header>

      {/* Frosted glass panel. Dark ink on a fairly opaque frost so the copy
          stays readable whether a blue patch or a bright cloud sits behind.
          It morphs between the role picker and the auth form by animating
          its measured content height and its max width. */}
      <motion.div
        initial={false}
        animate={{
          height: height ?? "auto",
          maxWidth: view.kind === "roles" ? ROLES_WIDTH : AUTH_WIDTH,
        }}
        transition={reduceMotion ? { duration: 0 } : MORPH}
        className="glass-panel relative mt-3 w-full overflow-hidden rounded-3xl"
      >
        <div ref={contentRef}>
          <AnimatePresence mode="popLayout" initial={false}>
            {view.kind === "roles" ? (
              <motion.div
                key="roles"
                {...fade}
                // Role picker vanishes the instant a button is clicked.
                exit={{ opacity: 0, scale: 1, transition: { duration: 0 } }}
                transition={{ duration: 0.22, ease: "easeOut" }}
                // Pinned to its natural width (centered in the panel) so the
                // copy never re-wraps while the panel's width springs.
                className="grid sm:ml-[calc(50%-272px)] sm:w-[544px] sm:grid-cols-2"
              >
                <RoleOption
                  title="As a teacher"
                  description="Present and engage in real time."
                  href={isSignedIn ? DESTINATION.teacher : undefined}
                  onSelect={() => openAuth("teacher")}
                  autoFocus={view.returnFocus === "teacher"}
                  cta="Get started"
                  primary
                />
                <RoleOption
                  title="As a student"
                  description="Join a session to learn and crush it."
                  href={isSignedIn ? DESTINATION.student : undefined}
                  onSelect={() => openAuth("student")}
                  autoFocus={view.returnFocus === "student"}
                  cta="Join now"
                  className="border-t border-[#1c2740]/10 sm:border-t-0 sm:border-l"
                />
              </motion.div>
            ) : (
              <motion.div
                key="auth"
                {...fade}
                transition={{ duration: 0.22, ease: "easeOut" }}
                className="sm:ml-[calc(50%-208px)] sm:w-[416px]"
              >
                <LandingAuthPanel
                  audience={view.audience}
                  mode={view.mode}
                  onAudienceChange={(audience) =>
                    setView({ ...view, audience })
                  }
                  onModeChange={(mode) => setView({ ...view, mode })}
                  onBack={back}
                />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </div>
  )
}

function backToRoles(view: View): View {
  return view.kind === "auth"
    ? { kind: "roles", returnFocus: view.audience }
    : view
}

/** Tracks an element's height so the glass panel can animate to it. */
function useMeasuredHeight() {
  const ref = useRef<HTMLDivElement>(null)
  const [height, setHeight] = useState<number>()

  useLayoutEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new ResizeObserver(([entry]) =>
      setHeight(entry.borderBoxSize[0]?.blockSize ?? el.offsetHeight)
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return { ref, height }
}

function RoleOption({
  title,
  description,
  href,
  onSelect,
  autoFocus,
  cta,
  primary = false,
  className,
}: {
  title: string
  description: string
  /** Already signed in: go straight there instead of showing the form. */
  href?: string
  onSelect: () => void
  autoFocus?: boolean
  cta: string
  primary?: boolean
  className?: string
}) {
  const ctaClassName = cn(
    buttonVariants({ size: "default" }),
    "mt-auto h-11 w-full text-[0.9375rem]",
    primary
      ? "bg-[#1c2740] text-white"
      : "bg-white/75 text-[#1c2740] shadow-[0_1px_2px_rgb(28_39_64/0.08)] [--btn-tint:rgb(255_255_255/0.6)]"
  )

  return (
    <div className={cn("flex flex-col gap-5 p-6", className)}>
      <div className="flex flex-col gap-1">
        <h2 className="text-base font-semibold tracking-[-0.01em]">{title}</h2>
        <p className="text-sm leading-snug text-[#1c2740]/65">{description}</p>
      </div>
      {href ? (
        <Link href={href} autoFocus={autoFocus} className={ctaClassName}>
          {cta}
        </Link>
      ) : (
        <button
          type="button"
          onClick={onSelect}
          autoFocus={autoFocus}
          className={ctaClassName}
        >
          {cta}
        </button>
      )}
    </div>
  )
}
