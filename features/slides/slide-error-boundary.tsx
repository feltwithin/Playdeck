"use client"

import { Component, type ReactNode } from "react"

import { Button } from "@/design-system"

type SlideErrorBoundaryProps = {
  children: ReactNode
  /** Remount/reset the boundary when this changes (e.g. sessionId). */
  resetKey?: string | number | null
  title?: string
  description?: string
  /** Called after the user clicks retry / after auto reset. */
  onReset?: () => void
}

type SlideErrorBoundaryState = {
  hasError: boolean
  error: Error | null
}

export class SlideErrorBoundary extends Component<
  SlideErrorBoundaryProps,
  SlideErrorBoundaryState
> {
  state: SlideErrorBoundaryState = { hasError: false, error: null }

  static getDerivedStateFromError(error: Error): SlideErrorBoundaryState {
    return { hasError: true, error }
  }

  componentDidCatch(error: Error, info: { componentStack?: string }) {
    // Keep console output for diagnostics; UI shows a friendly fallback.
    console.error("Slide view crashed", error, info.componentStack)
  }

  componentDidUpdate(prevProps: SlideErrorBoundaryProps) {
    if (
      this.state.hasError &&
      prevProps.resetKey !== this.props.resetKey
    ) {
      this.handleReset()
    }
  }

  private handleReset = () => {
    this.setState({ hasError: false, error: null })
    this.props.onReset?.()
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-svh flex-col items-center justify-center gap-4 p-6 text-center">
          <div
            role="alert"
            className="flex max-w-md flex-col items-center gap-2"
          >
            <h2 className="text-lg font-semibold">
              {this.props.title ?? "This view crashed"}
            </h2>
            <p className="text-sm text-muted-foreground">
              {this.props.description ??
                "Something went wrong rendering the slides. Your session is still live — try again."}
            </p>
            {this.state.error?.message ? (
              <p className="max-w-md break-words text-xs text-muted-foreground/80">
                {this.state.error.message}
              </p>
            ) : null}
          </div>
          <Button type="button" variant="outline" onClick={this.handleReset}>
            Try again
          </Button>
        </div>
      )
    }

    return this.props.children
  }
}
