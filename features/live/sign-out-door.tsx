"use client"

import { useRouter } from "next/navigation"

import { useAuthUser } from "@/features/live/auth-provider"

/**
 * A quiet door in the corner: closed at rest, swings open on hover/focus.
 * One click signs out.
 */
export function SignOutDoor() {
  const { signOut } = useAuthUser()
  const router = useRouter()

  return (
    <button
      type="button"
      aria-label="Sign out"
      title="Sign out"
      onClick={() => {
        router.replace("/")
        void signOut()
      }}
      className="group fixed right-4 bottom-4 flex size-10 items-center justify-center rounded-full text-white/30 outline-none transition-colors duration-300 hover:text-white/80 focus-visible:text-white/80 focus-visible:ring-4 focus-visible:ring-white/40 active:scale-95"
    >
      <svg
        viewBox="0 0 30 24"
        className="h-6 w-[1.875rem] overflow-visible"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.6}
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden
      >
        {/* Frame, with the dark doorway revealed as the door opens. */}
        <path d="M5 21V4.5A1.5 1.5 0 0 1 6.5 3h11A1.5 1.5 0 0 1 19 4.5V21" />
        <path d="M3 21h18" />
        <rect
          x="5"
          y="3"
          width="14"
          height="18"
          fill="currentColor"
          stroke="none"
          className="opacity-0 transition-opacity duration-200 group-hover:opacity-25 group-focus-visible:opacity-25"
        />
        {/* The door leaf, hinged on the left edge. */}
        <g className="origin-[5px_12px] transition-transform duration-300 ease-out group-hover:[transform:scaleX(0.3)] group-focus-visible:[transform:scaleX(0.3)] motion-reduce:transition-none">
          <rect x="5" y="3" width="14" height="18" fill="currentColor" fillOpacity={0.18} />
          <circle cx="16" cy="12.5" r="0.9" fill="currentColor" stroke="none" />
        </g>
        {/* Arrow slips out of the doorway as the door opens. */}
        <g className="-translate-x-2 opacity-0 transition-[opacity,translate] duration-300 ease-out group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100 motion-reduce:transition-none">
          <path d="M14 12.5h13" />
          <path d="m23 8.5 4 4-4 4" />
        </g>
      </svg>
    </button>
  )
}
