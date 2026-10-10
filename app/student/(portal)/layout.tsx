import { StudentPortalGate } from "@/features/takeaway/components/student-portal-gate"

export default function JoinLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <StudentPortalGate>{children}</StudentPortalGate>
}
