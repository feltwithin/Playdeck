"use server"

import { clerkClient } from "@clerk/nextjs/server"
import { revalidatePath } from "next/cache"
import { headers } from "next/headers"

import { requireAdmin } from "@/lib/admin/guard"

// Mirrors STUDENT_ID_PATTERN / STUDENT_EMAIL_DOMAINS in convex/studentProfiles.ts.
const STUDENT_ID_PATTERN = /^\d{5,12}$/
// Manual mode only uses the ID as an email suffix; the real ID is claimed in-app.
const MANUAL_SUFFIX_PATTERN = /^\d{1,12}$/
const SCHOOL_DOMAIN = "student.vgu.edu.vn"

/** How the test student gets their ID: school email (auto) or typed in. */
export type StudentMode = "email" | "manual"

export type SignInLinkState =
  | { status: "idle" }
  | { status: "error"; message: string }
  | { status: "ok"; url: string; email: string; created: boolean }

const LINK_TTL_SECONDS = 10 * 60

function testStudentEmail(suffix: string, mode: StudentMode) {
  return mode === "email"
    ? `${suffix}@${SCHOOL_DOMAIN}`
    : `test-${suffix}+clerk_test@example.com`
}

async function signInLinkFor(adminUserId: string, userId: string) {
  const client = await clerkClient()
  const token = await client.actorTokens.create({
    userId,
    actor: { sub: adminUserId },
    expiresInSeconds: LINK_TTL_SECONDS,
  })
  if (!token.token) throw new Error("Clerk returned no sign-in token.")
  // Redeemed by our own /accept-link page (not Clerk's hosted URL, which
  // lands on the Account Portal) so the student ends up on /student.
  const url = new URL("/accept-link", await appOrigin())
  url.searchParams.set("__clerk_ticket", token.token)
  return url.toString()
}

async function appOrigin() {
  const h = await headers()
  const origin = h.get("origin")
  if (origin) return origin
  const host = h.get("x-forwarded-host") ?? h.get("host")
  const proto = h.get("x-forwarded-proto") ?? "https"
  return `${proto}://${host}`
}

/** Find or create a synthetic student, then mint a one-time sign-in link. */
export async function createSignInLink(
  _prev: SignInLinkState,
  form: FormData
): Promise<SignInLinkState> {
  const { userId: adminUserId } = await requireAdmin()
  const studentId = String(form.get("studentId") ?? "").trim()
  const mode: StudentMode = form.get("mode") === "manual" ? "manual" : "email"
  let suffix = studentId
  if (mode === "email") {
    if (!STUDENT_ID_PATTERN.test(studentId)) {
      return {
        status: "error",
        message: "Student ID must be 5–12 digits (needed for school-email mode).",
      }
    }
  } else if (!studentId) {
    // Blank → a fresh account every time.
    suffix = crypto.randomUUID().slice(0, 8)
  } else if (!MANUAL_SUFFIX_PATTERN.test(studentId)) {
    return { status: "error", message: "Student ID must be digits only." }
  }
  const email = testStudentEmail(suffix, mode)

  try {
    const client = await clerkClient()
    const { data: matches } = await client.users.getUserList({
      emailAddress: [email],
    })
    const exact = matches.find((u) =>
      u.emailAddresses.some((e) => e.emailAddress.toLowerCase() === email)
    )
    if (exact && !exact.privateMetadata?.["synthetic"]) {
      return {
        status: "error",
        message: `${email} belongs to a real account; not impersonating it.`,
      }
    }
    const user =
      exact ??
      (await client.users.createUser({
        emailAddress: [email],
        firstName: "Test",
        lastName: studentId || "Manual",
        skipPasswordRequirement: true,
        unsafeMetadata: { role: "student" },
        privateMetadata: { synthetic: true, createdBy: adminUserId },
      }))
    const url = await signInLinkFor(adminUserId, user.id)
    revalidatePath("/admin/students")
    return { status: "ok", url, email, created: !exact }
  } catch (error) {
    return { status: "error", message: clerkErrorMessage(error) }
  }
}

export type TestStudent = {
  userId: string
  email: string
  createdAt: number
  lastSignInAt: number | null
}

export async function listTestStudents(): Promise<TestStudent[]> {
  await requireAdmin()
  const client = await clerkClient()
  const { data } = await client.users.getUserList({
    limit: 200,
    orderBy: "-created_at",
  })
  return data
    .filter((u) => u.privateMetadata?.["synthetic"] === true)
    .map((u) => ({
      userId: u.id,
      email: u.primaryEmailAddress?.emailAddress ?? "(no email)",
      createdAt: u.createdAt,
      lastSignInAt: u.lastSignInAt,
    }))
}

/** Fresh link for an existing synthetic student. */
export async function relinkTestStudent(
  userId: string
): Promise<SignInLinkState> {
  const { userId: adminUserId } = await requireAdmin()
  try {
    const client = await clerkClient()
    const user = await client.users.getUser(userId)
    if (user.privateMetadata?.["synthetic"] !== true) {
      return { status: "error", message: "Not a test student." }
    }
    const url = await signInLinkFor(adminUserId, userId)
    const email = user.primaryEmailAddress?.emailAddress ?? userId
    return { status: "ok", url, email, created: false }
  } catch (error) {
    return { status: "error", message: clerkErrorMessage(error) }
  }
}

export async function deleteTestStudent(userId: string): Promise<void> {
  await requireAdmin()
  const client = await clerkClient()
  const user = await client.users.getUser(userId)
  if (user.privateMetadata?.["synthetic"] !== true) {
    throw new Error("Refusing to delete a non-test account.")
  }
  await client.users.deleteUser(userId)
  revalidatePath("/admin/students")
}

function clerkErrorMessage(error: unknown): string {
  const errors = (
    error as { errors?: { longMessage?: string; message?: string }[] }
  )?.errors
  const first = errors?.[0]
  if (first)
    return first.longMessage ?? first.message ?? "Clerk request failed."
  return error instanceof Error ? error.message : "Something went wrong."
}
