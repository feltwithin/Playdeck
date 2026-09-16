import { describe, expect, it } from "vitest"

import { parsePastedMcq } from "@/features/decks/parse-pasted-mcq"

const SAMPLE = `## Question 1 (id=71713, format=MC, exampleId=4683)
*Example: Finding the Coefficient Matrix of a System of Linear Equations*

What is the coefficient matrix for the following system of linear equations?

\\[
\t\\eqalign{
\t\t\\begin{cases}
\t\t\t- x +y= 2 \\\\
\t\t\tx-y = -2
\t\t\\end{cases}
\t}
\\]

- a) $\\left\\lbrack
\t\\matrix {
\t\t-1 & 1 \\\\
\t\t1 & -1
\t}
\t\\right\\rbrack$
- b) $\\left\\lbrack
\t\\matrix {
\t\t1 & 0 \\\\
\t\t0 & -1
\t}
\t\\right\\rbrack$
- c) $\\left\\lbrack
\t\\matrix {
\t\t-1 & 0 \\\\
\t\t0 & -1
\t}
\t\\right\\rbrack$
- d) $\\left\\lbrack
\t\\matrix {
\t\t-1 & -2 \\\\
\t\t1 & 2
\t}
\t\\right\\rbrack$
- e) $\\left\\lbrack
\t\\matrix {
\t\t-1 & 0 & 2 \\\\
\t\t0 & 1 &-2
\t}
\t\\right\\rbrack$`

describe("parsePastedMcq", () => {
  it("strips the ## header and extracts options", () => {
    const { prompt, options } = parsePastedMcq(SAMPLE)
    expect(prompt).not.toContain("## Question 1")
    expect(options).toHaveLength(5)
    expect(options[0]).toContain("\\left\\lbrack")
    expect(options[0]).toContain("-1 & 1")
    expect(options[4]).toContain("-1 & 0 & 2")
    expect(options[0]).not.toMatch(/^- a\)/)
    expect(prompt).not.toContain("-1 & 0 & 2")
  })

  it("keeps the *Example:* line in the prompt", () => {
    const { prompt } = parsePastedMcq(SAMPLE)
    expect(prompt).toContain("*Example: Finding the Coefficient Matrix")
    expect(prompt).toContain("What is the coefficient matrix")
  })

  it("converts \\[ \\] display math to $$", () => {
    const { prompt } = parsePastedMcq(SAMPLE)
    expect(prompt).not.toContain("\\[")
    expect(prompt).not.toContain("\\]")
    expect(prompt).toContain("$$")
  })

  it("returns an empty option list when no option bullets are found", () => {
    const { prompt, options } = parsePastedMcq(
      "## Question 2\n\nJust a prompt with no options?",
    )
    expect(options).toEqual([])
    expect(prompt).toContain("Just a prompt")
  })
})
