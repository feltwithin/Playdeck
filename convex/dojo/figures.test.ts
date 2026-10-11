/// <reference types="vite/client" />
// @vitest-environment edge-runtime
import { convexTest } from "convex-test"
import { afterEach, beforeEach, describe, expect, test, vi } from "vitest"

import { internal } from "../_generated/api"
import schema from "../schema"

const modules = import.meta.glob("/convex/**/*.ts")

const SVG = `<?xml version="1.0" encoding="utf-8" standalone="no"?>
<!DOCTYPE svg PUBLIC "-//W3C//DTD SVG 1.1//EN" "http://www.w3.org/Graphics/SVG/1.1/DTD/svg11.dtd">
<svg xmlns:xlink="http://www.w3.org/1999/xlink" width="10pt" height="10pt" viewBox="0 0 10 10" xmlns="http://www.w3.org/2000/svg">
 <defs><path id="g" d="M0 0L5 5"/></defs>
 <use xlink:href="#g"/>
</svg>`

beforeEach(() => {
  vi.stubEnv("CONVEX_SITE_URL", "https://site.test")
})
afterEach(() => {
  vi.unstubAllEnvs()
})

describe("dojo figures", () => {
  test("upload returns a content-addressed URL and dedupes", async () => {
    const t = convexTest(schema, modules)
    const first = await t.action(internal.dojo.studio.figures.uploadFigure, { svg: SVG, source: "p.save()" })
    expect(first.reused).toBe(false)
    expect(first.url).toBe(`https://site.test/dojo/figures/${first.hash}.svg`)
    expect(first.hash).toMatch(/^[0-9a-f]{16}$/)

    const again = await t.action(internal.dojo.studio.figures.uploadFigure, { svg: SVG })
    expect(again).toEqual({ ...first, reused: true })
    const rows = await t.run((ctx) => ctx.db.query("dojoFigures").take(10))
    expect(rows).toHaveLength(1)
    expect(rows[0].source).toBe("p.save()")
  })

  test("rejects non-SVGs and active content", async () => {
    const t = convexTest(schema, modules)
    const upload = (svg: string) => t.action(internal.dojo.studio.figures.uploadFigure, { svg })
    await expect(upload("<html></html>")).rejects.toThrow(/not an SVG/)
    await expect(upload(`<svg><script>alert(1)</script></svg>`)).rejects.toThrow(/scripts/)
    await expect(upload(`<svg onload="x()"></svg>`)).rejects.toThrow(/scripts/)
    await expect(upload(`<svg><image href="https://evil.test/a.png"/></svg>`)).rejects.toThrow(/external/)
  })

  test("the orphan sweep never deletes a figure", async () => {
    vi.useFakeTimers()
    try {
      const t = convexTest(schema, modules)
      const { hash } = await t.action(internal.dojo.studio.figures.uploadFigure, { svg: SVG })
      vi.advanceTimersByTime(2 * 60 * 60 * 1000)
      await t.mutation(internal.reviews.sweepOrphanUploads, {})
      expect((await t.fetch(`/dojo/figures/${hash}.svg`)).status).toBe(200)
    } finally {
      vi.useRealTimers()
    }
  })

  test("re-uploading a figure whose file was lost restores it", async () => {
    const t = convexTest(schema, modules)
    const { hash } = await t.action(internal.dojo.studio.figures.uploadFigure, { svg: SVG })
    await t.run(async (ctx) => {
      const row = (await ctx.db.query("dojoFigures").first())!
      await ctx.storage.delete(row.storageId)
    })
    expect((await t.fetch(`/dojo/figures/${hash}.svg`)).status).toBe(404)
    const again = await t.action(internal.dojo.studio.figures.uploadFigure, { svg: SVG })
    expect(again).toMatchObject({ hash, reused: false })
    expect((await t.fetch(`/dojo/figures/${hash}.svg`)).status).toBe(200)
    expect(await t.run((ctx) => ctx.db.query("dojoFigures").take(10))).toHaveLength(1)
  })

  test("serves the SVG over HTTP and 404s unknown hashes", async () => {
    const t = convexTest(schema, modules)
    const { hash } = await t.action(internal.dojo.studio.figures.uploadFigure, { svg: SVG })
    const res = await t.fetch(`/dojo/figures/${hash}.svg`)
    expect(res.status).toBe(200)
    expect(res.headers.get("Content-Type")).toBe("image/svg+xml")
    expect(res.headers.get("Cache-Control")).toContain("immutable")
    expect(await res.text()).toBe(SVG)
    expect((await t.fetch("/dojo/figures/0000000000000000.svg")).status).toBe(404)
    expect((await t.fetch("/dojo/figures/nope.svg")).status).toBe(404)
  })
})
