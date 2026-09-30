import type { Metadata } from "next"

import { requireAdmin } from "@/lib/admin/guard"
import { listTestStudents } from "./actions"
import { AdminStudentsPanel } from "./admin-students-panel"

export const dynamic = "force-dynamic"

export const metadata: Metadata = {
  title: "Admin · Test students",
  robots: { index: false, follow: false },
}

export default async function AdminStudentsPage() {
  await requireAdmin()
  const students = await listTestStudents()
  return (
    <div className="mx-auto flex min-h-svh w-full max-w-3xl flex-col gap-8 px-6 py-12">
      <header className="flex flex-col gap-1.5">
        <h1 className="font-display text-3xl font-medium tracking-tight">
          Test students
        </h1>
        <p className="text-sm text-muted-foreground">
          Dev-only. Links sign you in as a real Clerk test user via
          impersonation — open them in an incognito window so your teacher
          session stays put.
        </p>
      </header>
      <AdminStudentsPanel students={students} />
    </div>
  )
}
