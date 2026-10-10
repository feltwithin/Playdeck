import { DojoCourseOverview } from "@/features/dojo/studio/course-overview"

type Props = { params: Promise<{ slug: string }> }

export default async function DojoCoursePage(props: Props) {
  const { slug } = await props.params
  return <DojoCourseOverview slug={slug} />
}
