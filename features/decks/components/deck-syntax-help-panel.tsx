"use client"

import { cn } from "@/design-system"

export type SyntaxInsert =
  | { kind: "new-slide"; chunk: string }
  | { kind: "append-slide"; chunk: string }
  | { kind: "insert-text"; text: string }
  | { kind: "wrap"; before: string; after: string; placeholder?: string }

type Row = {
  icon: string
  label: string
  hint: string
  shortcut?: string
  action: SyntaxInsert
}

type Section = {
  title: string
  rows: Row[]
}

function slideChunk(title: string, body: string): string {
  return `# ${title}\n\n${body}`
}

const POLL_CHUNK = `# Poll\n\n? Your question here?\n\n1. First choice\n2. Second choice\n`
const TYPED_ANSWER_CHUNK = `# Question\n\n? Simplify $\\dfrac{6}{8}$.\n\n**Answer:** $\\frac{3}{4}$\n\n**Explain:** Divide top and bottom by $2$. Any equivalent form counts.\n`
const MCQ_CHUNK = `# Question\n\n## Warm-up\n\n? Your question here?\n\n1. Correct answer {correct}\n2. Second choice\n3. Third choice\n4. Fourth choice\n\n**Explain:** Explain why the correct answer is right.\n`
const CODE_CHUNK = `# Code\n\n\`\`\`python\nprint("hello")\n\`\`\`\n`
const COLS_2_CHUNK = `::: cols-2\nLeft content\n|||\nRight content\n:::\n`
const COLS_3_CHUNK = `::: cols-3\nFirst column\n|||\nSecond column\n|||\nThird column\n:::\n`
const COLS_1_2_CHUNK = `::: cols-1-2\nNarrow content\n|||\nWide content\n:::\n`
const COLS_2_1_CHUNK = `::: cols-2-1\nWide content\n|||\nNarrow content\n:::\n`
const ALIGN_LEFT_CHUNK = `::: align-left\nLeft-aligned content\n:::\n`
const ALIGN_CENTER_CHUNK = `::: align-center\nCentered content\n:::\n`
const ALIGN_RIGHT_CHUNK = `::: align-right\nRight-aligned content\n:::\n`

