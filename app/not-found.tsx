import Link from "next/link"

export default function NotFound() {
  return (
    <div className="flex min-h-svh flex-col items-center justify-center gap-4 px-6 text-center">
      <h2 className="text-lg font-semibold">Not found</h2>
      <p className="max-w-md text-sm text-muted-foreground">
        The page you are looking for does not exist or you do not have access
        to it.
      </p>
      <Link
        href="/"
        className="rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:opacity-90"
      >
        Go home
      </Link>
    </div>
  )
}
