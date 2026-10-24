import { StudentSavedTakeawayPlayer } from "@/features/takeaway/components/student-saved-views"

export const metadata = {
  title: "Saved TakeAway — PlayDeck",
  description: "Practise the questions you saved from a live session.",
}

type Props = {
  params: Promise<{ savedTakeawayId: string }>
}

export default async function StudentSavedTakeawayPage(props: Props) {
  const { savedTakeawayId } = await props.params
  return <StudentSavedTakeawayPlayer savedTakeawayId={savedTakeawayId} />
}
