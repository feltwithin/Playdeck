/**
 * Boolean logic exercises: type a Boolean expression, fill in a truth table,
 * fill in a K-map, or loop the groups of a K-map.
 *
 * Authoring (inside an input item, in place of the usual inputs):
 *
 *   **Logic:** A, B, C, D minimal sop      type an expression (graded by truth table;
 *   **Answer:** A'B + CD                   `minimal sop|pos` also wants a minimal form)
 *
 *   **TruthTable:** x, y, z -> A, B, C     tap the output cells (one **Answer:** per output,
 *   **Answer:** A = m(2,3,4,5)             as `m(…) d(…)`, `M(…)` or an expression)
 *
 *   **KMap:** A, B, C, D                   tap the cells; `rows=CD cols=AB` sets the layout,
 *   **Answer:** m(3,7,11) d(2)             `dontcare` lets the student enter X
 *
 *   **KMap:** A, B, C, D group             loop the 1s (`group pos`: the 0s) of the given
 *   **Answer:** m(2,8,10,15) d(0,1,3,7)    function; graded as a minimal cover
 *
 * A function travels as its truth table: one character per input row (`0`,
 * `1` or `x` for don't care), row i being the inputs that spell i in binary
 * with the first variable as the most significant bit.
 */

export type LogicMode = "expr" | "table" | "kmap" | "group"

export type LogicSpec = {
  mode: LogicMode
  /** The input variables, most significant first; 2–4 single letters. */
  vars: string[]
  /** The output names of a truth table, in column order. */
  outputs?: string[]
  /** K-map layout: the variables down the side and across the top. */
  rows?: string[]
  cols?: string[]
  /** The student may enter X (table and K-map fill). */
  dontcare?: boolean
  /** Expression: must be a minimal SOP/POS. Group: loop the 1s (sop) or the 0s (pos). */
  minimal?: "sop" | "pos"
}

export const LOGIC_PREFIX = "logic:"
const TYPED = "="
const LOOPS = "loops:"

export function isLogicLatex(latex: string): boolean {
  return latex.startsWith(LOGIC_PREFIX)
}

type Result<T> = { ok: true; value: T } | { ok: false; reason: string }
const fail = (reason: string): { ok: false; reason: string } => ({ ok: false, reason })

// ---- expressions -------------------------------------------------------------

export type LogicNode =
  | { op: "var"; name: string }
  | { op: "const"; value: 0 | 1 }
  | { op: "not"; arg: LogicNode }
  | { op: "and" | "or" | "xor" | "xnor"; args: LogicNode[] }

type Token = "(" | ")" | "+" | "·" | "⊕" | "⊙" | "'" | "¬" | { overline: string } | { name: string } | { value: 0 | 1 }

/** Read the argument of `\overline{…}` / `\bar{…}` / `\bar X`; returns [body, rest]. */
function bracedArg(s: string): [string, string] | null {
  s = s.trimStart()
  if (!s.startsWith("{")) return s ? [s[0], s.slice(1)] : null
  let depth = 0
  for (let i = 0; i < s.length; i++) {
    if (s[i] === "{") depth++
    else if (s[i] === "}" && --depth === 0) return [s.slice(1, i), s.slice(i + 1)]
  }
  return null
}

