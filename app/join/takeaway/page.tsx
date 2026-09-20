import { StudentClassesPageClient } from "@/features/takeaway/components/student-classes-page-client"

export const metadata = {
  title: "TakeAway — PlayDeck",
  description: "Access your classes and TakeAway lessons.",
}

export default function StudentTakeawayHomePage() {
  return <StudentClassesPageClient />
}
