import { clerkMiddleware, createRouteMatcher } from "@clerk/nextjs/server"

const isPresenterRoute = createRouteMatcher(["/presenter(.*)"])
const isPublicPresenterAuth = createRouteMatcher([
  "/presenter/sign-in(.*)",
  "/presenter/sign-up(.*)",
])
const isOnboardingRoute = createRouteMatcher(["/onboarding(.*)"])

export default clerkMiddleware(async (auth, req) => {
  // Auth-only protection; teacher-vs-student enforcement lives in
  // PresenterAuthGuard (client) so no Clerk JWT template change is needed.
  if (isOnboardingRoute(req)) {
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
