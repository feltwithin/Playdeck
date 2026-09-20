import { StudentTakeawayPlayer } from "@/features/takeaway/components/student-takeaway-player"

export const metadata = {
  title: "TakeAway — PlayDeck",
  description: "Review a TakeAway lesson.",
}

type Props = {
  params: Promise<{ classId: string; takeawayId: string }>
}

export default async function StudentTakeawayPage(props: Props) {
  const { classId, takeawayId } = await props.params
  return <StudentTakeawayPlayer classId={classId} takeawayId={takeawayId} />
}
