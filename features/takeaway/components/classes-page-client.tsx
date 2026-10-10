"use client"

import { useMemo } from "react"
import { GraduationCap } from "@react-zero-ui/icon-sprite"

import { useAuthUser } from "@/features/live/auth-provider"
import { useClasses } from "@/features/takeaway/use-takeaway"
import { CreateClassDialog } from "@/features/takeaway/components/create-class-dialog"
import { ClassCard } from "@/features/takeaway/components/class-card"
import {
  PresenterAccountMenu,
  DASHBOARD_GRID_CLASS,
  PresenterDashboardHeader,
  PresenterDashboardPage,
} from "@/features/presenter-shell"
import {
  Alert,
  AlertDescription,
  AlertTitle,
  EmptyState,
  Skeleton,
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

  const displayName = user?.displayName?.trim() || user?.email || "Presenter"
  const header = (
    <PresenterDashboardHeader
      title="TakeAway"
      account={<PresenterAccountMenu displayName={displayName} />}
    />
  )

  if (classesState.loading) {
    return (
      <PresenterDashboardPage>
        {header}
        <div
          role="status"
          aria-live="polite"
          aria-label="Loading classes"
          className={DASHBOARD_GRID_CLASS}
        >
          {Array.from({ length: 8 }).map((_, i) => (
            <div
              key={i}
              className="overflow-hidden rounded-3xl border-2 border-border bg-card"
            >
              <Skeleton className="aspect-[5/2] w-full rounded-none" />
              <div className="space-y-2 p-4">
                <Skeleton className="h-4 w-3/4" />
                <Skeleton className="h-3 w-1/2" />
              </div>
            </div>
          ))}
        </div>
      </PresenterDashboardPage>
    )
  }

  return (
    <PresenterDashboardPage>
      {header}

      {authError ? (
        <Alert variant="error" className="mb-6">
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
        <div className={DASHBOARD_GRID_CLASS}>
          <CreateClassDialog variant="tile" />
          {classes.map((klass) => (
            <ClassCard key={klass.id} klass={klass} />
          ))}
        </div>
      )}
    </PresenterDashboardPage>
  )
}
