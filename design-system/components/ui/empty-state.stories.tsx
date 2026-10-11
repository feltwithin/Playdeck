import type { Meta, StoryObj } from "@storybook/nextjs-vite"

import { Button } from "./button"
import { EmptyState } from "./empty-state"

const meta = {
  title: "UI/EmptyState",
  component: EmptyState,
  args: {
    title: "No decks yet",
    description: "Create your first deck to get started.",
  },
  decorators: [
    (Story) => (
      <div className="w-96">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof EmptyState>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
export const WithAction: Story = {
  args: { action: <Button variant="brand">New deck</Button> },
}
