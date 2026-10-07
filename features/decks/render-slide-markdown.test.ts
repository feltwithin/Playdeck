import { describe, expect, it } from "vitest"
import {
  clearSlideMarkdownCache,
  slideMarkdownToSafeHtml,
} from "@/features/decks/render-slide-markdown"

describe("slideMarkdownToSafeHtml — jazz: images", () => {
  it("returns empty string for blank markdown", () => {
    expect(slideMarkdownToSafeHtml("")).toBe("")
    expect(slideMarkdownToSafeHtml("   \n  ")).toBe("")
  })

  it("converts jazz: image to data-jazz-id img", () => {
    const html = slideMarkdownToSafeHtml("![a diagram](jazz:co_z1abc)")
    expect(html).toContain('data-jazz-id="co_z1abc"')
    expect(html).toContain('alt="a diagram"')
    expect(html).toContain(
      'class="slide-markdown-image jazz-image jazz-image--loading"'
    )
    expect(html).toContain('loading="lazy"')
    expect(html).toContain('decoding="async"')
    expect(html).toContain('fetchpriority="low"')
    expect(html).not.toContain('src="jazz:')
    // Should have placeholder src to prevent broken image icon
    expect(html).toContain("src=")
  })

  it("adds responsive rendering attrs for external URLs", () => {
    const html = slideMarkdownToSafeHtml(
      "![photo](https://example.com/img.png)"
    )
    expect(html).toContain('src="https://example.com/img.png"')
    expect(html).toContain('class="slide-markdown-image"')
    expect(html).toContain('loading="lazy"')
    expect(html).toContain('decoding="async"')
    expect(html).toContain('fetchpriority="low"')
    expect(html).toContain('sizes="(max-width: 768px) 100vw, 960px"')
    expect(html).not.toContain("data-jazz-id")
  })

  it("adds responsive rendering attrs for relative URLs", () => {
    const html = slideMarkdownToSafeHtml("![icon](/icons/star.svg)")
    expect(html).toContain('src="/icons/star.svg"')
    expect(html).toContain('class="slide-markdown-image"')
    expect(html).not.toContain("data-jazz-id")
  })

  it("preserves normal text around jazz image", () => {
    const html = slideMarkdownToSafeHtml("Hello\n\n![x](jazz:co_z2)\n\nWorld")
    expect(html).toContain("Hello")
    expect(html).toContain("World")
    expect(html).toContain('data-jazz-id="co_z2"')
  })
})

describe("slideMarkdownToSafeHtml — fenced code", () => {
  it("renders Playdeck-owned code block markup", () => {
    const md = "```javascript\nlet x = 1\n```"
    const html = slideMarkdownToSafeHtml(md)
    expect(html).toContain('class="slide-codeblock"')
    expect(html).toContain('class="slide-codeblock-header"')
    expect(html).toContain('class="slide-codeblock-language"')
    expect(html).toContain(">javascript<")
    expect(html).toContain('class="slide-codeblock-code language-javascript"')
    expect(html).toContain("let x = 1")
    expect(html).not.toContain("data-playdeck-reveal-highlighted")
  })

  it("extracts reveal line numbers from trailing fence metadata", () => {
    const md = "```ts {1|2,3-4}\nconst a = 1\nconst b = 2\n```"
    const html = slideMarkdownToSafeHtml(md)
    expect(html).toContain('class="slide-codeblock"')
    expect(html).toContain('data-language="ts"')
    expect(html).toContain('class="slide-codeblock-code language-ts"')
    expect(html).toContain('data-line-numbers="1|2,3-4"')
    expect(html).not.toContain("language-ts1234")
  })

  it("extracts explicit data-line-numbers metadata from fence info strings", () => {
    const md = '```tsx data-line-numbers="3,8-10"\n<div />\n```'
    const html = slideMarkdownToSafeHtml(md)
    expect(html).toContain('data-language="tsx"')
    expect(html).toContain('class="slide-codeblock-code language-tsx"')
    expect(html).toContain('data-line-numbers="3,8-10"')
    expect(html).not.toContain("data-cc-window-title")
  })

  it("normalizes common symbolic language ids when fence metadata is present", () => {
    const md = "```c++ {1|2}\nint main() {}\n```"
    const html = slideMarkdownToSafeHtml(md)
    expect(html).toContain('data-language="cpp"')
    expect(html).toContain('class="slide-codeblock-code language-cpp"')
    expect(html).toContain('data-line-numbers="1|2"')
  })

  it("supports unquoted data-line-numbers metadata in fence info strings", () => {
    const md = "```ts data-line-numbers=1|2\nconst x = 1\n```"
    const html = slideMarkdownToSafeHtml(md)
    expect(html).toContain('data-language="ts"')
    expect(html).toContain('class="slide-codeblock-code language-ts"')
    expect(html).toContain('data-line-numbers="1|2"')
  })
})

