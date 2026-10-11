import type { Meta, StoryObj } from "@storybook/nextjs-vite"

import { XpPill } from "./xp-pill"

const meta = {
  title: "Dojo/XpPill",
  component: XpPill,
  args: { id: "story-1", xp: 15 },
  decorators: [
    (Story) => (
      // The pill is absolutely positioned, so it needs a sized container.
      <div className="relative h-40 w-64">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof XpPill>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
export const Big: Story = { args: { id: "story-2", xp: 120 } }
