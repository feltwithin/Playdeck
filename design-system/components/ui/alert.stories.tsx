import type { Meta, StoryObj } from "@storybook/nextjs-vite"

import { Alert, AlertDescription, AlertTitle } from "./alert"

const meta = {
  title: "UI/Alert",
  component: Alert,
  args: {
    children: (
      <>
        <AlertTitle>Heads up</AlertTitle>
        <AlertDescription>Something worth knowing happened.</AlertDescription>
      </>
    ),
  },
  decorators: [
    (Story) => (
      <div className="w-96">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Alert>

export default meta
type Story = StoryObj<typeof meta>

export const Info: Story = {}
export const Success: Story = { args: { variant: "success" } }
export const Warning: Story = { args: { variant: "warning" } }
export const Error: Story = { args: { variant: "error" } }