function tokenize(raw: string): Token[] | string {
  const tokens: Token[] = []
  let s = raw.replace(/\$/g, "").trim()
  const words: [RegExp, Token][] = [
    [/^\\(?:cdot|land|wedge)(?![a-zA-Z])/, "·"],
    [/^\\(?:lor|vee)(?![a-zA-Z])/, "+"],
    [/^\\oplus(?![a-zA-Z])/, "⊕"],
    [/^\\odot(?![a-zA-Z])/, "⊙"],
    [/^\\(?:neg|lnot)(?![a-zA-Z])/, "¬"],
    [/^\\prime(?![a-zA-Z])/, "'"],
    [/^\^\s*\{?\s*(?:\\prime|'|′)\s*\}?/, "'"],
    [/^[·*.∧&]/, "·"],
    [/^[+∨|]/, "+"],
    [/^[⊕^]/, "⊕"],
    [/^⊙/, "⊙"],
    [/^['′’]/, "'"],
    [/^[~!¬]/, "¬"],
    [/^[([]/, "("],
    [/^[)\]]/, ")"],
  ]
  while (s.length > 0) {
    if (/^\s/.test(s)) {
      s = s.trimStart()
      continue
    }
    if (/^\\(?:left|right)(?![a-zA-Z])/.test(s)) {
      s = s.replace(/^\\(?:left|right)/, "")
      continue
    }
    if (/^\\[,;: !]/.test(s) || /^[{}]/.test(s)) {
      s = s.slice(s.startsWith("\\") ? 2 : 1)
      continue
    }
    const over = /^\\(?:overline|bar)(?![a-zA-Z])/.exec(s)
    if (over) {
      const arg = bracedArg(s.slice(over[0].length))
      if (!arg) return "An \\overline never closes."
      tokens.push({ overline: arg[0] })
      s = arg[1]
      continue
    }
    const hit = words.find(([re]) => re.test(s))
    if (hit) {
      tokens.push(hit[1])
      s = s.slice(hit[0].exec(s)![0].length)
      continue
    }
    if (/^[01]/.test(s)) {
      tokens.push({ value: s[0] === "1" ? 1 : 0 })
      s = s.slice(1)
      continue
    }
    if (/^[A-Za-z]/.test(s)) {
      tokens.push({ name: s[0] })
      s = s.slice(1)
      continue
    }
    return `Can't read "${s.slice(0, 12)}" in the expression.`
  }
  return tokens
}

/** Parse a Boolean expression over `vars`. Precedence: NOT, AND, XOR/XNOR, OR. */
export function parseLogicExpression(vars: readonly string[], raw: string): Result<LogicNode> {
  const tokens = tokenize(raw)
  if (typeof tokens === "string") return fail(tokens)
  if (tokens.length === 0) return fail("The expression is empty.")
  let pos = 0
  let error: string | null = null
  const bad = (msg: string): LogicNode => {
    error ??= msg
    return { op: "const", value: 0 }
  }
  const peek = () => tokens[pos]
  const startsPrimary = (t: Token | undefined) =>
    t !== undefined && (t === "(" || t === "¬" || typeof t === "object")

  function primary(): LogicNode {
    const t = tokens[pos++]
    if (t === undefined) return bad("The expression ends too early.")
    if (t === "¬") return { op: "not", arg: postfix() }
    if (t === "(") {
      const inner = or()
      if (peek() !== ")") return bad("A bracket in the expression never closes.")
      pos++
      return inner
    }
    if (typeof t === "object") {
      if ("value" in t) return { op: "const", value: t.value }
      if ("overline" in t) {
        const inner = parseLogicExpression(vars, t.overline)
        return inner.ok ? { op: "not", arg: inner.value } : bad(inner.reason)
      }
      if (!vars.includes(t.name)) return bad(`${t.name} isn't one of the variables (${vars.join(", ")}).`)
      return { op: "var", name: t.name }
    }
    return bad("The expression has an operator where a variable should be.")
  }
  function postfix(): LogicNode {
    let a = primary()
    while (peek() === "'") {
      pos++
      a = { op: "not", arg: a }
    }
    return a
  }
  function and(): LogicNode {
    const args = [postfix()]
    while (peek() === "·" || startsPrimary(peek())) {
      if (peek() === "·") pos++
      args.push(postfix())
    }
    return args.length === 1 ? args[0] : { op: "and", args }
  }
  function xor(): LogicNode {
    let a = and()
    while (peek() === "⊕" || peek() === "⊙") {
      const op = tokens[pos++] === "⊕" ? "xor" : "xnor"
      a = { op, args: [a, and()] }
    }
    return a
  }
  function or(): LogicNode {
    const args = [xor()]
    while (peek() === "+") {
      pos++
      args.push(xor())
    }
    return args.length === 1 ? args[0] : { op: "or", args }
  }

  const tree = or()
  if (error) return fail(error)
  if (pos < tokens.length) return fail("The expression has something left over at the end.")
  return { ok: true, value: tree }
}

function evaluate(node: LogicNode, env: Record<string, boolean>): boolean {
  switch (node.op) {
    case "var":
      return env[node.name]
    case "const":
      return node.value === 1
    case "not":
      return !evaluate(node.arg, env)
    case "and":
      return node.args.every((a) => evaluate(a, env))
    case "or":
      return node.args.some((a) => evaluate(a, env))
    case "xor":
      return node.args.map((a) => evaluate(a, env)).reduce((x, y) => x !== y)
    case "xnor":
      return evaluate(node.args[0], env) === evaluate(node.args[1], env)
  }
}

/** Row i's variable values: the first variable is the most significant bit. */
function rowEnv(vars: readonly string[], i: number): Record<string, boolean> {
  const n = vars.length
  return Object.fromEntries(vars.map((v, k) => [v, ((i >> (n - 1 - k)) & 1) === 1]))
}

/** The truth table of an expression, e.g. "0110". */
export function truthTable(vars: readonly string[], node: LogicNode): string {
  return Array.from({ length: 2 ** vars.length }, (_, i) => (evaluate(node, rowEnv(vars, i)) ? "1" : "0")).join("")
}

const PREC: Record<LogicNode["op"], number> = { or: 1, xor: 2, xnor: 2, and: 3, not: 4, var: 5, const: 5 }

/** LaTeX for an expression: complements as primes (the slides' notation), AND by juxtaposition. */
export function logicToLatex(node: LogicNode, parent = 0): string {
  let out: string
  switch (node.op) {
    case "var":
      return node.name
    case "const":
      return String(node.value)
    case "not":
      return node.arg.op === "var" || node.arg.op === "const"
        ? `${logicToLatex(node.arg)}'`
        : `(${logicToLatex(node.arg)})'`
    case "and":
      out = node.args.map((a) => logicToLatex(a, PREC.and)).join("")
      break
    case "or":
      out = node.args.map((a) => logicToLatex(a, PREC.or)).join(" + ")
      break
    default:
      out = node.args.map((a) => logicToLatex(a, PREC.xor + 1)).join(node.op === "xor" ? " \\oplus " : " \\odot ")
  }
  return PREC[node.op] < parent ? `(${out})` : out
}

// ---- functions (truth tables) ---------------------------------------------

function indexList(raw: string, max: number): Result<number[]> {
  const items = raw.split(/[\s,]+/).filter(Boolean)
  const out: number[] = []
  for (const item of items) {
    if (!/^\d+$/.test(item) || Number(item) >= max) return fail(`${item} isn't a row number from 0 to ${max - 1}.`)
    out.push(Number(item))
  }
  return { ok: true, value: out }
}

/**
 * A function as its truth table: `m(1,3) d(2)` (minterms, don't cares),
 * `M(0,2) d(…)` (maxterms), with optional `\sum`/`\prod`/`Σ`/`Π`, or an expression.
 */
export function parseLogicFunction(vars: readonly string[], raw: string): Result<string> {
  const size = 2 ** vars.length
  const text = raw.replace(/\$/g, "").replace(/\\(?:sum|prod)|[ΣΠ∑∏]/g, "").trim()
  const lists = [...text.matchAll(/([mMd])\s*\(([^)]*)\)/g)]
  const rest = text.replace(/([mMd])\s*\(([^)]*)\)/g, "").replace(/[+\s]/g, "")
  if (lists.length > 0 && rest === "") {
    const kinds = lists.map((l) => l[1])
    const main = kinds.filter((k) => k !== "d")
    if (main.length !== 1 || kinds.filter((k) => k === "d").length > 1) {
      return fail("Give one m(…) or M(…) list, plus at most one d(…).")
    }
    const isMax = main[0] === "M"
    const table: string[] = Array.from({ length: size }, () => (isMax ? "1" : "0"))
    for (const [, kind, body] of lists) {
      const idx = indexList(body, size)
      if (!idx.ok) return idx
      for (const i of idx.value) {
        const mark = kind === "d" ? "x" : isMax ? "0" : "1"
        if (table[i] !== (isMax ? "1" : "0")) return fail(`Row ${i} is listed twice.`)
        table[i] = mark
      }
    }
    return { ok: true, value: table.join("") }
  }
  const node = parseLogicExpression(vars, raw)
  return node.ok ? { ok: true, value: truthTable(vars, node.value) } : node
}

/** `F = …` → the name and the right-hand side; no `=` → just the text. */
function splitName(raw: string): { name?: string; body: string } {
  const m = /^\s*\$?\s*([A-Za-z]\w*)\s*=(.*)$/s.exec(raw)
  return m ? { name: m[1], body: m[2] } : { body: raw }
}

const ones = (table: string) => [...table].flatMap((c, i) => (c === "1" ? [i] : []))
const zeros = (table: string) => [...table].flatMap((c, i) => (c === "0" ? [i] : []))
const dcs = (table: string) => [...table].flatMap((c, i) => (c === "x" ? [i] : []))

/** `\sum m(1,3) + \sum d(2)` for a truth table. */
export function mintermLatex(table: string): string {
  const d = dcs(table)
  const m = `\\sum m(${ones(table).join(", ")})`
  return d.length ? `${m} + \\sum d(${d.join(", ")})` : m
}

// ---- minimisation (Quine–McCluskey + exact cover) --------------------------

/** A cube over the variables: one of `0`, `1`, `-` per variable. */
export type Cube = string

const cubeCells = (cube: Cube): number[] => {
  let cells = [0]
  for (const c of cube) {
    cells = cells.flatMap((v) => (c === "-" ? [v * 2, v * 2 + 1] : [v * 2 + (c === "1" ? 1 : 0)]))
  }
  return cells
}
const cubeLiterals = (cube: Cube) => [...cube].filter((c) => c !== "-").length

/** Every prime implicant of the cells `on` (minterms plus don't cares). */
export function primeImplicants(n: number, on: readonly number[]): Cube[] {
  let layer = new Set(on.map((i) => i.toString(2).padStart(n, "0")))
  const primes = new Set<Cube>()
  while (layer.size > 0) {
    const next = new Set<Cube>()
    const merged = new Set<Cube>()
    const list = [...layer]
    for (let a = 0; a < list.length; a++) {
      for (let b = a + 1; b < list.length; b++) {
        let diff = -1
        let count = 0
        for (let k = 0; k < n; k++) {
          if (list[a][k] !== list[b][k]) {
            diff = k
            count++
          }
        }
        if (count === 1 && list[a][diff] !== "-" && list[b][diff] !== "-") {
          next.add(list[a].slice(0, diff) + "-" + list[a].slice(diff + 1))
          merged.add(list[a])
          merged.add(list[b])
        }
      }
    }
    for (const c of list) if (!merged.has(c)) primes.add(c)
    layer = next
  }
  return [...primes]
}

export type Cover = { cubes: Cube[]; terms: number; literals: number }

/** A minimum cover of `must` by primes of `must ∪ dc`: fewest terms, then fewest literals. */
export function minimalCover(n: number, must: readonly number[], dc: readonly number[]): Cover {
  if (must.length === 0) return { cubes: [], terms: 0, literals: 0 }
  const primes = primeImplicants(n, [...must, ...dc])
  const covers = primes.map((p) => new Set(cubeCells(p)))
  let best: Cube[] | null = null
  const cost = (cs: Cube[]) => [cs.length, cs.reduce((s, c) => s + cubeLiterals(c), 0)] as const
  const better = (a: Cube[], b: Cube[] | null) => {
    if (!b) return true
    const [x, y] = [cost(a), cost(b)]
    return x[0] < y[0] || (x[0] === y[0] && x[1] < y[1])
  }
  const search = (left: number[], chosen: number[]) => {
    if (best && chosen.length > best.length) return
    if (left.length === 0) {
      const cubes = chosen.map((i) => primes[i])
      if (better(cubes, best)) best = cubes
      return
    }
    // Branch on the cell with the fewest primes covering it.
    let options: number[] = []
    for (const cell of left) {
      const opts = primes.flatMap((_, i) => (covers[i].has(cell) ? [i] : []))
      if (options.length === 0 || opts.length < options.length) options = opts
    }
    for (const i of options) search(left.filter((c) => !covers[i].has(c)), [...chosen, i])
  }
  search([...must], [])
  const cubes = best ?? []
  const [terms, literals] = cost(cubes)
  return { cubes, terms, literals }
}

/** A product term (sop) or a sum term (pos) for a cube, in LaTeX. */
export function cubeLatex(vars: readonly string[], cube: Cube, form: "sop" | "pos"): string {
  const lits = [...cube].flatMap((c, k) => {
    if (c === "-") return []
    const complemented = form === "sop" ? c === "0" : c === "1"
    return [complemented ? `${vars[k]}'` : vars[k]]
  })
  if (form === "sop") return lits.length ? lits.join("") : "1"
  return lits.length > 1 ? `(${lits.join(" + ")})` : (lits[0] ?? "0")
}

/** A minimal SOP or POS of a truth table, in LaTeX. */
export function minimalLatex(vars: readonly string[], table: string, form: "sop" | "pos"): string {
  const n = vars.length
  const cover = form === "sop" ? minimalCover(n, ones(table), dcs(table)) : minimalCover(n, zeros(table), dcs(table))
  if (cover.terms === 0) return form === "sop" ? "0" : "1"
  return form === "sop"
    ? cover.cubes.map((c) => cubeLatex(vars, c, "sop")).join(" + ")
    : cover.cubes.map((c) => cubeLatex(vars, c, "pos")).join("")
}

/** The loops (cells of each cube) of one minimal SOP/POS, for drawing the answer on a K-map. */
export function minimalLoops(n: number, table: string, form: "sop" | "pos"): number[][] {
  const cover = form === "sop" ? minimalCover(n, ones(table), dcs(table)) : minimalCover(n, zeros(table), dcs(table))
  return cover.cubes.map(cubeCells)
}

/** Terms and literals of an expression in strict SOP/POS form, or null when it isn't one. */
export function formCost(node: LogicNode, form: "sop" | "pos"): { terms: number; literals: number } | null {
  const isLiteral = (x: LogicNode) => x.op === "var" || (x.op === "not" && x.arg.op === "var")
  const inner = form === "sop" ? "and" : "or"
  const outer = form === "sop" ? "or" : "and"
  const term = (x: LogicNode) =>
    isLiteral(x) ? 1 : x.op === inner && x.args.every(isLiteral) ? x.args.length : null
  // The constant that is the whole cube (1 for SOP, 0 for POS) is one term with no literals.
  if (node.op === "const") return node.value === (form === "sop" ? 1 : 0) ? { terms: 1, literals: 0 } : { terms: 0, literals: 0 }
  const parts = node.op === outer ? node.args : [node]
  let literals = 0
  for (const p of parts) {
    const t = term(p)
    if (t == null) return null
    literals += t
  }
  return { terms: parts.length, literals }
}

/** Is the expression a SOP/POS with as few terms, then literals, as a minimal one of `table`? */
export function isMinimal(vars: readonly string[], table: string, node: LogicNode, form: "sop" | "pos"): boolean {
  const cost = formCost(node, form)
  const best = minimalCover(vars.length, form === "sop" ? ones(table) : zeros(table), dcs(table))
  return cost != null && cost.terms === best.terms && cost.literals === best.literals
}

// ---- K-maps ----------------------------------------------------------------

const GRAY: Record<number, string[]> = { 0: [""], 1: ["0", "1"], 2: ["00", "01", "11", "10"] }

/** The variables down the side and across the top (the teacher's layout by default). */
export function kmapAxes(spec: LogicSpec): { rows: string[]; cols: string[] } {
  if (spec.rows && spec.cols) return { rows: spec.rows, cols: spec.cols }
  const v = spec.vars
  if (v.length === 4) return { rows: [v[2], v[3]], cols: [v[0], v[1]] }
  return { rows: [v[0]], cols: v.slice(1) }
}

/** The minterm in each K-map cell: grid[row][col]. Rows and columns run in Gray order. */
export function kmapGrid(spec: LogicSpec): { rowLabels: string[]; colLabels: string[]; grid: number[][] } {
  const { rows, cols } = kmapAxes(spec)
  const rowLabels = GRAY[rows.length]
  const colLabels = GRAY[cols.length]
  const grid = rowLabels.map((r) =>
    colLabels.map((c) => {
      const bit: Record<string, string> = {}
      rows.forEach((v, k) => (bit[v] = r[k]))
      cols.forEach((v, k) => (bit[v] = c[k]))
      return parseInt(spec.vars.map((v) => bit[v]).join(""), 2)
    })
  )
  return { rowLabels, colLabels, grid }
}

/** The cube a loop of cells spans, or null unless it is a 1, 2, 4, 8 or 16-cell rectangle. */
export function loopCube(n: number, cells: readonly number[]): Cube | null {
  const set = [...new Set(cells)]
  if (set.length === 0) return null
  let cube = ""
  for (let k = 0; k < n; k++) {
    const bits = new Set(set.map((c) => (c >> (n - 1 - k)) & 1))
    cube += bits.size === 2 ? "-" : String([...bits][0])
  }
  return cubeCells(cube).length === set.length ? cube : null
}

export type LoopCheck =
  | { ok: true }
  | { ok: false; reason: string }

/** Is a set of loops a minimal cover of the 1s (sop) or the 0s (pos)? */
export function checkLoops(spec: LogicSpec, table: string, loops: readonly number[][]): LoopCheck {
  const n = spec.vars.length
  const form = spec.minimal ?? "sop"
  const target = form === "sop" ? "1" : "0"
  const cubes: Cube[] = []
  for (const [i, loop] of loops.entries()) {
    const cube = loopCube(n, loop)
    if (!cube) return fail(`Loop ${i + 1} isn't a rectangle of 1, 2, 4 or 8 cells.`)
    if (loop.some((c) => table[c] !== target && table[c] !== "x")) {
      return fail(`Loop ${i + 1} holds a ${target === "1" ? "0" : "1"}.`)
    }
    cubes.push(cube)
  }
  const covered = new Set(cubes.flatMap(cubeCells))
  const missed = [...table].findIndex((c, i) => c === target && !covered.has(i))
  if (missed >= 0) return fail(`Cell m${missed} isn't in any loop.`)
  const best = minimalCover(n, form === "sop" ? ones(table) : zeros(table), dcs(table))
  const literals = cubes.reduce((s, c) => s + cubeLiterals(c), 0)
  if (cubes.length > best.terms) return fail(`${cubes.length} loops; it can be done with ${best.terms}.`)
  if (literals > best.literals) return fail("Some loop could be bigger.")
  return { ok: true }
}

// ---- spec lines --------------------------------------------------------------

function parseVars(list: string, what: string): Result<string[]> {
  const vars = list.split(/[\s,]+/).filter(Boolean)
  if (vars.length < 2 || vars.length > 4 || vars.some((v) => !/^[A-Za-z]$/.test(v))) {
    return fail(`${what} lists 2 to 4 one-letter variables, like \`A, B, C\`.`)
  }
  if (new Set(vars).size !== vars.length) return fail(`${what} repeats a variable.`)
  return { ok: true, value: vars }
}

/** Parse a `**Logic:**`, `**TruthTable:**` or `**KMap:**` line. */
export function parseLogicSpec(marker: "Logic" | "TruthTable" | "KMap", raw: string): Result<LogicSpec> {
  const what = `**${marker}:**`
  const words = raw.split(/[\s,]+/).filter(Boolean)
  const flags = new Set(words.filter((w) => /^(?:minimal|sop|pos|group|dontcare)$/i.test(w)).map((w) => w.toLowerCase()))
  const layout = Object.fromEntries(
    words.flatMap((w) => {
      const m = /^(rows|cols)=([A-Za-z]+)$/.exec(w)
      return m ? [[m[1], [...m[2]]]] : []
    })
  ) as { rows?: string[]; cols?: string[] }
  const rest = raw
    .split(/\s+/)
    .filter((w) => !/^(?:minimal|sop|pos|group|dontcare|(?:rows|cols)=\S*)$/i.test(w))
    .join(" ")
  const form = flags.has("pos") ? "pos" : flags.has("sop") ? "sop" : undefined

  if (marker === "TruthTable") {
    const [ins, outs = "F"] = rest.split(/->|→|\\to/)
    const vars = parseVars(ins, what)
    if (!vars.ok) return vars
    const outputs = outs.split(/[\s,]+/).filter(Boolean)
    if (outputs.length < 1 || outputs.length > 6 || outputs.some((o) => !/^[A-Za-z]\w*$/.test(o))) {
      return fail(`${what} names 1 to 6 outputs after \`->\`, like \`x, y, z -> A, B\`.`)
    }
    return { ok: true, value: { mode: "table", vars: vars.value, outputs, ...(flags.has("dontcare") ? { dontcare: true } : {}) } }
  }
  const vars = parseVars(rest, what)
  if (!vars.ok) return vars
  if (marker === "Logic") {
    if (flags.has("minimal") && !form) return fail(`${what} \`minimal\` needs \`sop\` or \`pos\`.`)
    return { ok: true, value: { mode: "expr", vars: vars.value, ...(flags.has("minimal") ? { minimal: form } : {}) } }
  }
  const spec: LogicSpec = {
    mode: flags.has("group") ? "group" : "kmap",
    vars: vars.value,
    ...(flags.has("dontcare") ? { dontcare: true } : {}),
    ...(flags.has("group") ? { minimal: form ?? "sop" } : {}),
  }
  if (layout.rows || layout.cols) {
    const all = [...(layout.rows ?? []), ...(layout.cols ?? [])]
    if (
      !layout.rows || !layout.cols || layout.rows.length > 2 || layout.cols.length > 2 ||
      all.length !== vars.value.length || vars.value.some((v) => !all.includes(v))
    ) {
      return fail(`${what} \`rows=…\` and \`cols=…\` must split the variables, like \`rows=CD cols=AB\`.`)
    }
    spec.rows = layout.rows
    spec.cols = layout.cols
  }
  return { ok: true, value: spec }
}

/** Parse the authored answers (one per output for a truth table) into encoded fields. */
export function parseLogicAnswers(spec: LogicSpec, raws: readonly string[]): Result<string[]> {
  const outputs = spec.outputs ?? ["F"]
  const want = spec.mode === "table" ? outputs.length : 1
  if (raws.length !== want) {
    return fail(
      spec.mode === "table"
        ? `A **TruthTable:** needs one **Answer:** per output (${outputs.join(", ")}).`
        : "This logic question needs exactly one **Answer:** line."
    )
  }
  const out: string[] = []
  for (const [i, raw] of raws.entries()) {
    const { name, body } = splitName(raw)
    if (spec.mode === "table" && name && name !== outputs[i]) {
      return fail(`**Answer:** ${i + 1} is for ${name}, but output ${i + 1} is ${outputs[i]}.`)
    }
    const table = parseLogicFunction(spec.vars, body)
    if (!table.ok) return table
    if (table.value.includes("x") && (spec.mode === "table" || spec.mode === "kmap") && !spec.dontcare) {
      return fail("Add `dontcare` to the spec line so students can enter X.")
    }
    // An expression answer (not a list) is kept for the reveal.
    const node = parseLogicExpression(spec.vars, body)
    if (spec.mode === "expr" && spec.minimal && node.ok && !isMinimal(spec.vars, table.value, node.value, spec.minimal)) {
      return fail(`The **Answer:** isn't a minimal ${spec.minimal.toUpperCase()}; one is ${minimalLatex(spec.vars, table.value, spec.minimal)}.`)
    }
    const display = spec.mode === "expr" && node.ok ? `;${logicToLatex(node.value)}` : ""
    out.push(LOGIC_PREFIX + table.value + display)
  }
  return { ok: true, value: out }
}

// ---- encodings ---------------------------------------------------------------

/** The truth table and display LaTeX of an expected answer. */
function decodeExpected(latex: string): { table: string; display?: string } | null {
  if (!isLogicLatex(latex)) return null
  const body = latex.slice(LOGIC_PREFIX.length)
  if (body.startsWith(TYPED) || body.startsWith(LOOPS)) return null
  const [table, ...display] = body.split(";")
  return /^[01x]+$/.test(table) ? { table, ...(display.length ? { display: display.join(";") } : {}) } : null
}

export const encodeLogicTyped = (raw: string) => LOGIC_PREFIX + TYPED + raw
export const encodeLogicTable = (table: string) => LOGIC_PREFIX + table
export const encodeLogicLoops = (loops: readonly number[][]) =>
  LOGIC_PREFIX + LOOPS + loops.map((l) => [...l].sort((a, b) => a - b).join(",")).join(";")

export function decodeLogicLoops(latex: string): number[][] | null {
  if (!latex.startsWith(LOGIC_PREFIX + LOOPS)) return null
  const body = latex.slice((LOGIC_PREFIX + LOOPS).length)
  return body === "" ? [] : body.split(";").map((l) => (l === "" ? [] : l.split(",").map(Number)))
}

export function decodeLogicTable(latex: string): string | null {
  return decodeExpected(latex)?.table ?? null
}

/** Grade one field. */
export function gradeLogic(spec: LogicSpec, expected: string, response: string): boolean {
  const want = decodeExpected(expected)
  if (!want) return false
  const matches = (table: string) =>
    table.length === want.table.length && [...want.table].every((c, i) => c === table[i] || (c === "x" && spec.mode === "expr"))
  if (spec.mode === "group") {
    const loops = decodeLogicLoops(response)
    return loops != null && checkLoops(spec, want.table, loops).ok
  }
  if (spec.mode === "expr") {
    if (!response.startsWith(LOGIC_PREFIX + TYPED)) return false
    const node = parseLogicExpression(spec.vars, response.slice((LOGIC_PREFIX + TYPED).length))
    if (!node.ok || !matches(truthTable(spec.vars, node.value))) return false
    return !spec.minimal || isMinimal(spec.vars, want.table, node.value, spec.minimal)
  }
  const got = decodeLogicTable(response)
  return got != null && matches(got)
}

const cellLatex = (c: string) => (c === "x" ? "X" : c)

function kmapLatex(spec: LogicSpec, table: string): string {
  const { rows, cols } = kmapAxes(spec)
  const { rowLabels, colLabels, grid } = kmapGrid(spec)
  const head = `{}_{${rows.join("")}}\\backslash^{${cols.join("")}} & ${colLabels.join(" & ")}`
  const body = grid.map((row, r) => `${rowLabels[r]} & ${row.map((m) => cellLatex(table[m] ?? "0")).join(" & ")}`)
  return `\\begin{array}{c|${"c".repeat(colLabels.length)}} ${head} \\\\ \\hline ${body.join(" \\\\ ")} \\end{array}`
}

function tableLatex(spec: LogicSpec, tables: readonly (string | null)[]): string {
  const outputs = spec.outputs ?? ["F"]
  const n = spec.vars.length
  const head = [...spec.vars, ...outputs].join(" & ")
  const body = Array.from({ length: 2 ** n }, (_, i) =>
    [...i.toString(2).padStart(n, "0"), ...tables.map((t) => cellLatex(t?.[i] ?? "?"))].join(" & ")
  )
  return `\\begin{array}{${"c".repeat(n)}|${"c".repeat(outputs.length)}} ${head} \\\\ \\hline ${body.join(" \\\\ ")} \\end{array}`
}

/** A readable LaTeX line for answers (expected or the student's), one per field. */
export function logicAnswersToLatex(spec: LogicSpec, latexes: readonly (string | undefined)[]): string {
  const first = latexes[0] ?? ""
  if (spec.mode === "table") return tableLatex(spec, latexes.map((l) => (l ? decodeLogicTable(l) : null)))
  if (spec.mode === "kmap") {
    const table = decodeLogicTable(first)
    return table ? kmapLatex(spec, table) : "\\text{(empty map)}"
  }
  if (spec.mode === "group") {
    const loops = decodeLogicLoops(first)
    const form = spec.minimal ?? "sop"
    if (loops) {
      const n = spec.vars.length
      const terms = loops.map((l) => {
        const cube = loopCube(n, l)
        return cube ? cubeLatex(spec.vars, cube, form) : "\\text{(not a loop)}"
      })
      return terms.length ? `F = ${terms.join(form === "sop" ? " + " : "")}` : "\\text{(no loops)}"
    }
    const table = decodeLogicTable(first)
    return table ? `F = ${minimalLatex(spec.vars, table, form)}` : ""
  }
  if (first.startsWith(LOGIC_PREFIX + TYPED)) {
    const raw = first.slice((LOGIC_PREFIX + TYPED).length)
    const node = parseLogicExpression(spec.vars, raw)
    return node.ok ? `F = ${logicToLatex(node.value)}` : `\\text{${raw.replace(/[\\{}$&#%_^~]/g, "")}}`
  }
  const want = decodeExpected(first)
  if (!want) return ""
  if (want.display) return `F = ${want.display}`
  return spec.minimal ? `F = ${minimalLatex(spec.vars, want.table, spec.minimal)}` : `F = ${mintermLatex(want.table)}`
}
