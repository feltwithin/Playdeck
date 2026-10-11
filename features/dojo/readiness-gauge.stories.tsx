import type { Meta, StoryObj } from "@storybook/nextjs-vite"

import { ReadinessGauge } from "./readiness-gauge"

const meta = {
  title: "Dojo/ReadinessGauge",
  component: ReadinessGauge,
  args: { value: 0.65 },
  decorators: [
    (Story) => (
      <div className="w-64">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof ReadinessGauge>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
export const Unsure: Story = { args: { value: null } }
export const Low: Story = { args: { value: 0.2 } }
export const High: Story = { args: { value: 0.95 } }
export const WithPrep: Story = { args: { prep: { done: 12, total: 40 } } }
export const Compact: Story = { args: { compact: true } }
