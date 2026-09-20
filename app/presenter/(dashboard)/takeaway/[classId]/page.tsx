import { ClassDetailClient } from "@/features/takeaway/components/class-detail-client"

export const metadata = {
  title: "Class — PlayDeck TakeAway",
  description: "Class roster, join code, and TakeAways.",
}

type Props = {
  params: Promise<{ classId: string }>
}

export default async function ClassDetailPage(props: Props) {
  const { classId } = await props.params
  return <ClassDetailClient classId={classId} />
}
