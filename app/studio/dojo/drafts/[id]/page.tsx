import type { Id } from "@/convex/_generated/dataModel"
import { DojoDraftReview } from "@/features/dojo/studio/drafts"

type Props = { params: Promise<{ id: string }> }

export default async function DojoDraftRoute(props: Props) {
  const { id } = await props.params
  return <DojoDraftReview draftId={id as Id<"dojoDrafts">} />
}
