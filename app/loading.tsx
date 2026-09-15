export default function Loading() {
  return (
    <div
      role="status"
      aria-live="polite"
      aria-label="Loading"
      className="flex min-h-svh items-center justify-center px-6"
    >
      <div className="flex flex-col items-center gap-3">
        <div
          aria-hidden
          className="h-8 w-8 animate-spin rounded-full border-2 border-border border-t-foreground"
        />
        <p className="text-sm text-muted-foreground">Loading…</p>
      </div>
    </div>
  )
}
