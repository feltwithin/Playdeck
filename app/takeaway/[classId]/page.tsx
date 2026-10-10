import { StudentClassCatalog } from "@/features/takeaway/components/student-class-catalog"

export const metadata = {
  title: "Class TakeAways — PlayDeck",
  description: "TakeAway lessons for your class.",
}

type Props = {
  params: Promise<{ classId: string }>
}

export default async function StudentClassPage(props: Props) {
  const { classId } = await props.params
  return <StudentClassCatalog classId={classId} />
}
