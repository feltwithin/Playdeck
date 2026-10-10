import { clerkMiddleware, createRouteMatcher } from "@clerk/nextjs/server"

const isPresenterRoute = createRouteMatcher(["/presenter(.*)"])
const isPublicPresenterAuth = createRouteMatcher([
  "/presenter/sign-in(.*)",
  "/presenter/sign-up(.*)",
])
const isOnboardingRoute = createRouteMatcher(["/onboarding(.*)"])
const isAdminRoute = createRouteMatcher(["/admin(.*)"])
const isStudioRoute = createRouteMatcher(["/studio(.*)"])

export default clerkMiddleware(async (auth, req) => {
  // Auth-only protection; teacher-vs-student enforcement lives in
  // PresenterAuthGuard (client) so no Clerk JWT template change is needed.
  // Admin pages also run requireAdmin() server-side (404 unless allowed).
  // Dojo Studio 404s unless `dojo.access.whoAmI` says admin.
  if (isOnboardingRoute(req) || isAdminRoute(req) || isStudioRoute(req)) {
    await auth.protect()
    return
  }
  if (isPresenterRoute(req) && !isPublicPresenterAuth(req)) {
    await auth.protect()
  }
})

export const config = {
  matcher: [
    "/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)",
    "/(api|trpc)(.*)",
    "/__clerk/:path*",
  ],
}
