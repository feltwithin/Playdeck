import { ClerkProvider } from "@clerk/nextjs"
import { shadcn } from "@clerk/ui/themes"
import "./globals.css"
import "katex/dist/katex.min.css"
import { fontDisplay, fontMono, fontSans } from "@/design-system/fonts/next"
import { ThemeProvider, Toaster } from "@/design-system"
import { ConvexAppProvider } from "@/features/live/convex-provider"
import { ConvexAuthProvider } from "@/features/live/auth-provider"

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`light ${fontSans.variable} ${fontMono.variable} ${fontDisplay.variable} antialiased`}
      style={{ colorScheme: "light" }}
    >
      <body className={fontSans.className}>
        <ClerkProvider appearance={{ theme: shadcn }}>
          <ConvexAppProvider>
            <ConvexAuthProvider>
              <ThemeProvider>
                {children}
                <Toaster position="top-center" richColors closeButton />
              </ThemeProvider>
            </ConvexAuthProvider>
          </ConvexAppProvider>
        </ClerkProvider>
      </body>
    </html>
  )
}
