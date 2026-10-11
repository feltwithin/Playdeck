import type { Meta, StoryObj } from "@storybook/nextjs-vite"

import { Button } from "./button"

const meta = {
  title: "UI/Button",
  component: Button,
  args: { children: "Continue" },
  argTypes: {
    variant: {
      control: "select",
      options: [
        "default",
        "brand",
        "success",
        "warning",
        "outline",
        "secondary",
        "ghost",
        "destructive",
        "link",
      ],
    },
    size: {
      control: "select",
      options: ["default", "xs", "sm", "lg", "icon"],
    },
  },
} satisfies Meta<typeof Button>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
export const Brand: Story = { args: { variant: "brand" } }
export const Outline: Story = { args: { variant: "outline" } }
export const Destructive: Story = { args: { variant: "destructive" } }
export const Pending: Story = { args: { pending: true, children: "Saving" } }
export const Disabled: Story = { args: { disabled: true } }
