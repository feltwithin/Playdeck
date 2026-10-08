import * as React from "react"

import { cn } from "../../lib/utils"

type EmptyStateProps = React.ComponentProps<"div"> & {
  icon?: React.ReactNode
  title: string
  description?: string
  action?: React.ReactNode
}

function EmptyState({
  className,
  icon,
  title,
  description,
  action,
  children,
  ...props
}: EmptyStateProps) {
  return (
    <div
      data-slot="empty-state"
      role="status"
      aria-live="polite"
      className={cn(
        "flex flex-col items-center justify-center gap-2 rounded-3xl border-2 border-dashed border-border-strong bg-card/60 px-6 py-12 text-center",
        className
      )}
      {...props}
    >
      {icon ? (
        <div aria-hidden className="text-muted-foreground">
          {icon}
        </div>
      ) : null}
      <p className="font-heading text-base font-bold tracking-tight">
        {title}
      </p>
      {description ? (
        <p className="max-w-sm text-sm text-muted-foreground">{description}</p>
      ) : null}
      {action ? <div className="mt-2">{action}</div> : null}
      {children}
    </div>
  )
}

export { EmptyState, type EmptyStateProps }
