# S2: Compute Engine evaluates template answers

Date: 2026-10-10 · Compute Engine 0.149.0 · Verdict: **yes**

> **Update 2026-10-10: templates were dropped.** The skill writes concrete items
> instead. These results now back the skill's `check-answers` script, which
> computes answer keys with Compute Engine. The template-parser rules and "Where
> expansion runs" below no longer apply. The test moved to
> `features/dojo/content/compute-engine.spike.test.ts`.

Test: `features/dojo/content/compute-engine.spike.test.ts` (29 tests, all pass).
Each expression is checked with `ce.parse(latex).N()` against a value computed
independently in JS, within a relative error of 1e-9.

| Form | Example | Result |
|---|---|---|
| Binomial complement (content-format §5) | `1-\sum_{x=0}^{2}\binom{10}{x}0.3^x(1-0.3)^{10-x}` | ✅ |
| Binomial point mass | `\binom{12}{5}0.4^5 0.6^7` | ✅ |
| pmf sums to 1 | `\sum_{x=0}^{12}\binom{12}{x}0.2^x 0.8^{12-x}` | ✅ |
| Single-term sum | `\sum_{x=3}^{3}\binom{8}{x}0.5^8` | ✅ |
| `\binom` small / large | `\binom{10}{3}`, `\binom{30}{15}` | ✅ |
| Sums: squares, nested, geometric | `\sum_{k=1}^{10}k^2`, `\sum_i\sum_j ij`, `\sum 1/2^n` | ✅ |
| Decimal powers | `0.3^2(0.7)^{10}`, `1-(1-0.1)^{8}` | ✅ |
| Fractions, repeating | `\frac{3}{8}`, `\frac{1}{3}` | ✅ |
| Factorials | `5!`, `\frac{10!}{3!7!}` | ✅ |
| Poisson, normal density | `e^{-2}\frac{2^3}{3!}`, `\frac{1}{\sqrt{2\pi}}e^{-\frac{1^2}{2}}` | ✅ |
| Logs, trig | `\ln(5)`, `\log_{2}(1024)`, `\sin(\pi/6)` | ✅ |
| Hypergeometric | `\frac{\binom62\binom41}{\binom{10}3}` | ✅ |
| Negative, scientific, abs, sqrt | `-\frac74+2.5`, `1.2\times10^6`, `\left|-3.5\right|`, `5\sqrt2` | ✅ |

The full template path also works. Substituting `{n}`, `{p}` and `{kmax}` into the
§5 answer for three parameter sets evaluates correctly, including `^{{n}-x}` → `^{10-x}`.
A student's 4-dp answer such as `0.6172` is graded correct against the rounded key with
`Tolerance: 0.00005`, and `0.617` and `0.6173` are graded incorrect.

## Rules for the template parser and the `playdeck-dojo` skill

1. **Param names must not collide with LaTeX groups.** `{x}` is replaced, braces
   included, when `x` is a param, so `\binom{{n}}{x}` becomes `\binom{10}3`.
   Publish must fail if a param name also appears as a bare `{name}` group meant
   literally, such as a summation variable. The simplest rule is to reject params
   named like the bound variables in `\sum_{x=…}`.
2. **Negative values need parentheses.** `{a}^2` with `a = -3` becomes `-3^2 = -9`.
   Either the expander wraps negative values in `( )`, or the skill tells authors to
   write `({a})^2`. Recommendation: the expander always wraps negative numbers.
3. **Rounding happens in JS** (`Math.round(v·10^k)/10^k`), not in CE. The stored key
   is the rounded number as a string.

## Where expansion runs

CE evaluation is plain synchronous JS, so expansion can run in the Studio browser
(which already compiles for live preview) or in a Convex action. The spec currently
says "compile in an action" (studio.md §2.4). Recommendation: compile in the browser,
like grading, so Convex never bundles Compute Engine. Decide in M1.
