import { ComputeEngine } from "@cortex-js/compute-engine"
import { describe, expect, it } from "vitest"

import { gradeInput } from "@/features/math-input/math-equivalence"

/**
 * Spike S2 (docs/dojo/spikes/S2-template-eval.md): can Compute Engine
 * evaluate template answers once the params are substituted? Expected values
 * are computed independently in plain JS.
 */

const ce = new ComputeEngine()

function evaluate(latex: string): number {
  const expr = ce.parse(latex)
  expect(expr.isValid, `invalid parse: ${latex}`).toBe(true)
  const n = expr.N()
  expect(Math.abs(n.im), `complex result: ${latex}`).toBeLessThan(1e-12)
  return n.re
}

function fact(n: number): number {
  return n <= 1 ? 1 : n * fact(n - 1)
}

function binom(n: number, k: number): number {
  return Math.round(fact(n) / (fact(k) * fact(n - k)))
}

function binomCdf(n: number, p: number, kmax: number): number {
  let total = 0
  for (let x = 0; x <= kmax; x++) {
    total += binom(n, x) * p ** x * (1 - p) ** (n - x)
  }
  return total
}

/** The `{name}` substitution the template expander will do. */
function fill(template: string, params: Record<string, number | string>) {
  return template.replace(/\{([A-Za-z]\w*)\}/g, (match, name: string) =>
    name in params ? String(params[name]) : match
  )
}

function round(value: number, places: number): number {
  const f = 10 ** places
  return Math.round(value * f) / f
}

const CASES: Array<[label: string, latex: string, expected: number]> = [
  [
    "binomial complement P(X>2)",
    "1-\\sum_{x=0}^{2}\\binom{10}{x}0.3^x(1-0.3)^{10-x}",
    1 - binomCdf(10, 0.3, 2),
  ],
  [
    "binomial point mass",
    "\\binom{12}{5}0.4^5 0.6^7",
    binom(12, 5) * 0.4 ** 5 * 0.6 ** 7,
  ],
  [
    "binomial pmf sums to 1",
    "\\sum_{x=0}^{12}\\binom{12}{x}0.2^x 0.8^{12-x}",
    1,
  ],
  ["single-term sum", "\\sum_{x=3}^{3}\\binom{8}{x}0.5^8", 56 / 256],
  ["binomial coefficient", "\\binom{10}{3}", 120],
  ["large binomial coefficient", "\\binom{30}{15}", 155117520],
  ["sum of squares", "\\sum_{k=1}^{10}k^2", 385],
  ["nested sum", "\\sum_{i=1}^{3}\\sum_{j=1}^{4}ij", 60],
  ["geometric partial sum", "\\sum_{n=0}^{6}\\frac{1}{2^n}", 2 - 1 / 64],
  ["decimal powers", "0.3^2(0.7)^{10}", 0.09 * 0.7 ** 10],
  ["at-least-one", "1-(1-0.1)^{8}", 1 - 0.9 ** 8],
  ["fraction", "\\frac{3}{8}", 0.375],
  ["repeating fraction", "\\frac{1}{3}", 1 / 3],
  ["factorial", "5!", 120],
  ["factorial ratio", "\\frac{10!}{3!7!}", 120],
  ["Poisson pmf", "e^{-2}\\frac{2^3}{3!}", (Math.exp(-2) * 8) / 6],
  ["natural log", "\\ln(5)", Math.log(5)],
  ["log base 2", "\\log_{2}(1024)", 10],
  [
    "normal density",
    "\\frac{1}{\\sqrt{2\\pi}}e^{-\\frac{1^2}{2}}",
    Math.exp(-0.5) / Math.sqrt(2 * Math.PI),
  ],
  ["trig", "\\sin\\left(\\frac{\\pi}{6}\\right)", 0.5],
  [
    "hypergeometric",
    "\\frac{\\binom{6}{2}\\binom{4}{1}}{\\binom{10}{3}}",
    0.5,
  ],
  ["negative mixed", "-\\frac{7}{4}+2.5", 0.75],
  ["scientific notation", "1.2\\times 10^{6}", 1.2e6],
  ["absolute value", "\\left|-3.5\\right|", 3.5],
  ["sqrt product", "5\\sqrt{2}", 5 * Math.SQRT2],
]

describe("S2: Compute Engine evaluates template answers", () => {
  it.each(CASES)("%s: %s", (_label, latex, expected) => {
    const got = evaluate(latex)
    expect(Math.abs(got - expected)).toBeLessThanOrEqual(
      1e-9 * Math.max(1, Math.abs(expected))
    )
  })

  it("expands the binom-complement template from content-format.md §5", () => {
    const answer =
      "1-\\sum_{x=0}^{{kmax}}\\binom{{n}}{x}{p}^x(1-{p})^{{n}-x}"
    for (const [n, p, k, strict] of [
      [6, 0.1, 1, true],
      [9, 0.4, 2, false],
      [12, 0.7, 1, true],
    ] as const) {
      const kmax = strict ? k : k - 1
      const latex = fill(answer, { n, p, kmax })
      expect(evaluate(latex)).toBeCloseTo(1 - binomCdf(n, p, kmax), 12)
    }
  })

  it("leaves LaTeX groups that are not declared params alone", () => {
    // `{x}` is the bound variable, not a param: it must survive substitution.
    expect(fill("\\binom{{n}}{x}", { n: 10 })).toBe("\\binom{10}{x}")
    // A param that shares its name with a bound variable collides (the braces
    // are consumed too), so the template parser must reject param names that
    // also appear as bare `{name}` LaTeX groups.
    expect(fill("\\binom{{n}}{x}", { n: 10, x: 3 })).toBe("\\binom{10}3")
  })

  it("needs parentheses around negative substituted values", () => {
    // `{a}^2` with a = -3 becomes `-3^2`, which is -(3^2).
    expect(evaluate(fill("{a}^2", { a: -3 }))).toBe(-9)
    expect(evaluate(fill("({a})^2", { a: -3 }))).toBe(9)
  })

  it("grades a student's rounded answer against the rounded key", async () => {
    const exact = evaluate("1-\\sum_{x=0}^{2}\\binom{10}{x}0.3^x(1-0.3)^{10-x}")
    const key = String(round(exact, 4)) // what publish stores: "0.6172"
    expect(key).toBe("0.6172")
    const spec = {
      fields: [{ answers: [{ kind: "expression" as const, latex: key }] }],
      tolerance: 0.00005,
    }
    const grade = (latex: string) =>
      gradeInput(spec, [{ kind: "expression", latex }])
    expect(await grade("0.6172")).toBe("correct")
    expect(await grade("0.61722")).toBe("correct")
    expect(await grade("0.617")).toBe("incorrect")
    expect(await grade("0.6173")).toBe("incorrect")
  })
})
