import type { Preview } from "@storybook/nextjs-vite"

import "../app/globals.css"
import "katex/dist/katex.min.css"
import {
  fontMono,
  fontSans,
  fontSerif,
} from "../design-system/fonts/next"

const preview: Preview = {
  parameters: {
    layout: "centered",
    a11y: { test: "todo" },
  },
  decorators: [
    (Story) => (
      // Mirrors app/layout.tsx: the app is light-only.
      <div
        className={`light ${fontSans.variable} ${fontSerif.variable} ${fontMono.variable} ${fontSans.className} antialiased`}
        style={{ colorScheme: "light" }}
      >
        <Story />
      </div>
    ),
  ],
}

export default preview
