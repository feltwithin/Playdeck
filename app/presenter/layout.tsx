import { JazzAppProvider } from "@/features/live/jazz-provider"
import { JazzAuthProvider } from "@/features/live/auth-provider"
import { PresenterAuthGuard } from "@/features/live/presenter-auth"

export default function PresenterLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <JazzAppProvider>
      <JazzAuthProvider>
        <PresenterAuthGuard>{children}</PresenterAuthGuard>
      </JazzAuthProvider>
    </JazzAppProvider>
  )
}