const SECTIONS: Section[] = [
  {
    title: "Speech",
    rows: [
      {
        icon: "💬",
        label: "Spoken Text",
        hint: "Just Type",
        action: { kind: "insert-text", text: "\n" },
      },
      {
        icon: "☰",
        label: "1. Ordered List",
        hint: "⇧⌘ L",
        action: { kind: "insert-text", text: "1. First item\n2. Second item\n3. Third item\n" },
      },
      {
        icon: "☰",
        label: "- Unordered List",
        hint: "⌘ L",
        action: { kind: "insert-text", text: "- First item\n- Second item\n" },
      },
      {
        icon: "☰",
        label: "- [ ] Task List",
        hint: "⌥⌘ L",
        action: { kind: "insert-text", text: "- [ ] Todo item\n- [ ] Another item\n" },
      },
      {
        icon: "❝",
        label: "> Blockquote",
        hint: "⌘ >",
        action: { kind: "insert-text", text: "> Quote here\n" },
      },
      {
        icon: "📝",
        label: "Speaker notes",
        hint: "::: notes",
        action: { kind: "insert-text", text: "\n\n::: notes\n\n:::\n" },
      },
    ],
  },
  {
    title: "Text on Slide",
    rows: [
      {
        icon: "–––",
        label: "↵–––↵ Slide Break",
        hint: "⇧⌘ –",
        action: { kind: "new-slide", chunk: slideChunk("New slide", "") },
      },
      { icon: "A", label: "↵ Body Text", hint: "↵", action: { kind: "insert-text", text: "\nBody text here\n" } },
      { icon: "H1", label: "# Title", hint: "⌘ 1", action: { kind: "insert-text", text: "# Title\n" } },
      { icon: "H2", label: "## Subtitle", hint: "⌘ 2", action: { kind: "insert-text", text: "## Subtitle\n" } },
      { icon: "H3", label: "### Heading", hint: "⌘ 3", action: { kind: "insert-text", text: "### Heading\n" } },
      { icon: "H4", label: "#### Subheading", hint: "⌘ 4", action: { kind: "insert-text", text: "#### Subheading\n" } },
      {
        icon: "🖼",
        label: "↵/path/image.jpg↵",
        hint: "",
        action: { kind: "insert-text", text: "![image](/path/image.jpg)\n" },
      },
      {
        icon: "🎬",
        label: "↵/path/video.mp4↵",
        hint: "",
        action: { kind: "insert-text", text: "![video](/path/video.mp4)\n" },
      },
    ],
  },
  {
    title: "Layout",
    rows: [
      {
        icon: "◫",
        label: "2 columns",
        hint: "::: cols-2",
        action: { kind: "insert-text", text: `\n\n${COLS_2_CHUNK}` },
      },
      {
        icon: "◫",
        label: "3 columns",
        hint: "::: cols-3",
        action: { kind: "insert-text", text: `\n\n${COLS_3_CHUNK}` },
      },
      {
        icon: "◧",
        label: "1:2 split",
        hint: "::: cols-1-2",
        action: { kind: "insert-text", text: `\n\n${COLS_1_2_CHUNK}` },
      },
      {
        icon: "◨",
        label: "2:1 split",
        hint: "::: cols-2-1",
        action: { kind: "insert-text", text: `\n\n${COLS_2_1_CHUNK}` },
      },
      {
        icon: "☰",
        label: "Left align",
        hint: "::: align-left",
        action: { kind: "insert-text", text: `\n\n${ALIGN_LEFT_CHUNK}` },
      },
      {
        icon: "☰",
        label: "Center align",
        hint: "::: align-center",
        action: { kind: "insert-text", text: `\n\n${ALIGN_CENTER_CHUNK}` },
      },
      {
        icon: "☰",
        label: "Right align",
        hint: "::: align-right",
        action: { kind: "insert-text", text: `\n\n${ALIGN_RIGHT_CHUNK}` },
      },
    ],
  },
  {
    title: "Interactive · PlayDeck",
    rows: [
      { icon: "◉", label: "? Poll slide", hint: "", action: { kind: "append-slide", chunk: POLL_CHUNK } },
      { icon: "?", label: "? MCQ {correct}", hint: "", action: { kind: "append-slide", chunk: MCQ_CHUNK } },
      { icon: "√", label: "? Typed answer **Answer:**", hint: "", action: { kind: "append-slide", chunk: TYPED_ANSWER_CHUNK } },
      { icon: "</>", label: "``` Code slide", hint: "", action: { kind: "append-slide", chunk: CODE_CHUNK } },
    ],
  },
  {
    title: "Format",
    rows: [
      { icon: "B", label: "**Bold**", hint: "⌘ B", action: { kind: "wrap", before: "**", after: "**", placeholder: "Bold" } },
      { icon: "I", label: "*Italic*", hint: "⌘ I", action: { kind: "wrap", before: "*", after: "*", placeholder: "Italic" } },
      { icon: "💬", label: "// Comment", hint: "⌘ /", action: { kind: "insert-text", text: "<!-- comment -->\n" } },
      { icon: "S", label: "~~Strikethrough~~", hint: "⌃⌘ U", action: { kind: "wrap", before: "~~", after: "~~", placeholder: "struck" } },
      { icon: "✎", label: "==Highlight==", hint: "⇧⌘ U", action: { kind: "wrap", before: "==", after: "==", placeholder: "Highlight" } },
      { icon: "A¹", label: "[Footnote]:", hint: "⌃⌘ K", action: { kind: "insert-text", text: "[^1]: Footnote text\n" } },
      { icon: "🔗", label: "[Link](http://…)", hint: "⌘ K", action: { kind: "wrap", before: "[", after: "](https://)", placeholder: "Link" } },
    ],
  },
]

type Props = {
  onAction: (insert: SyntaxInsert) => void
  onOpenMcqBuilder?: () => void
  className?: string
}

export function DeckSyntaxHelpPanel({
  onAction,
  onOpenMcqBuilder,
  className,
}: Props) {
  return (
    <div className={cn("flex min-h-0 flex-col bg-[#f7f6f3]", className)}>
      <div className="min-h-0 flex-1 overflow-y-auto px-3 py-3">
        {SECTIONS.map((section) => (
          <div key={section.title} className="mb-4">
            <p className="mb-1 flex items-center gap-1 px-1 text-[12.5px] font-semibold text-neutral-700">
              <span className="text-neutral-400">⌄</span> {section.title}
            </p>
            <ul className="flex flex-col">
              {section.rows.map((row) => (
                <li key={row.label}>
                  <button
                    type="button"
                    onClick={() => {
                      if (
                        row.label === "? MCQ {correct}" &&
                        onOpenMcqBuilder
                      ) {
                        onOpenMcqBuilder()
                        return
                      }
                      onAction(row.action)
                    }}
                    title={row.hint ? `${row.label} (${row.hint})` : row.label}
                    className="group flex w-full items-center gap-2.5 rounded-md px-1.5 py-[5px] text-left hover:bg-black/[0.05]"
                  >
                    <span className="w-6 shrink-0 text-center text-[12px] text-neutral-400 tabular-nums">
                      {row.icon}
                    </span>
                    <span className="min-w-0 flex-1 truncate text-[12.5px] text-neutral-600 group-hover:text-neutral-900">
                      {row.label}
                    </span>
                    {row.shortcut || row.hint ? (
                      <span className="shrink-0 text-[11px] text-neutral-400 tabular-nums">
                        {row.shortcut ?? row.hint}
                      </span>
                    ) : null}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  )
}
