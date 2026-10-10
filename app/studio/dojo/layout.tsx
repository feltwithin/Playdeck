import type { Metadata } from "next"

import { DojoStudioGate } from "@/features/dojo/studio/studio-gate"

export const metadata: Metadata = {
  title: "Dojo Studio — PlayDeck",
  robots: { index: false, follow: false },
}

export default function DojoStudioLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <DojoStudioGate>{children}</DojoStudioGate>
}
