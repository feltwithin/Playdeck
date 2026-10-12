import type { Meta, StoryObj } from "@storybook/nextjs-vite"

import { parseAnswerSection } from "@/features/math-input/answer"
import {
  TreeAnswerInput,
  TreeView,
} from "@/features/math-input/components/tree-answer-input"
import {
  VennAnswerInput,
  VennView,
} from "@/features/math-input/components/venn-answer-input"

const meta = {
  title: "Math input/Answer widgets",
  // Full width, as in a lesson or practice card, so wide trees scroll inside their box.
  parameters: { layout: "padded" },
} satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

export const VennTwoSets: Story = {
  render: () => (
    <VennAnswerInput spec={{ sets: ["A", "B"] }} onChange={() => {}} />
  ),
}

export const VennThreeSets: Story = {
  render: () => (
    <VennAnswerInput spec={{ sets: ["A", "B", "C"] }} onChange={() => {}} />
  ),
}

export const VennCorrectAnswer: Story = {
  render: () => (
    <VennView
      spec={{ sets: ["A", "B", "C"] }}
      shaded={new Set(["100", "110", "101"])}
      tone="correct"
    />
  ),
}

const treeSection = parseAnswerSection([
  "**Tree:** \\text{Chip}",
  "- 0.3 => A",
  "  - \\blank{0.02} => A \\cap D = \\blank{0.006}",
  "  - 0.98 => A \\cap D'",
  "- \\blank{0.7} => B",
  "  - 0.05 => B \\cap D",
  "  - 0.95 => B \\cap D'",
  "**Explain:** x",
])

export const Tree: Story = {
  render: () => {
    if (!treeSection.ok || !treeSection.section.tree)
      throw new Error("bad tree story")
    return (
      <TreeAnswerInput
        spec={treeSection.section.tree}
        blankCount={treeSection.section.fields.length}
        onChange={() => {}}
      />
    )
  },
}

// Three levels, stopping early: retry until the reply is acknowledged.
const earlyStopSection = parseAnswerSection([
  "**Tree:**",
  "- A => A",
  "- L =>",
  "  - \\blank{A} => L\\blank{A}",
  "  - L =>",
  "    - A => LLA",
  "    - \\blank{L} => LL\\blank{L}",
  "**Explain:** x",
])

export const TreeEarlyStop: Story = {
  render: () => {
    if (!earlyStopSection.ok || !earlyStopSection.section.tree)
      throw new Error("bad tree story")
    return (
      <TreeAnswerInput
        spec={earlyStopSection.section.tree}
        blankCount={earlyStopSection.section.fields.length}
        onChange={() => {}}
      />
    )
  },
}

export const TreeCorrectAnswer: Story = {
  render: () => {
    if (!treeSection.ok || !treeSection.section.tree)
      throw new Error("bad tree story")
    return (
      <TreeView
        spec={treeSection.section.tree}
        values={["0.02", "0.006", "0.7"]}
      />
    )
  },
}
