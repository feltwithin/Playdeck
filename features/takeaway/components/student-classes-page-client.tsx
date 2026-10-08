"use client"

import { useMemo } from "react"
import Link from "next/link"
import { ArrowLeft, GraduationCap } from "lucide-react"

import { useAuthUser } from "@/features/live/auth-provider"
import { useClass, useMemberships } from "@/features/takeaway/use-takeaway"
import { JoinClassDialog } from "@/features/takeaway/components/join-class-dialog"
import { StudentClassCard } from "@/features/takeaway/components/student-class-card"
import {
  Alert,
  AlertDescription,
  AlertTitle,
  EmptyState,
  Skeleton,
  cn,
} from "@/design-system"

function StudentJoinedClassCard({ classId }: { classId: string }) {
  const { user } = useAuthUser()
  const classState = useClass(user?.uid, classId)

  if (classState.loading) {
    return (
      <div className="space-y-2">
        <Skeleton className="aspect-4/3 w-full" />
        <Skeleton className="h-4 w-3/4" />
        <Skeleton className="h-3 w-1/2" />
      </div>
    )
  }

  if (!classState.data) return null
  return <StudentClassCard klass={classState.data} />
}

export function StudentClassesPageClient() {
  const { user } = useAuthUser()
  const memberships = useMemberships(user?.uid)

  const membershipClassIds = useMemo(() => {
    const items = [...memberships.data]
    items.sort(
      (a, b) => new Date(b.joinedAt).getTime() - new Date(a.joinedAt).getTime()
    )
    const seen = new Set<string>()
    const ids: string[] = []
    for (const m of items) {
      if (seen.has(m.classId)) continue
      seen.add(m.classId)
      ids.push(m.classId)
    }
    return ids
  }, [memberships.data])

  if (memberships.loading) {
    return (
      <div className="mx-auto max-w-6xl px-5 py-6 md:px-8 md:py-8">
        <div
          role="status"
          aria-live="polite"
          aria-label="Loading classes"
          className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-4"
        >
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className="space-y-2">
              <Skeleton className="aspect-4/3 w-full" />
              <Skeleton className="h-4 w-3/4" />
              <Skeleton className="h-3 w-1/2" />
            </div>
          ))}
        </div>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-6xl px-5 py-6 md:px-8 md:py-8">
      <div className="mb-8 space-y-2">
        <Link
          href="/join"
          className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="size-3.5" aria-hidden />
          Join
        </Link>
        <h1
          className={cn(
            "font-display text-2xl leading-none font-medium tracking-[-0.02em] text-foreground sm:text-3xl"
          )}
        >
          TakeAway
        </h1>
      </div>

      {memberships.error ? (
        <Alert variant="error">
          <AlertTitle>Could not load classes</AlertTitle>
          <AlertDescription>{memberships.error.message}</AlertDescription>
        </Alert>
      ) : membershipClassIds.length === 0 ? (
        <EmptyState
          icon={<GraduationCap className="size-8" aria-hidden />}
          title="No classes yet"
          description="Join with a class code from your teacher to review TakeAways."
          action={<JoinClassDialog variant="default" />}
        />
      ) : (
        <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-4">
          <JoinClassDialog variant="tile" />
          {membershipClassIds.map((id) => (
            <StudentJoinedClassCard key={id} classId={id} />
          ))}
        </div>
      )}
    </div>
  )
}
