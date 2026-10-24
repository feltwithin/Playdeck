"use client"

import { GraduationCap } from "@react-zero-ui/icon-sprite"

import {
  useJoinedClasses,
  useSavedTakeaways,
} from "@/features/takeaway/use-takeaway"
import { JoinClassDialog } from "@/features/takeaway/components/join-class-dialog"
import { SavedFolderCard } from "@/features/takeaway/components/saved-folder-card"
import { StudentClassCard } from "@/features/takeaway/components/student-class-card"
import { StudentTakeawayShell } from "@/features/takeaway/components/student-takeaway-shell"
import {
  Alert,
  AlertDescription,
  AlertTitle,
  EmptyState,
  GlassLoaderInline,
} from "@/design-system"

const GRID = "grid gap-5 sm:grid-cols-2 lg:grid-cols-3"

export function StudentClassesPageClient() {
  const classes = useJoinedClasses()
  const saved = useSavedTakeaways()

  const heading = (
    <div className="mb-8 space-y-2">
      <h1 className="font-display text-[2.5rem] leading-[1.05] font-medium tracking-[-0.02em] text-white [text-shadow:0_1px_18px_rgb(60_80_140/0.35)] sm:text-5xl">
        Your classes
      </h1>
      <p className="max-w-prose text-white/85 [text-shadow:0_1px_12px_rgb(60_80_140/0.3)]">
        TakeAway lessons from your teachers, to practise at your own pace.
      </p>
    </div>
  )

  if (classes.loading) {
    return (
      <StudentTakeawayShell>
        {heading}
        <GlassLoaderInline label="Loading your classes…" />
      </StudentTakeawayShell>
    )
  }

  return (
    <StudentTakeawayShell>
      {heading}

      {classes.error ? (
        <Alert variant="error">
          <AlertTitle>Could not load classes</AlertTitle>
          <AlertDescription>{classes.error.message}</AlertDescription>
        </Alert>
      ) : classes.data.length === 0 && saved.data.length === 0 ? (
        <EmptyState
          className="border-white/70 bg-white/30 text-[#1c2740] backdrop-blur-xl [&_p:not(:first-of-type)]:text-[#1c2740]/65"
          icon={<GraduationCap className="size-8 text-[#1c2740]/70" aria-hidden />}
          title="No classes yet"
          description="Join with a class code from your teacher to review TakeAways."
          action={
            <JoinClassDialog
              variant="default"
              triggerClassName="bg-[#1c2740] text-white [--btn-tint:oklch(1_0_0/0.12)]"
            />
          }
        />
      ) : (
        <div className={GRID}>
          {saved.data.length > 0 ? (
            <SavedFolderCard count={saved.data.length} />
          ) : null}
          {classes.data.map((klass) => (
            <StudentClassCard key={klass.id} klass={klass} />
          ))}
          <JoinClassDialog variant="tile" />
        </div>
      )}
    </StudentTakeawayShell>
  )
}
