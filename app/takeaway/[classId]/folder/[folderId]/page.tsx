import { StudentFolderView } from "@/features/takeaway/components/student-folder-view"

export const metadata = {
  title: "TakeAway folder — PlayDeck",
  description: "A folder of TakeAway lessons for your class.",
}

type Props = {
  params: Promise<{ classId: string; folderId: string }>
}

export default async function StudentFolderPage(props: Props) {
  const { classId, folderId } = await props.params
  return <StudentFolderView classId={classId} folderId={folderId} />
}
