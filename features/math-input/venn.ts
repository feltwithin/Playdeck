/**
 * The shade-the-Venn-diagram exercise: two or three overlapping sets in a
 * universe box, and the student taps regions to shade a set expression such
 * as A ∩ B′.
 *
 * Authoring (inside an input item, in place of the usual inputs):
 *
 *   **Venn:** A, B, C
 *   **Answer:** A \cap B'
 *
 * The `**Answer:**` is a set expression over the declared sets. Accepted
 * spellings: `\cap` `∩` `&` (intersection), `\cup` `∪` `|` (union),
 * `\setminus` `-` (difference), a trailing `'` `′` `^c` `^\prime` (complement)
 * or a leading `~` `!` `\neg`, and parentheses. Complement binds tighter than
 * intersection, which binds tighter than union.
 *
 * A region is named by its membership string, one digit per set in the
 * declared order: with sets A, B the region "10" is inside A only and "00" is
 * outside both. The answer travels through the typed-answer pipeline as one
 * expression whose text is the canonical encoding below.
 */

export type VennSpec = {
  /** The set names, in order; two or three single capital letters. */
  sets: string[]
}

export const VENN_PREFIX = "venn:"

export function isVennLatex(latex: string): boolean {
  return latex.startsWith(VENN_PREFIX)
}

/** Every region id of a diagram, e.g. 11 10 01 00 for two sets. */
export function vennRegions(spec: VennSpec): string[] {
  const n = spec.sets.length
  return Array.from({ length: 2 ** n }, (_, i) =>
    (2 ** n - 1 - i).toString(2).padStart(n, "0")
  )
}

// ---- geometry --------------------------------------------------------------

export type VennCircle = { cx: number; cy: number; r: number }

export type VennLayout = {
  /** The viewBox is `0 0 w h`; the whole box is the universe. */
  w: number
  h: number
  circles: VennCircle[]
  /** Where each set's name sits, outside its circle. */
  labels: [number, number][]
}

/** Circle centres for two or three sets inside the universe box. */
export function vennLayout(spec: VennSpec): VennLayout {
  if (spec.sets.length === 2) {
    return {
      w: 400,
      h: 230,
      circles: [
        { cx: 150, cy: 115, r: 76 },
        { cx: 250, cy: 115, r: 76 },
      ],
      labels: [
        [80, 46],
        [320, 46],
      ],
    }
  }
  return {
    w: 400,
    h: 300,
    circles: [
      { cx: 158, cy: 110, r: 70 },
      { cx: 242, cy: 110, r: 70 },
      { cx: 200, cy: 184, r: 70 },
    ],
    labels: [
      [82, 46],
      [318, 46],
      [298, 268],
    ],
  }
}

/** The region id under a point in viewBox units, e.g. "10" inside A only. */
export function vennRegionAt(spec: VennSpec, x: number, y: number): string {
  return vennLayout(spec)
    .circles.map((c) => (Math.hypot(x - c.cx, y - c.cy) < c.r ? "1" : "0"))
    .join("")
}

/** The canonical text of a set of regions: sorted, comma-separated. */
export function encodeVenn(regions: Iterable<string>): string {
  return VENN_PREFIX + [...new Set(regions)].sort().join(",")
}

/** Inverse of `encodeVenn`; null when the text isn't a Venn answer. */
export function decodeVenn(latex: string): string[] | null {
  if (!isVennLatex(latex)) return null
  const body = latex.slice(VENN_PREFIX.length)
  return body === "" ? [] : body.split(",")
}

/** Parse the `**Venn:**` line, e.g. `A, B, C`. */
export function parseVennSpec(
  raw: string
): { ok: true; spec: VennSpec } | { ok: false; reason: string } {
  const usage = "**Venn:** lists the sets, like `A, B` or `A, B, C`."
  const sets = raw.split(/[\s,]+/).filter(Boolean)
  if (sets.length < 2 || sets.length > 3 || sets.some((s) => !/^[A-Z]$/.test(s))) {
    return { ok: false, reason: usage }
  }
  if (new Set(sets).size !== sets.length) return { ok: false, reason: "**Venn:** repeats a set." }
  return { ok: true, spec: { sets } }
}

// ---- set expressions -------------------------------------------------------

type Token = "(" | ")" | "∩" | "∪" | "∖" | "′" | "¬" | { set: string }

