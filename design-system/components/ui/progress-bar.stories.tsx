import type { Meta, StoryObj } from "@storybook/nextjs-vite"

import { ProgressBar } from "./progress-bar"

const meta = {
  title: "UI/ProgressBar",
  component: ProgressBar,
  args: { value: 3, max: 10, label: "Slide 3 of 10" },
  decorators: [
    (Story) => (
      <div className="w-80">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof ProgressBar>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
export const Empty: Story = { args: { value: 0 } }
export const Complete: Story = { args: { value: 10 } }
