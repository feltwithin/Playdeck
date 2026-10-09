"use client"

import { useMemo } from "react"
import { GraduationCap } from "lucide-react"

import { useAuthUser } from "@/features/live/auth-provider"
import { useClass, useMemberships } from "@/features/takeaway/use-takeaway"
import { JoinClassDialog } from "@/features/takeaway/components/join-class-dialog"
import { StudentClassCard } from "@/features/takeaway/components/student-class-card"
import { StudentTakeawayShell } from "@/features/takeaway/components/student-takeaway-shell"
import {
  Alert,
  AlertDescription,
  AlertTitle,
  EmptyState,
  Skeleton,
} from "@/design-system"

const GRID = "grid gap-5 sm:grid-cols-2 lg:grid-cols-3"

function StudentJoinedClassCard({ classId }: { classId: string }) {
  const { user } = useAuthUser()
  const classState = useClass(user?.uid, classId)

  if (classState.loading) {
    return (
      <div className="space-y-3 rounded-3xl border-2 border-border bg-card p-0 pb-4">
        <Skeleton className="aspect-[5/2] w-full rounded-none" />
        <Skeleton className="mx-4 h-5 w-3/4" />
        <Skeleton className="mx-4 h-4 w-1/2" />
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

  const heading = (
    <div className="mb-8 space-y-2">
      <h1 className="text-4xl leading-tight font-extrabold tracking-[-0.03em] sm:text-5xl">
        Your classes
      </h1>
      <p className="max-w-prose text-muted-foreground">
        TakeAway lessons from your teachers, to practise at your own pace.
      </p>
    </div>
  )

  if (memberships.loading) {
    return (
      <StudentTakeawayShell>
        {heading}
        <div
          role="status"
          aria-live="polite"
          aria-label="Loading classes"
          className={GRID}
        >
          {Array.from({ length: 3 }).map((_, i) => (
            <div
              key={i}
              className="space-y-3 rounded-3xl border-2 border-border bg-card pb-4"
            >
              <Skeleton className="aspect-[5/2] w-full rounded-none" />
              <Skeleton className="mx-4 h-5 w-3/4" />
              <Skeleton className="mx-4 h-4 w-1/2" />
            </div>
          ))}
        </div>
      </StudentTakeawayShell>
    )
  }

  return (
    <StudentTakeawayShell>
      {heading}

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
        <div className={GRID}>
          {membershipClassIds.map((id) => (
            <StudentJoinedClassCard key={id} classId={id} />
          ))}
          <JoinClassDialog variant="tile" />
        </div>
      )}
    </StudentTakeawayShell>
  )
}
