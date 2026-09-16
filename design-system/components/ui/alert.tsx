import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { AlertCircle, CheckCircle2, Info, TriangleAlert } from "lucide-react"

import { cn } from "../../lib/utils"

const alertVariants = cva(
  "relative grid w-full gap-1 rounded-md border px-4 py-3 text-sm [&>svg]:absolute [&>svg]:top-3.5 [&>svg]:left-4 [&>svg]:size-4 [&>svg+div]:translate-y-[-3px] [&>svg~*]:pl-7",
  {
    variants: {
      variant: {
        info: "border-border bg-card text-card-foreground",
        success:
          "border-emerald-500/40 bg-emerald-500/10 text-foreground dark:border-emerald-400/30",
        warning:
          "border-amber-500/40 bg-amber-500/10 text-foreground dark:border-amber-400/30",
        error:
          "border-destructive/40 bg-destructive/10 text-foreground dark:border-destructive/30",
      },
    },
    defaultVariants: {
      variant: "info",
    },
  }
)

const alertIcons = {
  info: Info,
  success: CheckCircle2,
  warning: TriangleAlert,
  error: AlertCircle,
} as const

function Alert({
  className,
  variant = "info",
  ...props
}: React.ComponentProps<"div"> & VariantProps<typeof alertVariants>) {
  const Icon = alertIcons[variant ?? "info"]
  return (
    <div
      data-slot="alert"
      role="alert"
      aria-live={variant === "error" ? "assertive" : "polite"}
      className={cn(alertVariants({ variant }), className)}
      {...props}
    >
      <Icon aria-hidden />
      {props.children}
    </div>
  )
}

function AlertTitle({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="alert-title"
      className={cn("font-medium tracking-tight", className)}
      {...props}
    />
  )
}

function AlertDescription({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="alert-description"
      className={cn("text-sm text-muted-foreground", className)}
      {...props}
    />
  )
}

export { Alert, AlertTitle, AlertDescription, alertVariants }
