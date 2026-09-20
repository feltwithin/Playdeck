function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
}

/**
 * Rewrite `#import <fromSrc>` / `#image <fromSrc>` lines to `toSrc`.
 * Pure string replacement — shared by the editor UI and the live session
 * mutation that swaps a presenter-local image for an uploaded URL.
 */
export function replaceImportedSlideSource(
  markdown: string,
  fromSrc: string,
  toSrc: string
): string {
  const escapedFromSrc = escapeRegExp(fromSrc)
  const pattern = new RegExp(
    `^(\\s*#(?:import|image)\\s+)${escapedFromSrc}(\\s*)$`,
    "gim"
  )
  return markdown.replace(pattern, (_match, prefix: string, suffix: string) => {
    return `${prefix}${toSrc}${suffix}`
  })
}
