"use client"

import { useMemo } from "react"
import { GraduationCap } from "lucide-react"

import { useAuthUser } from "@/features/live/auth-provider"
import { useClasses } from "@/features/takeaway/use-takeaway"
import { CreateClassDialog } from "@/features/takeaway/components/create-class-dialog"
import { ClassCard } from "@/features/takeaway/components/class-card"
import {
  PresenterAccountMenu,
  PresenterProductSwitcher,
} from "@/features/presenter-shell"
import {
  Alert,
  AlertDescription,
  AlertTitle,
  EmptyState,
  Skeleton,
  cn,
} from "@/design-system"

export function ClassesPageClient() {
  const { user, authError, clearAuthError } = useAuthUser()
  const classesState = useClasses(user?.uid)

  const classes = useMemo(() => {
    const items = [...classesState.data]
    items.sort(
      (a, b) =>
        new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime()
    )
    return items
  }, [classesState.data])

  if (classesState.loading) {
    return (
      <div className="mx-auto max-w-6xl px-5 py-6 md:px-8 md:py-8">
        <div
          role="status"
          aria-live="polite"
          aria-label="Loading classes"
          className="grid items-start gap-4 sm:grid-cols-2 lg:grid-cols-4"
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

  const displayName = user?.displayName?.trim() || user?.email || "Presenter"

  return (
    <div className="mx-auto max-w-6xl px-5 py-6 md:px-8 md:py-8">
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
          <PresenterProductSwitcher />
          <h1
            className={cn(
              "flex h-9 items-center font-display text-2xl leading-9 font-medium tracking-[-0.02em] text-foreground sm:text-3xl"
            )}
          >
            TakeAway
          </h1>
        </div>
        <PresenterAccountMenu displayName={displayName} />
      </div>

      {authError ? (
        <Alert variant="error" className="mb-4">
          <AlertTitle>Clerk link pending</AlertTitle>
          <AlertDescription className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <span>{authError.message}</span>
            <button
              type="button"
              className="shrink-0 text-sm font-medium underline underline-offset-2"
              onClick={clearAuthError}
            >
              Dismiss
            </button>
          </AlertDescription>
        </Alert>
      ) : null}

      {classesState.error ? (
        <Alert variant="error">
          <AlertTitle>Could not load classes</AlertTitle>
          <AlertDescription>{classesState.error.message}</AlertDescription>
        </Alert>
      ) : classes.length === 0 ? (
        <EmptyState
          icon={<GraduationCap className="size-8" aria-hidden />}
          title="No classes yet"
          description="Create a class to get a join code and publish TakeAways for your students."
          action={<CreateClassDialog variant="default" />}
        />
      ) : (
        <div className="grid items-start gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <CreateClassDialog variant="tile" />
          {classes.map((klass) => (
            <ClassCard key={klass.id} klass={klass} />
          ))}
        </div>
      )}
    </div>
  )
}
