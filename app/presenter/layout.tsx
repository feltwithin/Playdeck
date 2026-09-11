import { FirebaseAuthProvider } from "@/features/firestore/auth-provider"
import { PresenterAuthGuard } from "@/features/firestore/presenter-auth"

export default function PresenterLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <FirebaseAuthProvider>
      <PresenterAuthGuard>{children}</PresenterAuthGuard>
    </FirebaseAuthProvider>
  )
}
