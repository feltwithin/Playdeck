import { DojoReportQueue } from "@/features/dojo/studio/report-queue"

type Props = { params: Promise<{ slug: string }> }

export default async function DojoReportsPage(props: Props) {
  const { slug } = await props.params
  return <DojoReportQueue slug={slug} />
}
