import type { Meta, StoryObj } from "@storybook/nextjs-vite"

import { TotalXp } from "./total-xp"

const meta = {
  title: "Dojo/TotalXp",
  component: TotalXp,
  args: { xp: 2340 },
  decorators: [
    (Story) => (
      // White text, so it needs the page's sky behind it.
      <div className="w-64 bg-[#6f9be0] p-6">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof TotalXp>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
export const Small: Story = { args: { xp: 42 } }
