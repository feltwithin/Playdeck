/**
 * The fill-in-the-tree exercise: a probability (or outcome) tree whose
 * branch and node labels contain blanks the student types into.
 *
 * Authoring (inside an input item, in place of the usual inputs):
 *
 *   **Tree:** \text{Chip}
 *   - 0.3 => A
 *     - \blank{0.9} => A \cap B = \blank{0.27}
 *     - 0.1 => A \cap B'
 *   - \blank{0.7} => A'
 *     - 0.2 => A' \cap B
 *     - 0.8 => A' \cap B'
 *
 * Each line is `- branch label => node label`, nested by indenting two
 * spaces per level. The text after `**Tree:**` (or a first line that isn't a
 * branch) labels the root; without it the root is a dot. Labels are LaTeX with
 * `\blank{answer}` for a blank (alternates `\blank{a|b}`). The blanks become
 * the fields of the item, numbered in reading order, and are graded in place
 * like a template. The stored tree keeps `\blank{0}`, `\blank{1}`… in place.
 */

export type TreeNode = {
  /** Index of the parent node in `nodes`, or -1 for a child of the root. */
  parent: number
  /** Label on the branch leading to this node (a probability, usually). */
  edge: string
  /** Label on the node itself (an event or an outcome); may be empty. */
  node: string
}

export type TreeSpec = {
  /** Label on the root (what the tree starts from); a dot when absent. */
  root?: string
  nodes: TreeNode[]
}

export const MAX_TREE_NODES = 24
export const MAX_TREE_DEPTH = 4

const LINE_RE = /^(\s*)-\s+(.*?)\s*=>\s*(.*?)\s*$/

/** The depth (0 = child of the root) of every node. */
export function treeDepths(spec: TreeSpec): number[] {
  const depths: number[] = []
  for (const n of spec.nodes) depths.push(n.parent < 0 ? 0 : depths[n.parent] + 1)
  return depths
}

export type TreeLayout = {
  /** One row per leaf. */
  rows: number
  /** Columns of nodes (the deepest depth + 1). */
  levels: number
  depths: number[]
  /** The leaf rows each node spans, first and last inclusive. */
  spans: [number, number][]
  /** Children of each node, and of the root. */
  children: number[][]
  rootChildren: number[]
}

/**
 * Where each node sits in a left-to-right tree: its column is its depth, and
 * it is centred on the rows of the leaves below it (contiguous, as the nodes
 * are in reading order).
 */
export function treeLayout(spec: TreeSpec): TreeLayout {
  const depths = treeDepths(spec)
  const children = spec.nodes.map(() => [] as number[])
  const rootChildren: number[] = []
  spec.nodes.forEach((n, i) => (n.parent < 0 ? rootChildren : children[n.parent]).push(i))
  const spans: [number, number][] = spec.nodes.map(() => [0, 0])
  let row = 0
  const place = (i: number): [number, number] => {
    if (children[i].length === 0) {
      spans[i] = [row, row]
      row++
    } else {
      const parts = children[i].map(place)
      spans[i] = [parts[0][0], parts[parts.length - 1][1]]
    }
    return spans[i]
  }
  rootChildren.forEach(place)
  return { rows: row, levels: Math.max(0, ...depths) + 1, depths, spans, children, rootChildren }
}

/** The middle of a span of rows, in row units from the top. */
export function spanMiddle([first, last]: [number, number]): number {
  return (first + last + 1) / 2
}

/**
 * Parse the `**Tree:**` body into nodes whose labels still hold the authored
 * `\blank{…}` text (the caller numbers the blanks).
 */
export function parseTreeSpec(
  raw: string
): { ok: true; root?: string; nodes: TreeNode[] } | { ok: false; reason: string } {
  const usage = "**Tree:** lists branches as `- branch label => node label`, indented two spaces per level."
  const nodes: TreeNode[] = []
  let root: string | undefined
  // Index of the last node seen at each depth.
  const last: number[] = []
  for (const line of raw.split("\n")) {
    if (line.trim() === "") continue
    // A first line that isn't a branch labels the root.
    if (nodes.length === 0 && root == null && !/^\s*-\s/.test(line)) {
      root = line.trim()
      if (root.includes("\\blank")) return { ok: false, reason: "**Tree:** the root label can't hold a \\blank." }
      continue
    }
    const m = LINE_RE.exec(line)
    if (!m) return { ok: false, reason: usage }
    const indent = m[1].replace(/\t/g, "  ").length
    if (indent % 2 !== 0) return { ok: false, reason: "**Tree:** indents by two spaces per level." }
    const depth = indent / 2
    if (depth > last.length) return { ok: false, reason: "**Tree:** a branch is indented more than one level below the one above it." }
    if (depth >= MAX_TREE_DEPTH) return { ok: false, reason: `**Tree:** at most ${MAX_TREE_DEPTH} levels.` }
    if (!m[2]) return { ok: false, reason: "**Tree:** every branch needs a label before `=>`." }
    last.length = depth
    nodes.push({ parent: depth === 0 ? -1 : last[depth - 1], edge: m[2], node: m[3] })
    last[depth] = nodes.length - 1
  }
  if (nodes.length === 0) return { ok: false, reason: usage }
  if (nodes.length > MAX_TREE_NODES) return { ok: false, reason: `**Tree:** at most ${MAX_TREE_NODES} branches.` }
  return { ok: true, ...(root ? { root } : {}), nodes }
}

/** A readable LaTeX outline of a tree with its blanks filled by `fill(i)`. */
export function treeToLatex(spec: TreeSpec, fillLabel: (label: string) => string): string {
  const depths = treeDepths(spec)
  const rows = spec.nodes.map((n, i) => {
    const edge = fillLabel(n.edge)
    const node = n.node ? fillLabel(n.node) : ""
    return `${"\\quad ".repeat(depths[i] + (spec.root ? 1 : 0))}${edge}${node ? `\\ \\to\\ ${node}` : ""}`
  })
  if (spec.root) rows.unshift(spec.root)
  return `\\begin{array}{l}${rows.join("\\\\")}\\end{array}`
}
