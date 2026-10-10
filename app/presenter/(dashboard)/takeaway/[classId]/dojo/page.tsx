import type { Id } from "@/convex/_generated/dataModel"
import { DojoClassTab } from "@/features/dojo/teacher/dojo-class-tab"

export const metadata = {
  title: "Dojo — PlayDeck TakeAway",
  description: "Link Dojo courses, tune them for this class, and follow progress.",
}

type Props = {
  params: Promise<{ classId: string }>
}

export default async function ClassDojoPage(props: Props) {
  const { classId } = await props.params
  return <DojoClassTab classId={classId as Id<"classes">} />
}
