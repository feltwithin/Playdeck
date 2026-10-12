"use client"

import { useActionState, useState, useTransition } from "react"

import type { ClassDoc } from "@/features/takeaway/types"
import { useClasses } from "@/features/takeaway/use-takeaway"
import {
  Alert,
  AlertDescription,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  Input,
  toast,
} from "@/design-system"
import {
  createSignInLink,
  deleteTestStudent,
  relinkTestStudent,
  type SignInLinkState,
  type StudentMode,
  type TestStudent,
} from "./actions"

const IDLE: SignInLinkState = { status: "idle" }

export function AdminStudentsPanel({ students }: { students: TestStudent[] }) {
  const [formState, formAction, pending] = useActionState(
    createSignInLink,
    IDLE
  )
  // Controlled so React's post-action form reset doesn't clear them.
  const [mode, setMode] = useState<StudentMode>("email")
  const [studentId, setStudentId] = useState("")
  const [rowState, setRowState] = useState<SignInLinkState>(IDLE)
  const [rowPending, startRow] = useTransition()
  const shown = rowState.status !== "idle" ? rowState : formState

  return (
    <div className="flex flex-col gap-6">
      <Card>
        <CardHeader>
          <CardTitle>Sign in as a student ID</CardTitle>
          <CardDescription>
            Creates the test account on first use. The link works once and
            expires in 10 minutes.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form
            action={(form) => {
              setRowState(IDLE)
              formAction(form)
            }}
            className="flex flex-col gap-4"
          >
            <Input
              name="studentId"
              inputMode="numeric"
              placeholder={
                mode === "email"
                  ? "10425072"
                  : "Optional — leave blank for a new account"
              }
              required={mode === "email"}
              aria-label="Student ID"
              value={studentId}
              onChange={(e) => setStudentId(e.target.value)}
            />
            <fieldset className="flex flex-col gap-2 text-sm">
              <label className="flex items-start gap-2">
                <input
                  type="radio"
                  name="mode"
                  value="email"
                  checked={mode === "email"}
                  onChange={() => setMode("email")}
                />
                <span>
                  School email <code>{"<id>@student.vgu.edu.vn"}</code> — ID is
                  linked automatically
                </span>
              </label>
              <label className="flex items-start gap-2">
                <input
                  type="radio"
                  name="mode"
                  value="manual"
                  checked={mode === "manual"}
                  onChange={() => setMode("manual")}
                />
                <span>
                  Other email — the student types their ID in the app (tests
                  manual claim). ID above is optional.
                </span>
              </label>
            </fieldset>
            <Button type="submit" pending={pending} className="self-start">
              {pending ? "Creating link…" : "Get sign-in link"}
            </Button>
          </form>
        </CardContent>
      </Card>

      <LinkResult state={shown} />

      <Card>
        <CardHeader>
          <CardTitle>Test students</CardTitle>
          <CardDescription>
            Accounts created here. Deleting one removes the Clerk user; its
            student profile row stays in the dev Convex deployment.
          </CardDescription>
        </CardHeader>
        <CardContent>
          {students.length === 0 ? (
            <p className="text-sm text-muted-foreground">None yet.</p>
          ) : (
            <ul className="flex flex-col divide-y divide-border">
              {students.map((s) => (
                <li
                  key={s.userId}
                  className="flex flex-wrap items-center justify-between gap-2 py-2.5"
                >
                  <span className="font-mono text-sm break-all">{s.email}</span>
                  <span className="flex gap-2">
                    <Button
                      size="sm"
                      variant="outline"
                      disabled={rowPending}
                      onClick={() =>
                        startRow(async () =>
                          setRowState(await relinkTestStudent(s.userId))
                        )
                      }
                    >
                      Sign-in link
                    </Button>
                    <Button
                      size="sm"
                      variant="ghost"
                      disabled={rowPending}
                      onClick={() => {
                        if (!confirm(`Delete ${s.email}?`)) return
                        startRow(async () => {
                          await deleteTestStudent(s.userId)
                          setRowState(IDLE)
                          toast.success(`Deleted ${s.email}`)
                        })
                      }}
                    >
                      Delete
                    </Button>
                  </span>
                </li>
              ))}
            </ul>
          )}
        </CardContent>
      </Card>

      <ClassCodes />
    </div>
  )
}

function LinkResult({ state }: { state: SignInLinkState }) {
  if (state.status === "idle") return null
  if (state.status === "error") {
    return (
      <Alert variant="error">
        <AlertDescription>{state.message}</AlertDescription>
      </Alert>
    )
  }
  return (
    <Alert>
      <AlertDescription className="flex flex-col gap-3">
        <span>
          {state.created ? "Created" : "Link for"}{" "}
          <strong>{state.email}</strong>. Open in an incognito window.
        </span>
        <code className="rounded-sm bg-muted px-2 py-1.5 text-xs break-all">
          {state.url}
        </code>
        <Button
          size="sm"
          className="self-start"
          onClick={async () => {
            await navigator.clipboard.writeText(state.url)
            toast.success("Link copied")
          }}
        >
          Copy link
        </Button>
      </AlertDescription>
    </Alert>
  )
}

/** Your classes' join codes, read with your own teacher session. */
function ClassCodes() {
  const { data: classes } = useClasses()
  return (
    <Card>
      <CardHeader>
        <CardTitle>Your class codes</CardTitle>
        <CardDescription>
          The test student joins through the normal join flow.
        </CardDescription>
      </CardHeader>
      <CardContent>
        {classes.length === 0 ? (
          <p className="text-sm text-muted-foreground">No classes.</p>
        ) : (
          <ul className="flex flex-col gap-1.5 text-sm">
            {classes.map((c: ClassDoc) => (
              <li key={c.id} className="flex justify-between gap-4">
                <span>{c.name}</span>
                <code className="font-mono">{c.joinCode}</code>
              </li>
            ))}
          </ul>
        )}
      </CardContent>
    </Card>
  )
}
