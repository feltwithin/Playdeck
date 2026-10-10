import { StudentPortalGate } from "@/features/takeaway/components/student-portal-gate"

export default function TakeawayLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <StudentPortalGate>{children}</StudentPortalGate>
}