describe("slideMarkdownToSafeHtml — GFM lists", () => {
  it("renders unordered lists as ul/li", () => {
    const html = slideMarkdownToSafeHtml(
      "- build the **coefficient matrix**\n- identify **leading entries**"
    )
    expect(html).toContain("<ul>")
    expect(html).toContain(
      "<li>build the <strong>coefficient matrix</strong></li>"
    )
    expect(html).toContain("<li>identify <strong>leading entries</strong></li>")
  })

  it("renders ordered lists as ol/li", () => {
    const html = slideMarkdownToSafeHtml("1. first\n2. second")
    expect(html).toContain("<ol>")
    expect(html).toContain("<li>first</li>")
    expect(html).toContain("<li>second</li>")
  })

  it("renders nested lists", () => {
    const html = slideMarkdownToSafeHtml("- outer\n  - inner")
    expect(html).toContain("<ul>")
    expect(html).toMatch(/<li>outer\s*<ul>[\s\S]*<li>inner<\/li>/)
  })

  it("keeps ul/li through sanitization", () => {
    const html = slideMarkdownToSafeHtml("- one\n- two")
    expect(html).not.toContain("&lt;ul&gt;")
    expect(html).not.toContain("&lt;li&gt;")
  })
})

describe("slideMarkdownToSafeHtml — KaTeX math", () => {
  it("renders inline $...$ math", () => {
    const html = slideMarkdownToSafeHtml("Einstein: $E=mc^2$")
    expect(html).toContain('class="katex"')
    expect(html).not.toContain("$E=mc^2$")
    expect(html).not.toContain("PLAYDECKMATH")
  })

  it("does not parse markdown emphasis inside math", () => {
    const html = slideMarkdownToSafeHtml("$\\alpha_b$")
    expect(html).toContain('class="katex"')
    expect(html).not.toContain("<em>")
  })

  it("renders $$...$$ display math in a scrollable block", () => {
    const html = slideMarkdownToSafeHtml("$$\n\\frac{a}{b}\n$$")
    expect(html).toContain('class="slide-math-display"')
    expect(html).toContain("katex-display")
    expect(html).not.toContain("PLAYDECKMATH")
    expect(html).not.toContain("<p><div")
  })

  it("typesets display-only environments inside inline $...$", () => {
    const html = slideMarkdownToSafeHtml(
      "$\\begin{align*}D_{y} &=\\begin{vmatrix}-6 & -46 \\\\6 & 20\\end{vmatrix}\\end{align*}$"
    )
    expect(html).toContain('class="slide-math-inline-display"')
    expect(html).toContain("katex-display")
    expect(html).not.toContain("katex-error")
    expect(html).not.toContain('class="slide-math-display"')
  })

  it("keeps MathML output through sanitization", () => {
    const html = slideMarkdownToSafeHtml("$x^2$")
    expect(html).toContain("<math")
  })

  it("leaves currency amounts alone", () => {
    const html = slideMarkdownToSafeHtml("It costs $20 and $100")
    expect(html).not.toContain("katex")
    expect(html).toContain("$20")
    expect(html).toContain("$100")
  })

  it("leaves spaced and unclosed dollars literal", () => {
    expect(slideMarkdownToSafeHtml("$ x$")).not.toContain("katex")
    expect(slideMarkdownToSafeHtml("$x $ and more")).not.toContain("katex")
    expect(slideMarkdownToSafeHtml("open $x and more")).not.toContain("katex")
  })

  it("supports \\$ escapes as literal dollars", () => {
    const html = slideMarkdownToSafeHtml("\\$x$")
    expect(html).not.toContain("katex")
    expect(html).toContain("$x$")
  })

  it("skips math inside inline code spans", () => {
    const html = slideMarkdownToSafeHtml("`$x$`")
    expect(html).not.toContain("katex")
    expect(html).toContain("<code>")
  })

  it("skips math inside fenced code blocks", () => {
    const html = slideMarkdownToSafeHtml("```\n$x$\n$$y$$\n```")
    expect(html).not.toContain("katex")
    expect(html).toContain("slide-codeblock")
  })

  it("renders invalid LaTeX as a red error instead of throwing", () => {
    const html = slideMarkdownToSafeHtml("$\\frac{1}{2$")
    expect(html).toContain("katex-error")
  })

  it("renders math alongside surrounding markdown", () => {
    const html = slideMarkdownToSafeHtml("**Bold** and $x^2$")
    expect(html).toContain("<strong>Bold</strong>")
    expect(html).toContain('class="katex"')
  })

  it("renders plain-TeX \\matrix { ... } via KaTeX macros", () => {
    const md = `$$
\\left\\lbrack
\\matrix {
    1 & -2 \\\\
    0 & 2
}
\\right\\rbrack
$$`
    const html = slideMarkdownToSafeHtml(md)
    expect(html).toContain('class="katex"')
    expect(html).toContain("katex-display")
    expect(html).not.toContain("katex-error")
  })

  it("still renders \\begin{matrix} environments", () => {
    const html = slideMarkdownToSafeHtml(
      "$$\\begin{matrix} 1 & -2 \\\\ 0 & 2 \\end{matrix}$$"
    )
    expect(html).toContain('class="katex"')
    expect(html).toContain("katex-display")
    expect(html).not.toContain("katex-error")
  })

  it("renders MathJax \\bbox as KaTeX \\colorbox highlight", () => {
    const md = `$$
A = \\begin{bmatrix}
\\bbox[lightgray, 3pt]{2} & 6 \\\\
{\\color{blue}0} & \\bbox[lightgray, 3pt]{{\\color{red}1}}
\\end{bmatrix}
$$`
    const html = slideMarkdownToSafeHtml(md)
    expect(html).toContain('class="katex"')
    expect(html).not.toContain("\\bbox")
    expect(html).not.toContain("cc0000")
    expect(html).toContain("lightgray")
  })

  it("renders \\bbox without a color as \\boxed", () => {
    const html = slideMarkdownToSafeHtml("$$\\bbox{2}$$")
    expect(html).toContain('class="katex"')
    expect(html).not.toContain("\\bbox")
  })

  it("upgrades \\frac to full-size inside inline matrices", () => {
    const html = slideMarkdownToSafeHtml(
      "$\\begin{bmatrix} -\\frac{15}{2} \\\\ -\\frac{1}{3} \\\\ -4 \\end{bmatrix}$"
    )
    expect(html).toContain("mfrac")
    // No cramped scriptscript fractions: every \frac became \dfrac.
    expect(html).not.toContain("mtight")
    expect(html).not.toContain("ddfrac")
  })

  it("upgrades \\frac to full-size inside display matrices", () => {
    const html = slideMarkdownToSafeHtml(
      "$$\\begin{bmatrix} -\\frac{15}{2} \\\\ -4 \\end{bmatrix}$$"
    )
    expect(html).toContain("slide-math-display")
    expect(html).toContain("mfrac")
    expect(html).not.toContain("mtight")
  })

  it("leaves plain fractions and cases fractions alone", () => {
    expect(slideMarkdownToSafeHtml("$-\\frac{15}{2}$")).toContain("mtight")
    const cases = slideMarkdownToSafeHtml(
      "$$\\begin{cases} x_2 - x_3 = \\frac{3}{2} \\\\ x_3 = -4 \\end{cases}$$"
    )
    expect(cases).toContain("mfrac")
    expect(cases).toContain("mtight")
  })

  it("does not double-upgrade author \\dfrac/\\tfrac inside matrices", () => {
    const html = slideMarkdownToSafeHtml(
      "$\\begin{bmatrix} \\dfrac{11}{2} \\\\ \\tfrac{1}{2} \\\\ -4 \\end{bmatrix}$"
    )
    expect(html).not.toContain("ddfrac")
    expect(html).not.toContain("dtfrac")
  })

  it("upgrades fractions inside plain-TeX \\matrix{...}", () => {
    const html = slideMarkdownToSafeHtml("$\\matrix{-\\frac12 & 2 \\\\ 0 & 1}$")
    expect(html).toContain('class="katex"')
    expect(html).not.toContain("katex-error")
    expect(html).not.toContain("mtight")
  })
})

describe("slideMarkdownToSafeHtml — cache", () => {
  it("returns identical output on repeated calls (LRU hit)", () => {
    clearSlideMarkdownCache()
    const md = "# Cached\n\nHello **world**"
    const first = slideMarkdownToSafeHtml(md)
    const second = slideMarkdownToSafeHtml(md)
    expect(second).toBe(first)
    expect(second).toContain("Cached")
  })
})
