import { PatternCover } from "@/design-system"

/** A class's coloured, patterned cover. Decorative. */
export function ClassCover({
  classId,
  className,
  children,
}: {
  classId: string
  className?: string
  children?: React.ReactNode
}) {
  return (
    <PatternCover seed={classId} className={className}>
      {children}
    </PatternCover>
  )
}
