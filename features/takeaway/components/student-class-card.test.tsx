import { render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { StudentClassCard } from "@/features/takeaway/components/student-class-card"
import type { ClassDoc } from "@/features/takeaway/types"

const klass: ClassDoc = {
  id: "class-1",
  ownerId: "teacher-1",
  name: "WS_Algebra_26",
  joinCode: "344410",
  createdAt: new Date().toISOString(),
  updatedAt: new Date().toISOString(),
}

describe("StudentClassCard", () => {
  it("links to the class catalog and shows the join code", () => {
    render(<StudentClassCard klass={klass} />)

    expect(
      screen.getByRole("link", { name: /WS_Algebra_26/i })
    ).toHaveAttribute("href", "/join/takeaway/class-1")
    expect(screen.getByText("344410")).toBeInTheDocument()
    expect(screen.getByText("Join code")).toBeInTheDocument()
    expect(
      screen.queryByRole("button", { name: /delete class/i })
    ).not.toBeInTheDocument()
  })
})
