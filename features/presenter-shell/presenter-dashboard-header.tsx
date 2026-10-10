import { cn } from "@/design-system"

import { PresenterProductSwitcher } from "./presenter-product-switcher"

type Props = {
  title: string
  /** Search field (or other controls) placed before the account menu. */
  search?: React.ReactNode
  account?: React.ReactNode
  className?: string
}

/**
 * Shared header for the presenter dashboards (Decks, TakeAway).
 *
 * Mobile: title + account on one row, switcher and search below.
 * md+: three columns so the centered switcher never overlaps the search.
 */
export function PresenterDashboardHeader({
  title,
  search,
  account,
  className,
}: Props) {
  return (
    <header
      className={cn(
        "mb-8 grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-4 gap-y-4 md:mb-10 md:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)]",
        className
      )}
    >
      <h1 className="col-start-1 row-start-1 flex h-11 items-center truncate font-display text-3xl leading-none font-bold tracking-[-0.02em] text-foreground sm:text-4xl">
        {title}
      </h1>
      <PresenterProductSwitcher className="col-span-2 row-start-2 justify-self-start md:col-span-1 md:col-start-2 md:row-start-1 md:justify-self-center" />
      <div className="contents md:col-start-3 md:row-start-1 md:flex md:min-w-0 md:items-center md:justify-end md:gap-3">
        {search ? (
          <div className="col-span-2 row-start-3 min-w-0 md:w-full md:max-w-xs">
            {search}
          </div>
        ) : null}
        {account ? (
          <div className="col-start-2 row-start-1 justify-self-end">
            {account}
          </div>
        ) : null}
      </div>
    </header>
  )
}
