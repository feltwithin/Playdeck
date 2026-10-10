import { DojoGate } from "@/features/dojo/dojo-gate"
import { StudentPortalGate } from "@/features/takeaway/components/student-portal-gate"

export default function DojoLayout({ children }: { children: React.ReactNode }) {
  return (
    <StudentPortalGate>
      <DojoGate>{children}</DojoGate>
    </StudentPortalGate>
  )
}