function tokenize(spec: VennSpec, raw: string): Token[] | string {
  const tokens: Token[] = []
  let s = raw.replace(/\$/g, "").trim()
  // Longest spellings first.
  const words: [RegExp, Token][] = [
    [/^\\(?:cap|bigcap)\b/, "∩"],
    [/^\\(?:cup|bigcup)\b/, "∪"],
    [/^\\setminus\b/, "∖"],
    [/^\\(?:neg|lnot)\b/, "¬"],
    [/^\^\s*\{?\s*(?:c|\\prime|\\complement|′|')\s*\}?/, "′"],
    [/^\\prime\b/, "′"],
    [/^[∩&]/, "∩"],
    [/^[∪|]/, "∪"],
    [/^[-∖\\]/, "∖"],
    [/^['′]/, "′"],
    [/^[~!¬]/, "¬"],
    [/^\(/, "("],
    [/^\)/, ")"],
  ]
  while (s.length > 0) {
    if (/^\s/.test(s)) {
      s = s.trimStart()
      continue
    }
    if (/^\\[,;: ]/.test(s) || /^[{}]/.test(s)) {
      s = s.slice(s.startsWith("\\") ? 2 : 1)
      continue
    }
    const hit = words.find(([re]) => re.test(s))
    if (hit) {
      tokens.push(hit[1])
      s = s.slice(hit[0].exec(s)![0].length)
      continue
    }
    const name = /^[A-Z]/.exec(s)
    if (name) {
      if (!spec.sets.includes(name[0])) return `${name[0]} isn't one of the sets (${spec.sets.join(", ")}).`
      tokens.push({ set: name[0] })
      s = s.slice(1)
      continue
    }
    return `Can't read "${s.slice(0, 12)}" in the set expression.`
  }
  return tokens
}

/** The regions an expression covers, or an error message. */
export function evaluateVennExpression(
  spec: VennSpec,
  raw: string
): { ok: true; regions: string[] } | { ok: false; reason: string } {
  const tokens = tokenize(spec, raw)
  if (typeof tokens === "string") return { ok: false, reason: tokens }
  const all = new Set(vennRegions(spec))
  let pos = 0
  let fail: string | null = null
  const err = (msg: string) => {
    fail ??= msg
    return new Set<string>()
  }
  const peek = () => tokens[pos]

  const inSet = (name: string) =>
    new Set([...all].filter((r) => r[spec.sets.indexOf(name)] === "1"))
  const complement = (a: Set<string>) => new Set([...all].filter((r) => !a.has(r)))

  function primary(): Set<string> {
    const t = tokens[pos++]
    if (t === undefined) return err("The set expression ends too early.")
    if (t === "¬") return complement(primary())
    if (t === "(") {
      const inner = union()
      if (peek() !== ")") return err("A bracket in the set expression never closes.")
      pos++
      return inner
    }
    if (typeof t === "object") return inSet(t.set)
    return err("The set expression has an operator where a set should be.")
  }
  function postfix(): Set<string> {
    let a = primary()
    while (peek() === "′") {
      pos++
      a = complement(a)
    }
    return a
  }
  function intersection(): Set<string> {
    let a = postfix()
    while (peek() === "∩" || peek() === "∖") {
      const op = tokens[pos++]
      const b = postfix()
      a = op === "∩" ? new Set([...a].filter((r) => b.has(r))) : new Set([...a].filter((r) => !b.has(r)))
    }
    return a
  }
  function union(): Set<string> {
    let a = intersection()
    while (peek() === "∪") {
      pos++
      const b = intersection()
      a = new Set([...a, ...b])
    }
    return a
  }

  const result = union()
  if (fail) return { ok: false, reason: fail }
  if (pos < tokens.length) return { ok: false, reason: "The set expression has something left over at the end." }
  return { ok: true, regions: [...result] }
}

/** Parse the authored answer (a set expression) into the canonical encoding. */
export function parseVennAnswer(
  spec: VennSpec,
  raw: string
): { ok: true; latex: string } | { ok: false; reason: string } {
  const r = evaluateVennExpression(spec, raw)
  if (!r.ok) return r
  if (r.regions.length === 0) return { ok: false, reason: "The set expression covers no region." }
  return { ok: true, latex: encodeVenn(r.regions) }
}

/** Correct when exactly the expected regions are shaded. */
export function gradeVenn(expected: string, response: string): boolean {
  const want = decodeVenn(expected)
  const got = decodeVenn(response)
  if (!want || !got || want.length !== got.length) return false
  const a = [...want].sort()
  const b = [...got].sort()
  return a.every((r, i) => r === b[i])
}

/** A short LaTeX name for one region: "A\cap B'" , or "(A\cup B)'" for outside all. */
function regionName(spec: VennSpec, id: string): string {
  const inside = spec.sets.filter((_, i) => id[i] === "1")
  const outside = spec.sets.filter((_, i) => id[i] === "0")
  if (inside.length === 0) return `(${outside.join("\\cup ")})'`
  return [...inside, ...outside.map((s) => `${s}'`)].join("\\cap ")
}

/** A readable LaTeX line for the shaded regions (the correct answer or the student's). */
export function vennAnswerToLatex(spec: VennSpec, latex: string): string {
  const regions = decodeVenn(latex)
  if (!regions) return "\\text{(nothing shaded)}"
  if (regions.length === 0) return "\\text{(nothing shaded)}"
  const sorted = [...regions].sort().reverse()
  return `\\text{Shaded: }` + sorted.map((id) => regionName(spec, id)).join(",\\ ")
}
