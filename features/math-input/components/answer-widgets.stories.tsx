import type { Meta, StoryObj } from "@storybook/nextjs-vite"

import { parseAnswerSection } from "@/features/math-input/answer"
import {
  ChooseAnswerInput,
  ChooseAnswerView,
} from "@/features/math-input/components/choose-answer-input"
import { MathAnswerFields } from "@/features/math-input/components/math-answer-fields"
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

const chooseSection = parseAnswerSection([
  "**Choose:**",
  "| $A$ | $B$ | $\\neg (A \\land B)$ | $\\neg A \\lor \\neg B$ |",
  "| --- | --- | --- | --- |",
  "| T | T | F | [[T / F {correct}]] |",
  "| T | F | T | [[F / T {correct}]] |",
  "| F | T | [[F / T {correct}]] | T |",
  "",
  "So $\\neg (A \\land B)$ [[$\\equiv$ {correct} / $\\not\\equiv$]] $\\neg A \\lor \\neg B$.",
  "**Explain:** x",
])

export const Choose: Story = {
  render: () => {
    if (!chooseSection.ok || !chooseSection.section.choose)
      throw new Error("bad choose story")
    return <ChooseAnswerInput spec={chooseSection.section.choose} onChange={() => {}} />
  },
}

export const ChooseMarkedAnswer: Story = {
  render: () => {
    if (!chooseSection.ok || !chooseSection.section.choose)
      throw new Error("bad choose story")
    return (
      <ChooseAnswerView
        spec={chooseSection.section.choose}
        picks={[0, 1, 1, 0]}
        right={[false, true, true, true]}
      />
    )
  },
}

const logicStory = (lines: string[]): Story => ({
  render: () => {
    const parsed = parseAnswerSection([...lines, "**Explain:** x"])
    if (!parsed.ok) throw new Error(parsed.reason)
    return <MathAnswerFields spec={parsed.section} onChange={() => {}} />
  },
})

export const LogicExpression = logicStory(["**Logic:** A, B, C, D minimal sop", "**Answer:** AB + CD"])

export const LogicTruthTable = logicStory([
  "**TruthTable:** x, y, z -> A, B, C",
  "**Answer:** A = m(2,3,7)",
  "**Answer:** B = m(0,1,5,6)",
  "**Answer:** C = m(1,3,4,6)",
])

export const LogicKmapFill = logicStory(["**KMap:** A, B, C, D dontcare", "**Answer:** m(2,8,10,15) d(0,1,3,7)"])

export const LogicKmapGroup = logicStory(["**KMap:** A, B, C, D group", "**Answer:** m(2,8,10,15) d(0,1,3,7)"])

export const LogicKmapGroupPos = logicStory(["**KMap:** A, B, C, D group pos", "**Answer:** m(0,1,2,3,5,7,8,9,10,11)"])
