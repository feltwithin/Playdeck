import { describe, expect, it } from "vitest"

import { bannerSpec } from "./banner-spec"

describe("bannerSpec", () => {
  it("is deterministic", () => {
    const a = bannerSpec("course_123", { kind: "course", title: "Algebra" })
    const b = bannerSpec("course_123", { kind: "course", title: "Algebra" })
    expect(a).toEqual(b)
  })

  it("varies across seeds", () => {
    const specs = Array.from({ length: 40 }, (_, i) =>
      bannerSpec(`seed-${i}`, { kind: "course" }),
    )
    expect(new Set(specs.map((s) => s.palette.name)).size).toBeGreaterThan(4)
    expect(new Set(specs.map((s) => s.motif)).size).toBeGreaterThan(3)
  })

  it("lets the title pick the course motif", () => {
    expect(bannerSpec("x", { kind: "course", title: "Statistics" }).motif).toBe("curve")
    expect(bannerSpec("x", { kind: "course", title: "Matrices" }).motif).toBe("grid")
  })

  it("keeps classes in their own motif family", () => {
    for (let i = 0; i < 20; i++) {
      const { motif } = bannerSpec(`c${i}`, { kind: "class" })
      expect(["blobs", "ribbons"]).toContain(motif)
    }
  })

  it("produces finite geometry", () => {
    for (let i = 0; i < 30; i++) {
      const spec = bannerSpec(`g${i}`, { kind: i % 2 ? "class" : "course" })
      expect(spec.shapes.length).toBeGreaterThan(0)
      expect(JSON.stringify(spec)).not.toMatch(/NaN|Infinity/)
    }
  })
})
