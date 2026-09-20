"use client"

import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { McqBuilderDialog } from "@/features/decks/components/mcq-builder-dialog"

function openDialog(props?: { onInsert?: (chunk: string) => void }) {
  const onInsert = props?.onInsert ?? vi.fn()
  render(
    <McqBuilderDialog open onOpenChange={() => {}} onInsert={onInsert} />,
  )
  return { onInsert }
}

describe("McqBuilderDialog", () => {
  it("shows inputs on the left and a live preview on the right", () => {
    openDialog()
    expect(screen.getByLabelText(/question prompt/i)).toBeInTheDocument()
    expect(screen.getByLabelText("Option 1")).toBeInTheDocument()
    expect(screen.getByLabelText("Option 4")).toBeInTheDocument()
    expect(screen.getByLabelText(/answer explanation/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/live preview/i)).toBeInTheDocument()
  })

  it("disables insert while the form is invalid", () => {
    openDialog()
    expect(screen.getByRole("button", { name: /insert/i })).toBeDisabled()
  })

  it("previews math live and inserts with the correct marker on the picked option", async () => {
    const { onInsert } = openDialog()

    fireEvent.change(screen.getByLabelText(/question prompt/i), {
      target: { value: "What is $x^2$ when $x=3$?" },
    })
    fireEvent.change(screen.getByLabelText("Option 1"), {
      target: { value: "$9$" },
    })
    fireEvent.change(screen.getByLabelText("Option 2"), {
      target: { value: "$6$" },
    })
    fireEvent.change(screen.getByLabelText("Option 3"), {
      target: { value: "$3$" },
    })
    fireEvent.change(screen.getByLabelText("Option 4"), {
      target: { value: "$12$" },
    })
    fireEvent.click(screen.getByLabelText(/mark option 2 as correct/i))

    // KaTeX preview renders the math.
    expect(
      screen.getByLabelText(/live preview/i).querySelector(".katex"),
    ).not.toBeNull()

    const insert = screen.getByRole("button", { name: /insert/i })
    expect(insert).toBeEnabled()
    fireEvent.click(insert)
    expect(onInsert).toHaveBeenCalledTimes(1)
    const chunk = (onInsert as ReturnType<typeof vi.fn>).mock.calls[0]?.[0] as string
    expect(chunk).toContain("? What is $x^2$ when $x=3$?")
    expect(chunk).toContain("2. $6$ {correct}")
    expect(chunk.match(/\{correct\}/g)).toHaveLength(1)
  })

  it("lets authors add and remove options between 2 and 6", async () => {
    openDialog()
    expect(screen.getByLabelText("Option 4")).toBeInTheDocument()
    fireEvent.click(screen.getByRole("button", { name: /remove option 4/i }))
    expect(screen.queryByLabelText("Option 4")).toBeNull()
    fireEvent.click(screen.getByRole("button", { name: /add option/i }))
    expect(screen.getByLabelText("Option 4")).toBeInTheDocument()
  })

  it("inserts the optional answer explanation into the chunk", () => {
    const { onInsert } = openDialog()

    fireEvent.change(screen.getByLabelText(/question prompt/i), {
      target: { value: "Pick one" },
    })
    fireEvent.change(screen.getByLabelText("Option 1"), {
      target: { value: "one" },
    })
    fireEvent.change(screen.getByLabelText("Option 2"), {
      target: { value: "two" },
    })
    fireEvent.change(screen.getByLabelText("Option 3"), {
      target: { value: "three" },
    })
    fireEvent.change(screen.getByLabelText("Option 4"), {
      target: { value: "four" },
    })
    fireEvent.change(screen.getByLabelText(/answer explanation/i), {
      target: { value: "Because one." },
    })

    const insert = screen.getByRole("button", { name: /insert/i })
    expect(insert).toBeEnabled()
    fireEvent.click(insert)

    const chunk = (onInsert as ReturnType<typeof vi.fn>).mock.calls[0]?.[0] as string
    expect(chunk).toContain("**Explain:** Because one.")
  })

  it("previews the reveal with the correct answer and explanation", () => {
    openDialog()

    fireEvent.change(screen.getByLabelText(/question prompt/i), {
      target: { value: "Pick one" },
    })
    fireEvent.change(screen.getByLabelText("Option 1"), {
      target: { value: "one" },
    })
    fireEvent.change(screen.getByLabelText("Option 2"), {
      target: { value: "two" },
    })
    fireEvent.change(screen.getByLabelText("Option 3"), {
      target: { value: "three" },
    })
    fireEvent.change(screen.getByLabelText("Option 4"), {
      target: { value: "four" },
    })
    fireEvent.change(screen.getByLabelText(/answer explanation/i), {
      target: { value: "Because one." },
    })

    fireEvent.click(screen.getByRole("button", { name: /preview answer/i }))

    const preview = screen.getByLabelText(/live preview/i)
    const rows = [
      ...preview.querySelectorAll<HTMLElement>("[data-question-result]"),
    ].map((node) => node.dataset.questionResult)
    expect(rows.length).toBe(4)
    expect(rows.filter((tone) => tone === "correct").length).toBe(1)
    expect(preview.textContent).toContain("Explanation")
    expect(preview.textContent).toContain("Because one.")
  })

  it("pastes a prebuilt question into the prompt and options", async () => {
    openDialog()
    const pasted = [
      "## Question 1 (id=71713, format=MC, exampleId=4683)",
      "*Example: Finding the Coefficient Matrix*",
      "",
      "What is the coefficient matrix?",
      "",
      "\\[",
      "x + y = 2",
      "\\]",
      "",
      "- a) $A$",
      "- b) $B$",
      "- c) $C$",
    ].join("\n")
    Object.assign(navigator, {
      clipboard: { readText: vi.fn().mockResolvedValue(pasted) },
    })

    fireEvent.click(screen.getByRole("button", { name: /paste/i }))

    expect(await screen.findByLabelText("Option 3")).toBeInTheDocument()
    const promptValue = (
      screen.getByLabelText(/question prompt/i) as HTMLTextAreaElement
    ).value
    expect(promptValue).not.toContain("## Question 1")
    expect(promptValue).toContain("*Example: Finding the Coefficient Matrix*")
    expect(promptValue).toContain("What is the coefficient matrix?")
    expect(promptValue).toContain("$$")
    expect(
      (screen.getByLabelText("Option 1") as HTMLInputElement).value,
    ).toBe("$A$")
    expect(
      (screen.getByLabelText("Option 3") as HTMLInputElement).value,
    ).toBe("$C$")
    expect(screen.getByRole("button", { name: /insert/i })).toBeEnabled()
  })
})
