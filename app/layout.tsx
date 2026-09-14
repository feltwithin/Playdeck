import "./globals.css"
import "katex/dist/katex.min.css"
import { fontDisplay, fontMono, fontSans } from "@/design-system/fonts/next"
import { ThemeProvider } from "@/design-system"

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${fontSans.variable} ${fontMono.variable} ${fontDisplay.variable} antialiased`}
    >
      <body className={fontSans.className}>
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  )
}
